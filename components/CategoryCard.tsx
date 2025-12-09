import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CategoryItem } from '../types';
import * as Icons from 'lucide-react';

interface CategoryCardProps {
  category: CategoryItem;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  
  // Get the icon component dynamically
  const IconComponent = (Icons as any)[category.icon] || Icons.Package;
  
  const name = isRTL ? category.nameAr : category.name;
  const shortDesc = isRTL ? category.shortDescAr : category.shortDesc;

  return (
    <Link 
      to={`/categories/${category.slug}`}
      className="group block"
    >
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full transform hover:-translate-y-2">
        {/* Icon & Color Header */}
        <div className={`bg-gradient-to-br ${category.gradient} p-8 flex items-center justify-center`}>
          <IconComponent className="w-16 h-16 text-white" strokeWidth={1.5} />
        </div>
        
        {/* Content */}
        <div className="p-6">
          <h3 className={`text-2xl font-bold mb-3 text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>
            {name}
          </h3>
          <p className={`text-gray-600 mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
            {shortDesc}
          </p>
          
          {/* Explore Button */}
          <div className={`flex items-center gap-2 text-${category.color} font-semibold group-hover:gap-4 transition-all`}>
            <span>{t.categories.explore}</span>
            <Icons.ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
