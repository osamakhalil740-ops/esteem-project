import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES_DATA } from '../constants';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const { language, setLanguage, t, dir } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const location = useLocation();
  const isRTL = language === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const navLinks = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.about, path: '/about' },
    { name: t.nav.services, path: '/services' },
    { name: t.nav.contact, path: '/contact' },
  ];

  const isCategoriesActive = location.pathname.startsWith('/categories');

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Logo className={`transition-all duration-300 ${scrolled ? 'h-14' : 'h-20'} w-auto`} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? 'text-primary' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Categories Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary ${
                  isCategoriesActive ? 'text-primary' : 'text-gray-600'
                }`}
              >
                {t.nav.categories}
                <ChevronDown size={16} className={`transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown Menu */}
              <div className={`absolute ${isRTL ? 'right-0' : 'left-0'} mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 transition-all duration-200 ${
                categoriesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
              }`}>
                <div className="py-2">
                  <Link
                    to="/categories"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors font-semibold border-b border-gray-100"
                  >
                    {t.categories.viewAll}
                  </Link>
                  {CATEGORIES_DATA.map((category) => (
                    <Link
                      key={category.id}
                      to={`/categories/${category.slug}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                    >
                      {isRTL ? category.nameAr : category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-gray-600 hover:text-primary transition-colors text-sm font-medium"
            >
              <Globe size={18} />
              <span>{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>
            <Link
              to="/contact"
              className="bg-primary hover:bg-[#169c5e] text-white px-5 py-2 rounded-full font-medium transition-all shadow-sm hover:shadow-md text-sm"
            >
              {t.nav.cta}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button
              onClick={toggleLanguage}
              className="text-gray-600 hover:text-primary"
            >
              <span className="font-bold">{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark hover:text-primary transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: scrolled ? '58px' : '88px' }}
        onClick={() => setIsOpen(false)}
      >
        <div 
          className={`bg-white w-full shadow-xl transform transition-transform duration-300 ${
            isOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-4 pt-2 pb-6 space-y-1 max-h-[calc(100vh-88px)] overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-4 rounded-lg text-lg font-medium transition-all ${
                   location.pathname === link.path 
                   ? 'text-primary bg-green-50' 
                   : 'text-gray-600 active:bg-gray-100'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Categories Mobile Section */}
            <div>
              <button
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                className={`w-full flex items-center justify-between px-4 py-4 rounded-lg text-lg font-medium transition-all ${
                  isCategoriesActive ? 'text-primary bg-green-50' : 'text-gray-600 active:bg-gray-100'
                }`}
              >
                <span>{t.nav.categories}</span>
                <ChevronDown size={20} className={`transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {categoriesOpen && (
                <div className="mt-1 ml-4 space-y-1">
                  <Link
                    to="/categories"
                    className="block px-4 py-3 rounded-lg text-base font-medium text-gray-600 active:bg-gray-100"
                  >
                    {t.categories.viewAll}
                  </Link>
                  {CATEGORIES_DATA.map((category) => (
                    <Link
                      key={category.id}
                      to={`/categories/${category.slug}`}
                      className="block px-4 py-3 rounded-lg text-base text-gray-600 active:bg-gray-100"
                    >
                      {isRTL ? category.nameAr : category.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            
            <div className="pt-4 px-3">
               <Link
                to="/contact"
                className="block w-full text-center bg-primary text-white px-6 py-4 rounded-lg font-bold text-lg active:bg-[#169c5e] transition-colors"
              >
                {t.nav.cta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;