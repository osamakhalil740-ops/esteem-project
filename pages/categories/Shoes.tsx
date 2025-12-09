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

const Shoes: React.FC = () => {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  const category = CATEGORIES_DATA.find(c => c.slug === 'shoes')!;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const fetchedProducts = await getPublishedProducts('shoes');
      setProducts(fetchedProducts);
      setLoading(false);
    };
    
    loadProducts();
  }, []);

  const oldProducts: Product[] = [
    {
      id: 's1',
      name: 'Running Sneakers',
      nameAr: 'حذاء جري رياضي',
      description: 'Lightweight running shoes with cushioning',
      descriptionAr: 'أحذية جري خفيفة مع توسيد مريح',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
      price: '$79.99',
      priceAr: '٢٩٩٫٩٦ ر.س',
      features: ['Cushioned Sole', 'Breathable', 'Lightweight'],
      featuresAr: ['نعل مبطن', 'قابل للتنفس', 'خفيف الوزن'],
      size: '7-12',
      rating: 4.8,
    },
    {
      id: 's2',
      name: 'Formal Leather Shoes',
      nameAr: 'حذاء جلد رسمي',
      description: 'Classic leather shoes for formal occasions',
      descriptionAr: 'حذاء جلد كلاسيكي للمناسبات الرسمية',
      image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&h=300&fit=crop',
      price: '$119.99',
      priceAr: '٤٤٩٫٩٦ ر.س',
      features: ['Genuine Leather', 'Comfortable', 'Elegant'],
      featuresAr: ['جلد أصلي', 'مريح', 'أنيق'],
      size: '8-13',
      rating: 4.7,
    },
    {
      id: 's3',
      name: 'Casual Slip-Ons',
      nameAr: 'حذاء كاجوال بدون رباط',
      description: 'Easy slip-on shoes for everyday comfort',
      descriptionAr: 'حذاء سهل الارتداء للراحة اليومية',
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=300&fit=crop',
      price: '$49.99',
      priceAr: '١٨٧٫٤٦ ر.س',
      features: ['Slip-On Design', 'Canvas', 'Versatile'],
      featuresAr: ['تصميم بدون رباط', 'قماش كانفاس', 'متعدد الاستخدام'],
      size: '6-11',
      rating: 4.6,
    },
    {
      id: 's4',
      name: "Women's Heels",
      nameAr: 'كعب عالي نسائي',
      description: 'Elegant high heels for special occasions',
      descriptionAr: 'كعب عالي أنيق للمناسبات الخاصة',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=300&fit=crop',
      price: '$89.99',
      priceAr: '٣٣٧٫٤٦ ر.س',
      features: ['3-inch Heel', 'Comfortable', 'Stylish'],
      featuresAr: ['كعب ٣ بوصة', 'مريح', 'أنيق'],
      size: '5-10',
      rating: 4.7,
    },
    {
      id: 's5',
      name: 'Kids Sneakers',
      nameAr: 'حذاء رياضي للأطفال',
      description: 'Colorful and comfortable sneakers for kids',
      descriptionAr: 'أحذية رياضية ملونة ومريحة للأطفال',
      image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&h=300&fit=crop',
      price: '$39.99',
      priceAr: '١٤٩٫٩٦ ر.س',
      features: ['Velcro Straps', 'Durable', 'Fun Colors'],
      featuresAr: ['أربطة فيلكرو', 'متين', 'ألوان مرحة'],
      size: 'Kids 10-3',
      rating: 4.8,
    },
    {
      id: 's6',
      name: 'Winter Boots',
      nameAr: 'أحذية شتوية',
      description: 'Warm waterproof boots for winter',
      descriptionAr: 'أحذية دافئة مقاومة للماء للشتاء',
      image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=300&fit=crop',
      price: '$129.99',
      priceAr: '٤٨٧٫٤٦ ر.س',
      features: ['Waterproof', 'Insulated', 'Non-Slip'],
      featuresAr: ['مقاوم للماء', 'معزول', 'مانع للانزلاق'],
      size: '7-12',
      rating: 4.9,
    },
  ];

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
            {isRTL ? 'أحذيتنا' : 'Our Shoes'}
          </h2>
          
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-green-600" />
              <span className="ml-3 text-gray-600">{isRTL ? 'جارٍ التحميل...' : 'Loading...'}</span>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👟</div>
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

export default Shoes;
