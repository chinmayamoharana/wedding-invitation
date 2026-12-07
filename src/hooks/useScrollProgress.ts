import { useState, useEffect, useRef } from 'react';

const SECTIONS = [
  'welcome',
  'invitation',
  'scratch',
  'ceremony',
  'venue',
  'countdown',
  'blessings',
  'memory-book',
  'thank-you',
];

export const useScrollProgress = () => {
  const [activeSection, setActiveSection] = useState('welcome');
  const tickingRef = useRef(false);

  useEffect(() => {
    const updateActive = () => {
      tickingRef.current = false;
      const scrollPosition = window.scrollY + 250;

      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection((prev) => (prev === SECTIONS[i] ? prev : SECTIONS[i]));
          break;
        }
      }
    };

    const handleScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateActive();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { activeSection };
};
