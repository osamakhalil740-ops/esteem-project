import React from 'react';
import { Users, Target, TrendingUp, Award } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import { useLanguage } from '../context/LanguageContext';

const StatisticsSection: React.FC = () => {
  const { language } = useLanguage();

  const stats = [
    {
      icon: Users,
      number: 500,
      suffix: '+',
      labelAr: 'عميل سعيد',
      labelEn: 'Happy Clients',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Target,
      number: 10000,
      suffix: '+',
      labelAr: 'حملة إعلانية',
      labelEn: 'Campaigns Launched',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: TrendingUp,
      number: 98,
      suffix: '%',
      labelAr: 'معدل النجاح',
      labelEn: 'Success Rate',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Award,
      number: 5,
      suffix: '+',
      labelAr: 'سنوات خبرة',
      labelEn: 'Years Experience',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-12">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
        >
          <div className={`${stat.bgColor} ${stat.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
            <stat.icon size={32} />
          </div>
          <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            <AnimatedCounter end={stat.number} suffix={stat.suffix} />
          </div>
          <div className="text-sm md:text-base text-gray-600 font-medium">
            {language === 'ar' ? stat.labelAr : stat.labelEn}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatisticsSection;
