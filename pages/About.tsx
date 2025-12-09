import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Target, Lightbulb, Shield, Eye } from 'lucide-react';

const About: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    { 
      key: 'vision',
      icon: <Eye className="w-8 h-8" />,
      title: t.about.vision.title,
      text: t.about.vision.text,
      bg: 'bg-blue-50 text-secondary'
    },
    { 
      key: 'mission',
      icon: <Target className="w-8 h-8" />,
      title: t.about.mission.title,
      text: t.about.mission.text,
      bg: 'bg-green-50 text-primary'
    },
    { 
      key: 'values',
      icon: <Shield className="w-8 h-8" />,
      title: t.about.values.title,
      text: t.about.values.text,
      bg: 'bg-purple-50 text-purple-600'
    }
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-dark mb-6">{t.about.title}</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            {t.about.description}
          </p>
        </div>

        {/* Vision, Mission, Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((item, index) => (
            <div 
              key={item.key} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${item.bg}`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Visual Break */}
        <div className="rounded-3xl overflow-hidden shadow-2xl relative h-64 md:h-96">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Team collaboration and meeting" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-dark/40 flex items-center justify-center">
              <h2 className="text-white text-3xl md:text-5xl font-bold tracking-wide">{t.hero.tagline}</h2>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;