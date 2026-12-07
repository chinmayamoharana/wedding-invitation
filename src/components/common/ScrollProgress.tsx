import React from 'react';
import { motion, useScroll } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();

  return (
    <div
      className="fixed top-0 left-0 right-0 h-1 z-50 bg-ivory-300/40 pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full bg-gradient-to-r from-gold-antique via-gold-light to-maroon origin-left will-change-transform"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
};
