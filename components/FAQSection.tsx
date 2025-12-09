import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FAQSection: React.FC = () => {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      questionAr: 'ما هي الخدمات التي تقدمها Esteem Media؟',
      questionEn: 'What services does Esteem Media offer?',
      answerAr: 'نقدم مجموعة شاملة من خدمات التسويق الرقمي تشمل إدارة حسابات السوشيال ميديا، إنشاء وإدارة الحملات الإعلانية الممولة، تصميم المحتوى الإبداعي، وإعداد التقارير والتحليلات التفصيلية لقياس الأداء.',
      answerEn: 'We offer comprehensive digital marketing services including social media management, creating and managing paid ad campaigns, creative content design, and detailed reports and analytics to measure performance.',
    },
    {
      questionAr: 'كم من الوقت يستغرق رؤية النتائج؟',
      questionEn: 'How long does it take to see results?',
      answerAr: 'عادة ما تبدأ النتائج الأولية في الظهور خلال 2-4 أسابيع من بدء الحملة. النتائج الكبيرة والمستدامة تظهر عادة بعد 2-3 أشهر من التحسين المستمر والتعديلات الإستراتيجية.',
      answerEn: 'Initial results typically start showing within 2-4 weeks of campaign launch. Significant and sustainable results usually appear after 2-3 months of continuous optimization and strategic adjustments.',
    },
    {
      questionAr: 'هل تقدمون استشارة مجانية؟',
      questionEn: 'Do you offer a free consultation?',
      answerAr: 'نعم! نقدم استشارة مجانية لجميع العملاء الجدد. خلال الاستشارة، نقوم بتحليل وضعك الحالي، فهم أهدافك، واقتراح استراتيجية مخصصة لعملك.',
      answerEn: 'Yes! We offer a free consultation for all new clients. During the consultation, we analyze your current situation, understand your goals, and propose a customized strategy for your business.',
    },
    {
      questionAr: 'ما هي تكلفة خدماتكم؟',
      questionEn: 'What are your service costs?',
      answerAr: 'تختلف التكلفة حسب نطاق المشروع ومتطلباته. نقدم باقات مرنة تناسب جميع الميزانيات. يمكنك التواصل معنا للحصول على عرض سعر مخصص يناسب احتياجاتك.',
      answerEn: 'Costs vary based on project scope and requirements. We offer flexible packages suitable for all budgets. Contact us to get a customized quote that fits your needs.',
    },
    {
      questionAr: 'هل تعملون مع الشركات الصغيرة أيضاً؟',
      questionEn: 'Do you work with small businesses too?',
      answerAr: 'بالتأكيد! نعمل مع الشركات من جميع الأحجام - من المشاريع الناشئة إلى الشركات الكبرى. لدينا حلول مخصصة تناسب كل حجم عمل وميزانية.',
      answerEn: 'Absolutely! We work with businesses of all sizes - from startups to large corporations. We have customized solutions suitable for every business size and budget.',
    },
    {
      questionAr: 'كيف يمكنني متابعة أداء حملاتي؟',
      questionEn: 'How can I track my campaign performance?',
      answerAr: 'نقدم تقارير شهرية مفصلة تتضمن جميع المقاييس الهامة. كما يمكنك الوصول إلى لوحة تحكم خاصة لمتابعة الأداء في الوقت الفعلي، والتواصل المباشر مع مدير حسابك.',
      answerEn: 'We provide detailed monthly reports including all important metrics. You can also access a dedicated dashboard to track performance in real-time and communicate directly with your account manager.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <HelpCircle size={20} />
            <span className="font-medium">
              {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-lg text-gray-600">
            {language === 'ar' 
              ? 'إجابات سريعة على الأسئلة الأكثر شيوعاً'
              : 'Quick answers to common questions'}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl border-2 border-gray-200 overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-gray-100 transition-colors"
              >
                <span className="font-bold text-gray-900 text-lg pr-4">
                  {language === 'ar' ? faq.questionAr : faq.questionEn}
                </span>
                <ChevronDown
                  size={24}
                  className={`text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 py-5 bg-white border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">
                    {language === 'ar' ? faq.answerAr : faq.answerEn}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-12 text-center p-8 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {language === 'ar' ? 'لديك سؤال آخر؟' : 'Have another question?'}
          </h3>
          <p className="text-gray-600 mb-6">
            {language === 'ar' 
              ? 'فريقنا جاهز للإجابة على جميع استفساراتك'
              : 'Our team is ready to answer all your questions'}
          </p>
          <a
            href="/#/contact"
            className="inline-block bg-primary hover:bg-[#169c5e] text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            {language === 'ar' ? 'تواصل معنا الآن' : 'Contact Us Now'}
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
