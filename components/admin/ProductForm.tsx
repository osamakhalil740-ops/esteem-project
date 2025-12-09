import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { FirestoreProduct } from '../../types';
import { CATEGORIES_DATA } from '../../constants';
import FileUploaderCloudinary from './FileUploaderCloudinary';
import { X, Save, Eye, EyeOff } from 'lucide-react';

interface ProductFormProps {
  product?: FirestoreProduct | null;
  onSave: (product: Partial<FirestoreProduct>) => Promise<void>;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSave, onCancel }) => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const [formData, setFormData] = useState<Partial<FirestoreProduct>>({
    categoryId: product?.categoryId || '',
    categorySlug: product?.categorySlug || '',
    name: product?.name || '',
    nameAr: product?.nameAr || '',
    description: product?.description || '',
    descriptionAr: product?.descriptionAr || '',
    imageUrls: product?.imageUrls || [],
    videoUrls: product?.videoUrls || [],
    price: product?.price || '',
    priceAr: product?.priceAr || '',
    features: product?.features || [],
    featuresAr: product?.featuresAr || [],
    isPublished: product?.isPublished || false,
  });

  const [featureInput, setFeatureInput] = useState('');
  const [featureInputAr, setFeatureInputAr] = useState('');
  const [saving, setSaving] = useState(false);
  const [tempProductId] = useState(() => product?.id || `temp_${Date.now()}`);

  const handleCategoryChange = (categoryId: string) => {
    const category = CATEGORIES_DATA.find(c => c.id === categoryId);
    if (category) {
      setFormData({
        ...formData,
        categoryId: category.id,
        categorySlug: category.slug,
      });
    }
  };

  const handleInputChange = (field: keyof FirestoreProduct, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setFormData({
        ...formData,
        features: [...(formData.features || []), featureInput.trim()],
      });
      setFeatureInput('');
    }
  };

  const addFeatureAr = () => {
    if (featureInputAr.trim()) {
      setFormData({
        ...formData,
        featuresAr: [...(formData.featuresAr || []), featureInputAr.trim()],
      });
      setFeatureInputAr('');
    }
  };

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features?.filter((_, i) => i !== index),
    });
  };

  const removeFeatureAr = (index: number) => {
    setFormData({
      ...formData,
      featuresAr: formData.featuresAr?.filter((_, i) => i !== index),
    });
  };

  const handleImagesUploaded = (urls: string[]) => {
    setFormData({ ...formData, imageUrls: urls });
  };

  const handleVideosUploaded = (urls: string[]) => {
    setFormData({ ...formData, videoUrls: urls });
  };

  const handleSubmit = async (publish: boolean) => {
    // Validation
    if (!formData.categoryId) {
      alert('Please select a category');
      return;
    }
    if (!formData.name || !formData.nameAr) {
      alert('Please enter product name in both languages');
      return;
    }
    if (!formData.description || !formData.descriptionAr) {
      alert('Please enter product description in both languages');
      return;
    }
    // Removed validation: Users can submit without images/videos

    setSaving(true);
    try {
      await onSave({
        ...formData,
        isPublished: publish,
      });
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const selectedCategory = CATEGORIES_DATA.find(c => c.id === formData.categoryId);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            {product ? (isRTL ? 'تعديل المنتج' : 'Edit Product') : (isRTL ? 'إضافة منتج جديد' : 'Add New Product')}
          </h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form Content */}
        <div className="p-6 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
          {/* Category Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {isRTL ? 'الفئة' : 'Category'} *
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">{isRTL ? 'اختر الفئة' : 'Select Category'}</option>
              {CATEGORIES_DATA.map(category => (
                <option key={category.id} value={category.id}>
                  {isRTL ? category.nameAr : category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Product Names */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product Name (English) *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter product name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                اسم المنتج (عربي) *
              </label>
              <input
                type="text"
                value={formData.nameAr}
                onChange={(e) => handleInputChange('nameAr', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
                placeholder="أدخل اسم المنتج"
                dir="rtl"
                required
              />
            </div>
          </div>

          {/* Descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description (English) *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                placeholder="Enter product description"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                الوصف (عربي) *
              </label>
              <textarea
                value={formData.descriptionAr}
                onChange={(e) => handleInputChange('descriptionAr', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none text-right"
                placeholder="أدخل وصف المنتج"
                dir="rtl"
                required
              />
            </div>
          </div>

          {/* Prices (Optional) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price (Optional)
              </label>
              <input
                type="text"
                value={formData.price}
                onChange={(e) => handleInputChange('price', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="e.g., $99.99"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                السعر (اختياري)
              </label>
              <input
                type="text"
                value={formData.priceAr}
                onChange={(e) => handleInputChange('priceAr', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
                placeholder="مثال: ٩٩٫٩٩ ر.س"
                dir="rtl"
              />
            </div>
          </div>

          {/* Features (Optional) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Features (English)
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Add feature"
                />
                <button
                  onClick={addFeature}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Add
                </button>
              </div>
              <div className="space-y-1">
                {formData.features?.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded">
                    <span className="flex-1 text-sm">{feature}</span>
                    <button
                      onClick={() => removeFeature(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                المميزات (عربي)
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={featureInputAr}
                  onChange={(e) => setFeatureInputAr(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeatureAr())}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
                  placeholder="أضف ميزة"
                  dir="rtl"
                />
                <button
                  onClick={addFeatureAr}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  إضافة
                </button>
              </div>
              <div className="space-y-1">
                {formData.featuresAr?.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded">
                    <button
                      onClick={() => removeFeatureAr(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <span className="flex-1 text-sm text-right" dir="rtl">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* File Uploaders - Now using Cloudinary */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {isRTL ? 'صور المنتج' : 'Product Images'}
            </label>
            <FileUploaderCloudinary
              type="image"
              onUploadComplete={handleImagesUploaded}
              existingUrls={formData.imageUrls}
              maxFiles={10}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {isRTL ? 'فيديوهات المنتج' : 'Product Videos'}
            </label>
            <FileUploaderCloudinary
              type="video"
              onUploadComplete={handleVideosUploaded}
              existingUrls={formData.videoUrls}
              maxFiles={5}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <button
            onClick={onCancel}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition font-semibold"
          >
            {isRTL ? 'إلغاء' : 'Cancel'}
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => handleSubmit(false)}
              disabled={saving}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition font-semibold disabled:opacity-50 flex items-center gap-2"
            >
              <EyeOff className="w-5 h-5" />
              {isRTL ? 'حفظ كمسودة' : 'Save as Draft'}
            </button>
            <button
              onClick={() => handleSubmit(true)}
              disabled={saving}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold disabled:opacity-50 flex items-center gap-2"
            >
              {saving ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {isRTL ? 'جارٍ الحفظ...' : 'Saving...'}
                </>
              ) : (
                <>
                  <Eye className="w-5 h-5" />
                  {isRTL ? 'نشر المنتج' : 'Publish Product'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
