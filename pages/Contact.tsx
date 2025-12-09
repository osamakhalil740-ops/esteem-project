import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../constants';
import { Phone, Mail, MapPin, Send, Loader2 } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    
    setIsSubmitting(true);

    try {
      // Send data to Firestore using Modular syntax
      await addDoc(collection(db, 'messages'), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        createdAt: serverTimestamp(),
        status: 'new'
      });

      // Show success message
      alert(language === 'ar' ? 'تم استلام رسالتك بنجاح! سنتواصل معك قريباً.' : 'Message sent successfully! We will contact you soon.');
      
      // Clear form
      setFormData({ name: '', email: '', phone: '', message: '' });

    } catch (error) {
      console.error("Error adding document: ", error);
      alert(language === 'ar' ? 'حدث خطأ أثناء الإرسال، تأكد من اتصالك بالإنترنت.' : 'Error sending message, check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactDetails = [
    { icon: <Phone className="w-6 h-6" />, label: t.contact.info.phone, value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone}` },
    { icon: <Phone className="w-6 h-6" />, label: t.contact.info.whatsapp, value: CONTACT_INFO.phone, href: `https://wa.me/2${CONTACT_INFO.phone}` },
    { icon: <Mail className="w-6 h-6" />, label: t.contact.info.email, value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
    { icon: <MapPin className="w-6 h-6" />, label: t.contact.info.address, value: language === 'ar' ? CONTACT_INFO.address : CONTACT_INFO.addressEn, href: '#' },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-dark mb-4">{t.contact.title}</h1>
          <p className="text-xl text-gray-600">{t.contact.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Contact Info */}
          <div>
            <div className="bg-light/50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-8 text-dark">{t.hero.tagline}</h3>
              <div className="space-y-6">
                {contactDetails.map((item, index) => (
                  <a 
                    key={index} 
                    href={item.href}
                    className="flex items-center gap-4 group p-3 rounded-lg hover:bg-white transition-all"
                  >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <p className="text-lg font-bold text-dark dir-ltr">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
             <form onSubmit={handleSubmit} className="space-y-6">
               <div>
                 <label htmlFor="name" className="block text-sm font-bold text-black mb-2">{t.contact.form.name}</label>
                 <input 
                   type="text" 
                   id="name" 
                   name="name" 
                   required
                   value={formData.name}
                   onChange={handleChange}
                   className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-base"
                   placeholder={language === 'ar' ? "الاسم بالكامل" : "Full Name"}
                   autoComplete="name"
                 />
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                   <label htmlFor="email" className="block text-sm font-bold text-black mb-2">{t.contact.form.email}</label>
                   <input 
                     type="email" 
                     id="email" 
                     name="email" 
                     required
                     value={formData.email}
                     onChange={handleChange}
                     className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-base"
                     placeholder="example@gmail.com"
                     autoComplete="email"
                     inputMode="email"
                   />
                 </div>
                 <div>
                   <label htmlFor="phone" className="block text-sm font-bold text-black mb-2">{t.contact.form.phone}</label>
                   <input 
                     type="tel" 
                     id="phone" 
                     name="phone" 
                     value={formData.phone}
                     onChange={handleChange}
                     className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-base"
                     placeholder="01xxxxxxxxx"
                     autoComplete="tel"
                     inputMode="tel"
                   />
                 </div>
               </div>

               <div>
                 <label htmlFor="message" className="block text-sm font-bold text-black mb-2">{t.contact.form.message}</label>
                 <textarea 
                   id="message" 
                   name="message" 
                   rows={4}
                   required
                   value={formData.message}
                   onChange={handleChange}
                   className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none font-medium text-base"
                   placeholder={language === 'ar' ? "اكتب تفاصيل مشروعك هنا..." : "Tell us about your project..."}
                   autoComplete="off"
                 ></textarea>
               </div>

               <button 
                 type="submit"
                 disabled={isSubmitting}
                 className="w-full bg-primary hover:bg-[#169c5e] text-white font-bold py-4 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
               >
                 {isSubmitting ? (
                   <>
                     <Loader2 className="animate-spin" size={20} />
                     <span>{language === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</span>
                   </>
                 ) : (
                   <>
                     <span>{t.contact.form.submit}</span>
                     <Send size={18} />
                   </>
                 )}
               </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;