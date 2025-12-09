import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

interface CategoryContactFormProps {
  categoryName: string;
  categoryNameAr: string;
}

const CategoryContactForm: React.FC<CategoryContactFormProps> = ({ categoryName, categoryNameAr }) => {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        category: isRTL ? categoryNameAr : categoryName,
        status: 'new',
        createdAt: Timestamp.now(),
      });

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const displayCategoryName = isRTL ? categoryNameAr : categoryName;

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className={`text-3xl font-bold mb-6 text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>
            {t.categories.contactTitle} {displayCategoryName}
          </h2>

          {status === 'success' && (
            <div className="mb-6 p-4 bg-green-100 border border-green-300 text-green-800 rounded-lg">
              {isRTL ? 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.' : 'Message sent successfully! We will contact you soon.'}
            </div>
          )}

          {status === 'error' && (
            <div className="mb-6 p-4 bg-red-100 border border-red-300 text-red-800 rounded-lg">
              {isRTL ? 'حدث خطأ. يرجى المحاولة مرة أخرى.' : 'An error occurred. Please try again.'}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className={`block text-gray-700 font-semibold mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t.contact.form.name}
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>

            <div>
              <label className={`block text-gray-700 font-semibold mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t.contact.form.email}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                dir="ltr"
              />
            </div>

            <div>
              <label className={`block text-gray-700 font-semibold mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t.contact.form.phone}
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                dir="ltr"
              />
            </div>

            <div>
              <label className={`block text-gray-700 font-semibold mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t.contact.form.message}
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-green-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'loading' 
                ? (isRTL ? 'جارٍ الإرسال...' : 'Sending...') 
                : t.contact.form.submit
              }
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CategoryContactForm;
