import { useEffect } from 'react';

/**
 * Component to handle mobile-specific optimizations
 * Fixes viewport height for mobile browsers
 */
const MobileOptimizations: React.FC = () => {
  useEffect(() => {
    // Fix viewport height on mobile (accounts for browser chrome)
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    // Set viewport height on load and resize
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);

    // Cleanup
    return () => {
      window.removeEventListener('resize', setVH);
      window.removeEventListener('orientationchange', setVH);
    };
  }, []);

  return null;
};

export default MobileOptimizations;
