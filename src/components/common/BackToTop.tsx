import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Only show after user has opened the invitation and scrolled into the website
      if (window.scrollY > window.innerHeight * 2.2) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-4 right-3 xs:right-4 sm:bottom-6 sm:right-6 z-40 p-2.5 xs:p-3 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep text-maroon-dark shadow-royal hover:shadow-gold-glow transition-all duration-300 border border-gold-light focus:outline-none focus:ring-2 focus:ring-gold"
          aria-label="Scroll back to top"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4 xs:w-5 xs:h-5 stroke-[2.5]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
