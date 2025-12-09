import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES_DATA } from '../constants';
import CategoryCard from './CategoryCard';

interface CategoriesGridProps {
  limit?: number;
  showTitle?: boolean;
}

const CategoriesGrid: React.FC<CategoriesGridProps> = ({ limit, showTitle = true }) => {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  
  const categoriesToShow = limit ? CATEGORIES_DATA.slice(0, limit) : CATEGORIES_DATA;

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {showTitle && (
          <div className={`text-center mb-12 ${isRTL ? 'font-arabic' : 'font-english'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              {t.categories.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t.categories.subtitle}
            </p>
          </div>
        )}
        
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoriesToShow.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesGrid;
