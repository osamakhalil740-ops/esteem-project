import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const WhatsAppButton: React.FC = () => {
  const whatsappNumber = CONTACT_INFO.phone.replace(/\s/g, ''); // Remove spaces
  const message = encodeURIComponent('Hello! I would like to know more about your services.');
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-3 md:p-4 rounded-full shadow-2xl active:bg-green-600 transition-all duration-300 active:scale-95 group"
      aria-label="Contact us on WhatsApp"
      style={{ touchAction: 'manipulation' }}
    >
      <MessageCircle size={24} className="md:w-7 md:h-7 animate-pulse group-hover:animate-none" />
      <span className="hidden md:block absolute -top-12 right-0 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
        Chat with us on WhatsApp
      </span>
    </a>
  );
};

export default WhatsAppButton;
