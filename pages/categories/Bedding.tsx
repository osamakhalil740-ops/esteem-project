import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { CATEGORIES_DATA } from '../../constants';
import { Product } from '../../types';
import CategoryHero from '../../components/CategoryHero';
import ProductGrid from '../../components/ProductGrid';
import CategoryContactForm from '../../components/CategoryContactForm';
import { getPublishedProducts } from '../../utils/productService';
import { ArrowLeft, Loader } from 'lucide-react';

const Bedding: React.FC = () => {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  const category = CATEGORIES_DATA.find(c => c.slug === 'bedding')!;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const fetchedProducts = await getPublishedProducts('bedding');
      setProducts(fetchedProducts);
      setLoading(false);
    };
    
    loadProducts();
  }, []);

  return (
    <div className={`min-h-screen ${isRTL ? 'font-arabic' : 'font-english'}`}>
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <Link 
            to="/categories" 
            className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold"
          >
            <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            {t.categories.backToCategories}
          </Link>
        </div>
      </div>

      <CategoryHero category={category} />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-bold mb-8 text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'مفروشاتنا' : 'Our Bedding'}
          </h2>
          
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-green-600" />
              <span className="ml-3 text-gray-600">{isRTL ? 'جارٍ التحميل...' : 'Loading...'}</span>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛏️</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                {isRTL ? 'لا توجد منتجات حالياً' : 'No Products Yet'}
              </h3>
              <p className="text-gray-500">
                {isRTL ? 'سيتم إضافة المنتجات قريباً' : 'Products will be added soon'}
              </p>
            </div>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </section>

      <CategoryContactForm categoryName={category.name} categoryNameAr={category.nameAr} />
    </div>
  );
};

export default Bedding;
