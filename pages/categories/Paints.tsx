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

const Paints: React.FC = () => {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  const category = CATEGORIES_DATA.find(c => c.slug === 'paints')!;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const fetchedProducts = await getPublishedProducts('paints');
      setProducts(fetchedProducts);
      setLoading(false);
    };
    
    loadProducts();
  }, []);

  // Old placeholder data - REMOVED
  const oldProducts: Product[] = [
    {
      id: 'p1',
      name: 'Premium Interior Paint',
      nameAr: 'دهان داخلي بريميوم',
      description: 'High-quality interior paint with excellent coverage',
      descriptionAr: 'دهان داخلي عالي الجودة بتغطية ممتازة',
      image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop',
      price: '$45.99',
      priceAr: '٤٥٫٩٩ ر.س',
      features: ['Washable', 'Low VOC', 'Quick Dry'],
      featuresAr: ['قابل للغسل', 'منخفض المركبات العضوية', 'سريع الجفاف'],
      brand: 'Premium Brand',
      color: 'White',
      type: 'Interior',
    },
    {
      id: 'p2',
      name: 'Exterior Weather Shield',
      nameAr: 'دهان خارجي مقاوم للطقس',
      description: 'Weather-resistant exterior paint for all conditions',
      descriptionAr: 'دهان خارجي مقاوم للطقس لجميع الظروف',
      image: 'https://images.unsplash.com/photo-1621948358546-2770ab57d965?w=400&h=300&fit=crop',
      price: '$52.99',
      priceAr: '٥٢٫٩٩ ر.س',
      features: ['UV Protection', 'Water Resistant', 'Long Lasting'],
      featuresAr: ['حماية من الأشعة فوق البنفسجية', 'مقاوم للماء', 'طويل الأمد'],
      brand: 'WeatherPro',
      type: 'Exterior',
    },
    {
      id: 'p3',
      name: 'Luxury Silk Finish',
      nameAr: 'دهان بلمسة حريرية فاخرة',
      description: 'Elegant silk finish for sophisticated interiors',
      descriptionAr: 'لمسة نهائية حريرية أنيقة للديكورات الراقية',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&h=300&fit=crop',
      price: '$68.99',
      priceAr: '٦٨٫٩٩ ر.س',
      features: ['Premium Quality', 'Smooth Finish', 'Elegant Look'],
      featuresAr: ['جودة فائقة', 'لمسة نهائية ناعمة', 'مظهر أنيق'],
      brand: 'Luxury Line',
      type: 'Interior',
    },
    {
      id: 'p4',
      name: 'Eco-Friendly Paint',
      nameAr: 'دهان صديق للبيئة',
      description: 'Environmentally friendly paint with zero VOC',
      descriptionAr: 'دهان صديق للبيئة بدون مركبات عضوية',
      image: 'https://images.unsplash.com/photo-1572364157820-40f39c571d81?w=400&h=300&fit=crop',
      price: '$49.99',
      priceAr: '٤٩٫٩٩ ر.س',
      features: ['Zero VOC', 'Eco Friendly', 'Safe for Kids'],
      featuresAr: ['بدون مركبات عضوية', 'صديق للبيئة', 'آمن للأطفال'],
      brand: 'EcoPaint',
      type: 'Interior',
    },
    {
      id: 'p5',
      name: 'Bold Colors Collection',
      nameAr: 'مجموعة ألوان جريئة',
      description: 'Vibrant and bold colors for creative spaces',
      descriptionAr: 'ألوان نابضة بالحياة وجريئة للمساحات الإبداعية',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
      price: '$39.99',
      priceAr: '٣٩٫٩٩ ر.س',
      features: ['Rich Colors', 'High Pigment', 'Easy Application'],
      featuresAr: ['ألوان غنية', 'صبغة عالية', 'سهل التطبيق'],
      brand: 'ColorMax',
      type: 'Interior',
    },
    {
      id: 'p6',
      name: 'Professional Primer',
      nameAr: 'برايمر احترافي',
      description: 'Professional-grade primer for perfect finish',
      descriptionAr: 'برايمر احترافي للحصول على لمسة نهائية مثالية',
      image: 'https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=400&h=300&fit=crop',
      price: '$29.99',
      priceAr: '٢٩٫٩٩ ر.س',
      features: ['Seals Surface', 'Improves Adhesion', 'Uniform Finish'],
      featuresAr: ['يغلق السطح', 'يحسن الالتصاق', 'لمسة نهائية موحدة'],
      brand: 'ProBase',
      type: 'Primer',
    },
  ];

  return (
    <div className={`min-h-screen ${isRTL ? 'font-arabic' : 'font-english'}`}>
      {/* Back Button */}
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

      {/* Hero Section */}
      <CategoryHero category={category} />

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-bold mb-8 text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'منتجاتنا' : 'Our Products'}
          </h2>
          
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-green-600" />
              <span className="ml-3 text-gray-600">{isRTL ? 'جارٍ التحميل...' : 'Loading...'}</span>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎨</div>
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

      {/* Contact Form */}
      <CategoryContactForm categoryName={category.name} categoryNameAr={category.nameAr} />
    </div>
  );
};

export default Paints;
