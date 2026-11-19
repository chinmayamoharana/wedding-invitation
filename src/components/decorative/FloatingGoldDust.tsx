import React from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

const PARTICLES: Particle[] = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  x: (i * 17 + 5) % 96,
  y: (i * 23 + 8) % 90,
  size: (i % 3) + 2,
  duration: 6 + (i % 5) * 2,
  delay: (i % 4) * 1.5,
}));

export const FloatingGoldDust: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: 'radial-gradient(circle, #F3E5AB 0%, #C5A253 60%, transparent 100%)',
            boxShadow: '0 0 6px rgba(197, 162, 83, 0.6)',
          }}
          animate={{
            y: [-15, 15, -15],
            x: [-10, 10, -10],
            opacity: [0.2, 0.8, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};
