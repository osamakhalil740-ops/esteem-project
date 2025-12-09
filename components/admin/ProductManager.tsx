import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { FirestoreProduct } from '../../types';
import { CATEGORIES_DATA } from '../../constants';
import { db } from '../../firebase';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  Timestamp,
  orderBy
} from 'firebase/firestore';
import ProductForm from './ProductForm';
import { Plus, Edit2, Trash2, Eye, EyeOff, Loader, Search } from 'lucide-react';

const ProductManager: React.FC = () => {
  const { language } = useLanguage();
  const { currentUser } = useAuth();
  const isRTL = language === 'ar';

  const [selectedCategory, setSelectedCategory] = useState('');
  const [products, setProducts] = useState<FirestoreProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<FirestoreProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (selectedCategory) {
      loadProducts();
    }
  }, [selectedCategory]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const productsRef = collection(db, 'products');
      const q = query(
        productsRef, 
        where('categorySlug', '==', selectedCategory)
      );
      const snapshot = await getDocs(q);
      const productsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as FirestoreProduct[];
      
      // Sort by createdAt manually (client-side)
      productsData.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || 0;
        const bTime = b.createdAt?.toMillis?.() || 0;
        return bTime - aTime; // Descending order
      });
      
      setProducts(productsData);
    } catch (error) {
      console.error('Error loading products:', error);
      console.log('Error details:', error);
      alert(isRTL ? 'فشل تحميل المنتجات. تحقق من وحدة التحكم.' : 'Failed to load products. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProduct = async (productData: Partial<FirestoreProduct>) => {
    if (!currentUser) return;

    try {
      if (editingProduct) {
        // Update existing product
        const productRef = doc(db, 'products', editingProduct.id);
        await updateDoc(productRef, {
          ...productData,
          updatedAt: Timestamp.now(),
        });
        alert(isRTL ? 'تم تحديث المنتج بنجاح!' : 'Product updated successfully!');
      } else {
        // Create new product
        await addDoc(collection(db, 'products'), {
          ...productData,
          createdBy: currentUser.email,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        });
        alert(isRTL ? 'تم إضافة المنتج بنجاح!' : 'Product added successfully!');
      }

      setShowForm(false);
      setEditingProduct(null);
      loadProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      throw error;
    }
  };

  const handleDeleteProduct = async (product: FirestoreProduct) => {
    if (!confirm(isRTL 
      ? `هل أنت متأكد من حذف "${product.nameAr}"؟` 
      : `Are you sure you want to delete "${product.name}"?`
    )) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'products', product.id));
      alert(isRTL ? 'تم حذف المنتج بنجاح!' : 'Product deleted successfully!');
      loadProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert(isRTL ? 'فشل حذف المنتج' : 'Failed to delete product');
    }
  };

  const handleTogglePublish = async (product: FirestoreProduct) => {
    try {
      const productRef = doc(db, 'products', product.id);
      await updateDoc(productRef, {
        isPublished: !product.isPublished,
        updatedAt: Timestamp.now(),
      });
      loadProducts();
    } catch (error) {
      console.error('Error toggling publish status:', error);
      alert(isRTL ? 'فشل تحديث الحالة' : 'Failed to update status');
    }
  };

  const handleEditProduct = (product: FirestoreProduct) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const filteredProducts = products.filter(product => {
    const nameMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                     product.nameAr.includes(searchQuery);
    return nameMatch;
  });

  const selectedCategoryData = CATEGORIES_DATA.find(c => c.slug === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-bold text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>
          {isRTL ? '📦 إدارة المنتجات' : '📦 Product Management'}
        </h2>
      </div>

      {/* Category Selection */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          {isRTL ? 'اختر الفئة' : 'Select Category'}
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
        >
          <option value="">{isRTL ? 'اختر فئة...' : 'Select a category...'}</option>
          {CATEGORIES_DATA.map(category => (
            <option key={category.id} value={category.slug}>
              {isRTL ? category.nameAr : category.name}
            </option>
          ))}
        </select>
      </div>

      {/* Products Section */}
      {selectedCategory && (
        <div className="bg-white rounded-xl shadow-md p-6">
          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isRTL ? 'بحث في المنتجات...' : 'Search products...'}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>
            <button
              onClick={handleAddNew}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              {isRTL ? 'إضافة منتج جديد' : 'Add New Product'}
            </button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-green-600" />
              <span className="ml-3 text-gray-600">{isRTL ? 'جارٍ التحميل...' : 'Loading...'}</span>
            </div>
          )}

          {/* Empty State */}
          {!loading && products.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                {isRTL ? 'لا توجد منتجات' : 'No Products Yet'}
              </h3>
              <p className="text-gray-500 mb-6">
                {isRTL 
                  ? `لم تقم بإضافة أي منتجات في فئة "${selectedCategoryData?.nameAr}" بعد`
                  : `You haven't added any products to "${selectedCategoryData?.name}" yet`
                }
              </p>
              <button
                onClick={handleAddNew}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                {isRTL ? 'إضافة أول منتج' : 'Add First Product'}
              </button>
            </div>
          )}

          {/* Products List */}
          {!loading && filteredProducts.length > 0 && (
            <div className="space-y-4">
              <div className="text-sm text-gray-600 mb-4">
                {isRTL 
                  ? `${filteredProducts.length} منتج في "${selectedCategoryData?.nameAr}"`
                  : `${filteredProducts.length} products in "${selectedCategoryData?.name}"`
                }
              </div>
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    {/* Product Image */}
                    <div className="w-24 h-24 flex-shrink-0">
                      {product.imageUrls.length > 0 ? (
                        <img
                          src={product.imageUrls[0]}
                          alt={product.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : product.videoUrls.length > 0 ? (
                        <video
                          src={product.videoUrls[0]}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
                          <span className="text-gray-400 text-2xl">📦</span>
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg text-gray-900">
                            {isRTL ? product.nameAr : product.name}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {isRTL ? product.descriptionAr : product.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {product.isPublished ? (
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              {isRTL ? 'منشور' : 'Published'}
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold flex items-center gap-1">
                              <EyeOff className="w-3 h-3" />
                              {isRTL ? 'مسودة' : 'Draft'}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Media Count */}
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        {product.imageUrls.length > 0 && (
                          <span>📷 {product.imageUrls.length} {isRTL ? 'صورة' : 'images'}</span>
                        )}
                        {product.videoUrls.length > 0 && (
                          <span>🎥 {product.videoUrls.length} {isRTL ? 'فيديو' : 'videos'}</span>
                        )}
                        {product.price && (
                          <span>💰 {isRTL ? product.priceAr : product.price}</span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold flex items-center gap-2"
                        >
                          <Edit2 className="w-4 h-4" />
                          {isRTL ? 'تعديل' : 'Edit'}
                        </button>
                        <button
                          onClick={() => handleTogglePublish(product)}
                          className={`px-4 py-2 rounded-lg transition text-sm font-semibold flex items-center gap-2 ${
                            product.isPublished
                              ? 'bg-gray-600 text-white hover:bg-gray-700'
                              : 'bg-green-600 text-white hover:bg-green-700'
                          }`}
                        >
                          {product.isPublished ? (
                            <>
                              <EyeOff className="w-4 h-4" />
                              {isRTL ? 'إخفاء' : 'Unpublish'}
                            </>
                          ) : (
                            <>
                              <Eye className="w-4 h-4" />
                              {isRTL ? 'نشر' : 'Publish'}
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-semibold flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          {isRTL ? 'حذف' : 'Delete'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No Search Results */}
          {!loading && products.length > 0 && filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">
                {isRTL ? 'لا توجد نتائج للبحث' : 'No products found matching your search'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default ProductManager;
