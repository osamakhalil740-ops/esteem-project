import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import CategoriesGrid from '../components/CategoriesGrid';

const Categories: React.FC = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <div className={`min-h-screen ${isRTL ? 'font-arabic' : 'font-english'}`}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-500 to-blue-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            {isRTL ? 'جميع الفئات' : 'All Categories'}
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            {isRTL 
              ? 'استكشف مجموعتنا الواسعة من المنتجات والخدمات في مختلف الفئات'
              : 'Explore our wide range of products and services across different categories'}
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <CategoriesGrid showTitle={false} />
    </div>
  );
};

export default Categories;
