import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../constants';
import { Facebook, Instagram, Video, Lock } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: <Facebook size={20} />, href: CONTACT_INFO.social.facebook, label: 'Facebook' },
    { icon: <Instagram size={20} />, href: CONTACT_INFO.social.instagram, label: 'Instagram' },
    { icon: <Video size={20} />, href: CONTACT_INFO.social.tiktok, label: 'TikTok' },
  ];

  return (
    <footer className="bg-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          <div className="mb-6 md:mb-0 text-center md:text-right rtl:md:text-left">
            <div className="flex justify-center md:justify-end rtl:md:justify-start mb-4">
               {/* Used a white container for the logo to ensure text visibility */}
               <div className="bg-white p-3 rounded-xl inline-block shadow-lg">
                 <Logo className="h-24 w-auto" />
               </div>
            </div>
            <p className="text-gray-400 text-sm">{t.hero.tagline}</p>
          </div>

          <div className="flex space-x-6 rtl:space-x-reverse mb-6 md:mb-0">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>{t.footer.rights}</p>
          <Link to="/login" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors px-3 py-1 rounded hover:bg-gray-800">
            <Lock size={14} />
            <span>Admin Login</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;