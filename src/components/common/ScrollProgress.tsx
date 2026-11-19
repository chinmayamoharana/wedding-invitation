import React, { useState, useEffect } from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export const ScrollProgress: React.FC = () => {
  const { scrollProgress } = useScrollProgress();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY >= window.innerHeight * 1.45);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-ivory-300/60 pointer-events-none transition-opacity duration-500">
      <div
        className="h-full bg-gradient-to-r from-gold-antique via-gold to-maroon-light transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};
