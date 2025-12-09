import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';
import StatisticsSection from '../components/StatisticsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/FAQSection';
import ProcessSection from '../components/ProcessSection';
import PricingSection from '../components/PricingSection';
import ScrollReveal from '../components/ScrollReveal';
import CategoriesGrid from '../components/CategoriesGrid';

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="pt-20">
      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-green-50 to-white py-16 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <ScrollReveal direction="left" className="w-full md:w-1/2 text-center md:text-start rtl:md:text-right">
              <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-primary text-sm font-semibold mb-6">
                {t.hero.tagline}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight mb-6">
                {t.hero.title}
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto md:mx-0">
                {t.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/contact"
                  className="bg-primary hover:bg-[#169c5e] text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-flex items-center justify-center gap-2"
                >
                  {t.hero.cta}
                  <ArrowIcon size={20} />
                </Link>
                <Link
                  to="/services"
                  className="bg-white hover:bg-gray-50 text-dark border border-gray-200 px-8 py-4 rounded-full font-bold text-lg transition-all"
                >
                  {t.nav.services}
                </Link>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={200} className="w-full md:w-1/2 relative">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                 <img 
                   src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                   alt="Digital Marketing Strategy & Analytics" 
                   className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                 />
               </div>
               {/* Decorative floating elements */}
               <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/10 rounded-full blur-2xl"></div>
               <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl"></div>
            </ScrollReveal>
          </div>

          {/* Statistics Section */}
          <ScrollReveal direction="up" delay={400}>
            <StatisticsSection />
          </ScrollReveal>
        </div>
      </section>

      {/* Categories Section */}
      <ScrollReveal direction="up">
        <CategoriesGrid />
      </ScrollReveal>

      {/* How We Work Process */}
      <ProcessSection />

      {/* Why Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">{t.whyUs.title}</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.whyUs.items.map((item, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 100}>
                <div 
                  className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                    <CheckCircle2 size={24} />
                  </div>
                  <p className="text-lg font-medium text-gray-800">{item}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <ScrollReveal direction="up">
             <div className="flex justify-between items-end mb-12">
               <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-dark mb-2">{t.services.title}</h2>
                  <p className="text-gray-600">{t.services.subtitle}</p>
               </div>
               <Link to="/services" className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-[#169c5e] transition-colors">
                  {t.nav.services} <ArrowIcon size={20} />
               </Link>
             </div>
           </ScrollReveal>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.services.items.map((service, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                     <h3 className="text-xl font-bold text-dark mb-3">{service.title}</h3>
                     <ul className="space-y-2">
                       {service.features.slice(0, 2).map((feat, idx) => (
                         <li key={idx} className="text-gray-600 text-sm flex items-start gap-2">
                           <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0"></span>
                           {feat}
                         </li>
                       ))}
                     </ul>
                  </div>
                </ScrollReveal>
              ))}
           </div>
           
           <div className="mt-8 text-center md:hidden">
              <Link to="/services" className="inline-flex items-center gap-2 text-primary font-bold">
                 {t.nav.services} <ArrowIcon size={20} />
              </Link>
           </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Pricing Section */}
      <PricingSection />

      {/* FAQ Section */}
      <FAQSection />
      
      {/* Quick CTA */}
      <section className="py-20 bg-dark text-white text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.hero.tagline}</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">{t.hero.subtitle}</p>
            <Link 
              to="/contact"
              className="inline-block bg-primary hover:bg-[#169c5e] text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-white/20"
            >
              {t.nav.cta}
            </Link>
         </div>
      </section>
    </div>
  );
};

export default Home;