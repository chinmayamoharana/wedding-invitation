import React from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: string;
  mobileVisible: boolean;
}

const PARTICLES: Particle[] = Array.from({ length: 10 }).map((_, i) => ({
  id: i,
  x: (i * 19 + 6) % 92,
  y: (i * 23 + 8) % 88,
  size: (i % 3) + 3,
  delay: `${(i % 4) * 0.7}s`,
  mobileVisible: i % 2 === 0,
}));

export const FloatingGoldDust: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className={`absolute rounded-full animate-pulse ${
            p.mobileVisible ? 'block' : 'hidden sm:block'
          }`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            background: 'radial-gradient(circle, #F3E5AB 0%, #C5A253 70%, transparent 100%)',
          }}
        />
      ))}
    </div>
  );
};
