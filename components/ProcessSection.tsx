import React from 'react';
import { MessageSquare, Lightbulb, Rocket, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ProcessSection: React.FC = () => {
  const { language } = useLanguage();

  const steps = [
    {
      icon: MessageSquare,
      titleAr: 'استشارة مجانية',
      titleEn: 'Free Consultation',
      descAr: 'نستمع لأهدافك ونفهم احتياجات عملك بدقة',
      descEn: 'We listen to your goals and understand your business needs precisely',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Lightbulb,
      titleAr: 'وضع الاستراتيجية',
      titleEn: 'Strategy Development',
      descAr: 'نصمم خطة تسويقية مخصصة تناسب ميزانيتك وأهدافك',
      descEn: 'We design a customized marketing plan that fits your budget and goals',
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: Rocket,
      titleAr: 'التنفيذ',
      titleEn: 'Execution',
      descAr: 'نطلق حملاتك ونبدأ بإنشاء محتوى جذاب واحترافي',
      descEn: 'We launch your campaigns and start creating engaging professional content',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: TrendingUp,
      titleAr: 'النتائج والتحسين',
      titleEn: 'Results & Optimization',
      descAr: 'نراقب الأداء ونحسن باستمرار لتحقيق أفضل النتائج',
      descEn: 'We monitor performance and continuously optimize for best results',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? 'كيف نعمل؟' : 'How We Work?'}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'عملية بسيطة وفعالة من البداية حتى تحقيق النتائج'
              : 'A simple and effective process from start to achieving results'}
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 opacity-20"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Number Circle */}
              <div className="text-center mb-6">
                <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white text-2xl font-bold shadow-lg relative z-10`}>
                  {index + 1}
                </div>
              </div>

              {/* Icon Card */}
              <div className={`${step.bgColor} p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100`}>
                <div className="flex justify-center mb-4">
                  <div className={`bg-gradient-to-br ${step.color} text-white p-4 rounded-xl`}>
                    <step.icon size={32} />
                  </div>
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3">
                  {language === 'ar' ? step.titleAr : step.titleEn}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {language === 'ar' ? step.descAr : step.descEn}
                </p>
              </div>

              {/* Arrow (Mobile) */}
              {index < steps.length - 1 && (
                <div className="md:hidden flex justify-center my-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16">
          <a
            href="/#/contact"
            className="inline-block bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold px-10 py-5 rounded-full text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            {language === 'ar' ? 'ابدأ رحلتك معنا الآن' : 'Start Your Journey Now'}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
