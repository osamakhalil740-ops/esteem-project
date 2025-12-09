import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Product } from '../types';
import { Star } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">
          {isRTL ? 'لا توجد منتجات متاحة حالياً' : 'No products available at the moment'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => {
        const name = isRTL ? product.nameAr : product.name;
        const description = isRTL ? product.descriptionAr : product.description;
        const price = isRTL ? product.priceAr : product.price;

        return (
          <div 
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
          >
            {/* Image or Video */}
            <div className="relative h-64 overflow-hidden bg-gray-900">
              {product.videoUrls && product.videoUrls.length > 0 ? (
                <video 
                  src={product.videoUrls[0]} 
                  className="w-full h-full object-contain"
                  controls
                  poster={product.image}
                  preload="metadata"
                />
              ) : (
                <img 
                  src={product.image} 
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              )}
              {product.rating && (
                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold">{product.rating}</span>
                </div>
              )}
              {/* Media indicators */}
              {((product.imageUrls && product.imageUrls.length > 1) || (product.videoUrls && product.videoUrls.length > 0)) && (
                <div className="absolute bottom-2 left-2 flex gap-1">
                  {product.imageUrls && product.imageUrls.length > 1 && (
                    <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                      📷 {product.imageUrls.length}
                    </span>
                  )}
                  {product.videoUrls && product.videoUrls.length > 0 && (
                    <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                      🎥 {product.videoUrls.length}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className={`font-bold text-lg mb-2 text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>
                {name}
              </h3>
              <p className={`text-gray-600 text-sm mb-3 line-clamp-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {description}
              </p>
              
              {/* Features */}
              {product.features && product.features.length > 0 && (
                <ul className={`text-xs text-gray-500 mb-3 space-y-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {(isRTL ? product.featuresAr : product.features)?.slice(0, 2).map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-green-500 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              )}

              {/* Price */}
              {price && (
                <div className={`font-bold text-xl text-green-600 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {price}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductGrid;
