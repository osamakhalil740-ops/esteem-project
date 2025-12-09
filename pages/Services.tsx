import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Share2, Megaphone, PenTool, BarChart3, Check } from 'lucide-react';

const Services: React.FC = () => {
  const { t } = useLanguage();

  const icons = [
    <Share2 className="w-10 h-10" />,
    <Megaphone className="w-10 h-10" />,
    <PenTool className="w-10 h-10" />,
    <BarChart3 className="w-10 h-10" />,
  ];

  return (
    <div className="pt-24 pb-20 bg-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-dark mb-4">{t.services.title}</h1>
          <p className="text-xl text-gray-600">{t.services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.services.items.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {icons[index] || icons[0]}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-dark mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-600">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;