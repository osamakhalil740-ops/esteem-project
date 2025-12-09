import React from 'react';
import { CategoryItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface CategoryHeroProps {
  category: CategoryItem;
}

const CategoryHero: React.FC<CategoryHeroProps> = ({ category }) => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  const name = isRTL ? category.nameAr : category.name;
  const description = isRTL ? category.descriptionAr : category.description;

  return (
    <section 
      className="relative h-[400px] flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${category.heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="container mx-auto px-4 text-center z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          {name}
        </h1>
        <p className="text-xl md:text-2xl max-w-3xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
};

export default CategoryHero;
