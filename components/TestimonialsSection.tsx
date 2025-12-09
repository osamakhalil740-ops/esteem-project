import React from 'react';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const TestimonialsSection: React.FC = () => {
  const { t, language } = useLanguage();

  const testimonials = [
    {
      nameAr: 'أحمد محمد',
      nameEn: 'Ahmed Mohamed',
      roleAr: 'مدير تسويق - شركة تجارة إلكترونية',
      roleEn: 'Marketing Manager - E-commerce Company',
      textAr: 'تعاملي مع Esteem Media كان استثنائي! زادت مبيعاتنا بنسبة 250% في 3 أشهر فقط. فريق محترف وملتزم بالنتائج.',
      textEn: 'Working with Esteem Media was exceptional! Our sales increased by 250% in just 3 months. Professional team committed to results.',
      avatar: 'https://ui-avatars.com/api/?name=Ahmed+Mohamed&background=1DBF73&color=fff&size=128',
      rating: 5,
    },
    {
      nameAr: 'سارة أحمد',
      nameEn: 'Sara Ahmed',
      roleAr: 'مؤسسة - علامة تجارية للأزياء',
      roleEn: 'Founder - Fashion Brand',
      textAr: 'أفضل شركة تسويق تعاملت معها! التصاميم إبداعية والحملات الإعلانية فعالة جداً. أنصح بهم بشدة.',
      textEn: 'Best marketing agency I have worked with! Creative designs and highly effective ad campaigns. Highly recommend!',
      avatar: 'https://ui-avatars.com/api/?name=Sara+Ahmed&background=00A8E8&color=fff&size=128',
      rating: 5,
    },
    {
      nameAr: 'خالد عبدالله',
      nameEn: 'Khaled Abdullah',
      roleAr: 'صاحب مطعم',
      roleEn: 'Restaurant Owner',
      textAr: 'بفضل إدارتهم لحساباتنا على السوشيال ميديا، زاد عدد زبائننا بشكل كبير. خدمة ممتازة ونتائج ملموسة.',
      textEn: 'Thanks to their social media management, our customer base grew significantly. Excellent service and tangible results.',
      avatar: 'https://ui-avatars.com/api/?name=Khaled+Abdullah&background=FF6B6B&color=fff&size=128',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary opacity-5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? 'ماذا يقول عملاؤنا' : 'What Our Clients Say'}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'نفخر بثقة عملائنا ونسعى دائماً لتحقيق توقعاتهم وتجاوزها'
              : 'We take pride in our clients\' trust and always strive to meet and exceed their expectations'}
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-current" size={20} />
              ))}
            </div>
            <span className="text-gray-700 font-bold">4.9/5</span>
            <span className="text-gray-500">
              {language === 'ar' ? 'من 200+ تقييم' : 'from 200+ reviews'}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-primary opacity-20 group-hover:opacity-40 transition-opacity">
                <Quote size={48} />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={18} />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{language === 'ar' ? testimonial.textAr : testimonial.textEn}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img
                  src={testimonial.avatar}
                  alt={language === 'ar' ? testimonial.nameAr : testimonial.nameEn}
                  className="w-14 h-14 rounded-full ring-2 ring-primary ring-offset-2"
                />
                <div>
                  <div className="font-bold text-gray-900">
                    {language === 'ar' ? testimonial.nameAr : testimonial.nameEn}
                  </div>
                  <div className="text-sm text-gray-500">
                    {language === 'ar' ? testimonial.roleAr : testimonial.roleEn}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12">
          <p className="text-gray-600 font-medium">
            {language === 'ar' 
              ? '🏆 موثوق من قبل أكثر من 500 شركة في مصر والشرق الأوسط'
              : '🏆 Trusted by 500+ businesses across Egypt and the Middle East'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
