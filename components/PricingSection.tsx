import React from 'react';
import { Check, Star, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const PricingSection: React.FC = () => {
  const { language } = useLanguage();

  const packages = [
    {
      nameAr: 'الباقة الأساسية',
      nameEn: 'Starter Package',
      descAr: 'مثالية للشركات الناشئة والصغيرة',
      descEn: 'Perfect for startups and small businesses',
      priceAr: 'حسب الطلب',
      priceEn: 'Custom',
      popular: false,
      featuresAr: [
        'إدارة منصة واحدة',
        '8 منشورات شهرياً',
        'تصميم احترافي',
        'رد على التعليقات',
        'تقرير شهري',
      ],
      featuresEn: [
        'Manage 1 platform',
        '8 posts per month',
        'Professional design',
        'Comments management',
        'Monthly report',
      ],
    },
    {
      nameAr: 'الباقة الاحترافية',
      nameEn: 'Professional Package',
      descAr: 'الأكثر شعبية للشركات المتنامية',
      descEn: 'Most popular for growing businesses',
      priceAr: 'حسب الطلب',
      priceEn: 'Custom',
      popular: true,
      featuresAr: [
        'إدارة 3 منصات',
        '20 منشور شهرياً',
        'تصميم متقدم + فيديوهات',
        'إدارة الإعلانات الممولة',
        'تقارير أسبوعية',
        'استشارات استراتيجية',
        'دعم على مدار الساعة',
      ],
      featuresEn: [
        'Manage 3 platforms',
        '20 posts per month',
        'Advanced design + videos',
        'Paid ads management',
        'Weekly reports',
        'Strategic consulting',
        '24/7 support',
      ],
    },
    {
      nameAr: 'الباقة المتميزة',
      nameEn: 'Premium Package',
      descAr: 'للشركات الكبرى التي تريد التفوق',
      descEn: 'For large companies seeking excellence',
      priceAr: 'حسب الطلب',
      priceEn: 'Custom',
      popular: false,
      featuresAr: [
        'إدارة جميع المنصات',
        '40+ منشور شهرياً',
        'محتوى إبداعي متنوع',
        'إعلانات ممولة متقدمة',
        'تقارير يومية',
        'مدير حساب مخصص',
        'استراتيجية تسويق شاملة',
        'تحليلات متقدمة',
      ],
      featuresEn: [
        'Manage all platforms',
        '40+ posts per month',
        'Diverse creative content',
        'Advanced paid ads',
        'Daily reports',
        'Dedicated account manager',
        'Comprehensive marketing strategy',
        'Advanced analytics',
      ],
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Zap size={20} />
            <span className="font-medium">
              {language === 'ar' ? 'الباقات والأسعار' : 'Packages & Pricing'}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? 'اختر الباقة المناسبة لك' : 'Choose Your Perfect Package'}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'باقات مرنة تناسب جميع احتياجاتك وميزانيتك'
              : 'Flexible packages that fit all your needs and budget'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-3xl border-2 p-8 transition-all duration-300 hover:-translate-y-2 ${
                pkg.popular
                  ? 'border-primary shadow-2xl scale-105'
                  : 'border-gray-200 shadow-lg hover:shadow-xl'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg">
                    <Star size={16} className="fill-current" />
                    {language === 'ar' ? 'الأكثر شعبية' : 'Most Popular'}
                  </div>
                </div>
              )}

              {/* Package Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {language === 'ar' ? pkg.nameAr : pkg.nameEn}
                </h3>
                <p className="text-gray-600 text-sm mb-6">
                  {language === 'ar' ? pkg.descAr : pkg.descEn}
                </p>
                <div className="text-4xl font-bold text-primary mb-2">
                  {language === 'ar' ? pkg.priceAr : pkg.priceEn}
                </div>
                <p className="text-gray-500 text-sm">
                  {language === 'ar' ? 'اتصل بنا للتسعير' : 'Contact for pricing'}
                </p>
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {(language === 'ar' ? pkg.featuresAr : pkg.featuresEn).map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <Check size={14} className="text-green-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="/#/contact"
                className={`block w-full text-center font-bold py-4 rounded-xl transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {language === 'ar' ? 'ابدأ الآن' : 'Get Started'}
              </a>
            </div>
          ))}
        </div>

        {/* Custom Package CTA */}
        <div className="mt-16 text-center p-8 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {language === 'ar' ? 'تحتاج شيء مختلف؟' : 'Need Something Different?'}
          </h3>
          <p className="text-gray-600 mb-6">
            {language === 'ar' 
              ? 'يمكننا تصميم باقة مخصصة تناسب احتياجاتك الفريدة'
              : 'We can design a custom package that fits your unique needs'}
          </p>
          <a
            href="/#/contact"
            className="inline-block bg-primary hover:bg-[#169c5e] text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            {language === 'ar' ? 'احصل على عرض مخصص' : 'Get Custom Quote'}
          </a>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
