import React, { useMemo, useState, useEffect } from 'react';

interface Petal {
  id: number;
  type: 'rose' | 'marigold';
  left: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  opacity: number;
}

export const FloatingFloralPetals: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Only show falling petals after user scrolls past the envelope intro
  useEffect(() => {
    const handleScroll = () => {
      // Appear once user reaches the welcome/invitation section
      setIsVisible(window.scrollY > window.innerHeight * 2.2);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Subtle, restrained set of 8 realistic petals
  const petals = useMemo<Petal[]>(() => {
    const list: Petal[] = [];
    for (let i = 0; i < 8; i++) {
      list.push({
        id: i,
        type: i % 2 === 0 ? 'rose' : 'marigold',
        left: (i * 12 + 6) % 92 + 4,
        size: 16 + (i % 3) * 4,
        duration: 14 + (i % 4) * 2.5,
        delay: (i * 1.8) % 8,
        swayDuration: 3.5 + (i % 3) * 1.2,
        opacity: 0.5 + (i % 3) * 0.15,
      });
    }
    return list;
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden transition-opacity duration-1000"
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute top-[-40px]"
          style={{
            left: `${petal.left}%`,
            animation: `petalFall ${petal.duration}s linear infinite`,
            animationDelay: `${petal.delay}s`,
            opacity: petal.opacity,
          }}
        >
          <div
            style={{
              animation: `petalSway ${petal.swayDuration}s ease-in-out infinite alternate`,
            }}
          >
            {petal.type === 'rose' ? (
              <svg
                width={petal.size}
                height={petal.size * 1.25}
                viewBox="0 0 30 38"
                fill="none"
                style={{
                  filter: 'drop-shadow(0 2px 4px rgba(120, 31, 50, 0.2))',
                }}
              >
                <defs>
                  <linearGradient id={`roseGrad-${petal.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C44D68" />
                    <stop offset="50%" stopColor="#9E2A43" />
                    <stop offset="100%" stopColor="#781F32" />
                  </linearGradient>
                </defs>
                <path
                  d="M15 2 C25 6 30 18 27 28 C24 36 17 38 15 38 C13 38 6 36 3 28 C0 18 5 6 15 2 Z"
                  fill={`url(#roseGrad-${petal.id})`}
                />
              </svg>
            ) : (
              <svg
                width={petal.size * 0.85}
                height={petal.size * 1.3}
                viewBox="0 0 24 36"
                fill="none"
                style={{
                  filter: 'drop-shadow(0 2px 4px rgba(181, 138, 69, 0.2))',
                }}
              >
                <defs>
                  <linearGradient id={`marigoldGrad-${petal.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF176" />
                    <stop offset="45%" stopColor="#FFB300" />
                    <stop offset="100%" stopColor="#E65100" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2 C18 6 22 16 20 26 C18 33 14 36 12 36 C10 36 6 33 4 26 C2 16 6 6 12 2 Z"
                  fill={`url(#marigoldGrad-${petal.id})`}
                />
              </svg>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
