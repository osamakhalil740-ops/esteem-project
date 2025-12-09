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

const Restaurants: React.FC = () => {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  const category = CATEGORIES_DATA.find(c => c.slug === 'restaurants')!;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const fetchedProducts = await getPublishedProducts('restaurants');
      setProducts(fetchedProducts);
      setLoading(false);
    };
    
    loadProducts();
  }, []);

  const oldProducts: Product[] = [
    {
      id: 'r1',
      name: 'Mediterranean Grill',
      nameAr: 'مشويات البحر المتوسط',
      description: 'Authentic Mediterranean cuisine with fresh ingredients',
      descriptionAr: 'مطبخ متوسطي أصيل بمكونات طازجة',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
      features: ['Mediterranean', 'Outdoor Seating', 'Family Friendly'],
      featuresAr: ['متوسطي', 'جلسات خارجية', 'مناسب للعائلات'],
      type: 'Mediterranean',
      rating: 4.8,
    },
    {
      id: 'r2',
      name: 'Sushi Paradise',
      nameAr: 'جنة السوشي',
      description: 'Premium Japanese sushi and sashimi',
      descriptionAr: 'سوشي وساشيمي ياباني فاخر',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
      features: ['Japanese', 'Fresh Fish', 'Chef Specials'],
      featuresAr: ['ياباني', 'سمك طازج', 'أطباق الشيف الخاصة'],
      type: 'Japanese',
      rating: 4.9,
    },
    {
      id: 'r3',
      name: 'Italian Trattoria',
      nameAr: 'تراتوريا إيطالية',
      description: 'Traditional Italian pasta and pizza',
      descriptionAr: 'معكرونة وبيتزا إيطالية تقليدية',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      features: ['Italian', 'Wood-Fired Pizza', 'Wine Selection'],
      featuresAr: ['إيطالي', 'بيتزا بالفرن الحطبي', 'تشكيلة نبيذ'],
      type: 'Italian',
      rating: 4.7,
    },
    {
      id: 'r4',
      name: 'Steakhouse Prime',
      nameAr: 'ستيك هاوس برايم',
      description: 'Premium cuts of beef and grilled specialties',
      descriptionAr: 'قطع لحم بقري فاخرة ومشويات مميزة',
      image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop',
      features: ['Steakhouse', 'Premium Beef', 'Fine Dining'],
      featuresAr: ['ستيك هاوس', 'لحم بقري فاخر', 'طعام راقي'],
      type: 'Steakhouse',
      rating: 4.9,
    },
    {
      id: 'r5',
      name: 'Vegan Garden',
      nameAr: 'حديقة النباتيين',
      description: 'Healthy vegan and vegetarian options',
      descriptionAr: 'خيارات نباتية صحية',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
      features: ['Vegan', 'Organic', 'Healthy'],
      featuresAr: ['نباتي', 'عضوي', 'صحي'],
      type: 'Vegan',
      rating: 4.6,
    },
    {
      id: 'r6',
      name: 'Mexican Cantina',
      nameAr: 'كانتينا مكسيكية',
      description: 'Authentic Mexican tacos, burritos and more',
      descriptionAr: 'تاكو وبوريتو مكسيكي أصيل وأكثر',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
      features: ['Mexican', 'Spicy', 'Margaritas'],
      featuresAr: ['مكسيكي', 'حار', 'مارجريتا'],
      type: 'Mexican',
      rating: 4.7,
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
            {isRTL ? 'مطاعمنا' : 'Our Restaurants'}
          </h2>
          
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-green-600" />
              <span className="ml-3 text-gray-600">{isRTL ? 'جارٍ التحميل...' : 'Loading...'}</span>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🍽️</div>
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

export default Restaurants;
