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

const Clothes: React.FC = () => {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  const category = CATEGORIES_DATA.find(c => c.slug === 'clothes')!;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const fetchedProducts = await getPublishedProducts('clothes');
      setProducts(fetchedProducts);
      setLoading(false);
    };
    
    loadProducts();
  }, []);

  const oldProducts: Product[] = [
    {
      id: 'cl1',
      name: "Men's Casual Shirt",
      nameAr: 'قميص رجالي كاجوال',
      description: 'Comfortable cotton casual shirt for everyday wear',
      descriptionAr: 'قميص قطني مريح للارتداء اليومي',
      image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=300&fit=crop',
      price: '$29.99',
      priceAr: '١١٢٫٤٦ ر.س',
      features: ['100% Cotton', 'Machine Washable', 'Multiple Colors'],
      featuresAr: ['قطن ١٠٠٪', 'قابل للغسل', 'ألوان متعددة'],
      size: 'M, L, XL',
      rating: 4.6,
    },
    {
      id: 'cl2',
      name: "Women's Summer Dress",
      nameAr: 'فستان صيفي نسائي',
      description: 'Light and breezy summer dress',
      descriptionAr: 'فستان صيفي خفيف ومريح',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=300&fit=crop',
      price: '$49.99',
      priceAr: '١٨٧٫٤٦ ر.س',
      features: ['Lightweight', 'Floral Print', 'Perfect for Summer'],
      featuresAr: ['خفيف الوزن', 'نقشة زهور', 'مثالي للصيف'],
      size: 'S, M, L',
      rating: 4.8,
    },
    {
      id: 'cl3',
      name: 'Kids T-Shirt Set',
      nameAr: 'طقم تيشيرتات أطفال',
      description: 'Colorful t-shirt set for kids',
      descriptionAr: 'طقم تيشيرتات ملونة للأطفال',
      image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=300&fit=crop',
      price: '$24.99',
      priceAr: '٩٣٫٧١ ر.س',
      features: ['3-Pack', 'Soft Fabric', 'Fun Designs'],
      featuresAr: ['٣ قطع', 'قماش ناعم', 'تصاميم مرحة'],
      size: '4-12 Years',
      rating: 4.7,
    },
    {
      id: 'cl4',
      name: 'Business Suit',
      nameAr: 'بدلة عمل',
      description: 'Professional business suit for men',
      descriptionAr: 'بدلة عمل احترافية للرجال',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=300&fit=crop',
      price: '$199.99',
      priceAr: '٧٤٩٫٩٦ ر.س',
      features: ['Premium Fabric', 'Tailored Fit', 'Includes Tie'],
      featuresAr: ['قماش فاخر', 'قصة مفصلة', 'يشمل ربطة عنق'],
      size: 'All Sizes',
      rating: 4.9,
    },
    {
      id: 'cl5',
      name: 'Denim Jeans',
      nameAr: 'بنطلون جينز',
      description: 'Classic denim jeans for all occasions',
      descriptionAr: 'بنطلون جينز كلاسيكي لجميع المناسبات',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop',
      price: '$39.99',
      priceAr: '١٤٩٫٩٦ ر.س',
      features: ['Stretch Denim', 'Comfortable Fit', 'Durable'],
      featuresAr: ['دنيم مطاطي', 'مريح', 'متين'],
      size: '28-38',
      rating: 4.7,
    },
    {
      id: 'cl6',
      name: 'Sports Activewear',
      nameAr: 'ملابس رياضية',
      description: 'High-performance activewear for workouts',
      descriptionAr: 'ملابس رياضية عالية الأداء للتمارين',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop',
      price: '$59.99',
      priceAr: '٢٢٤٫٩٦ ر.س',
      features: ['Moisture-Wicking', 'Breathable', 'Flexible'],
      featuresAr: ['يمتص الرطوبة', 'قابل للتنفس', 'مرن'],
      size: 'S-XL',
      rating: 4.8,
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
            {isRTL ? 'ملابسنا' : 'Our Clothes'}
          </h2>
          
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-green-600" />
              <span className="ml-3 text-gray-600">{isRTL ? 'جارٍ التحميل...' : 'Loading...'}</span>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👔</div>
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

export default Clothes;
