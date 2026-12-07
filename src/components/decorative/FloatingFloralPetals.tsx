import React, { useMemo } from 'react';

type ParticleType = 'rose' | 'jasmine' | 'pinkPetal' | 'goldDust' | 'floralSparkle';

interface FloralParticle {
  id: number;
  type: ParticleType;
  left: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  opacity: number;
  mobileVisible: boolean;
}

export const FloatingFloralPetals: React.FC = () => {
  const particles = useMemo<FloralParticle[]>(() => {
    const types: ParticleType[] = [
      'rose',
      'jasmine',
      'goldDust',
      'pinkPetal',
      'rose',
      'goldDust',
      'jasmine',
      'floralSparkle',
      'pinkPetal',
      'goldDust',
      'rose',
      'jasmine',
      'goldDust',
      'pinkPetal',
      'floralSparkle',
      'rose',
    ];

    return types.map((type, i) => ({
      id: i,
      type,
      left: ((i * 17 + 4) % 92) + 4,
      size:
        type === 'goldDust'
          ? 4 + (i % 3) * 2
          : type === 'floralSparkle'
            ? 12 + (i % 2) * 4
            : 14 + (i % 4) * 3,
      duration: type === 'goldDust' ? 12 + (i % 4) * 2.5 : 15 + (i % 5) * 2.5,
      delay: (i * 1.35) % 10,
      swayDuration: 3.4 + (i % 3) * 1.1,
      opacity: type === 'goldDust' ? 0.55 : 0.42 + (i % 3) * 0.12,
      mobileVisible: i % 2 === 0,
    }));
  }, []);

  return (
    <div
      data-testid="floating-floral-petals"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className={`floral-particle absolute top-[-45px] ${p.mobileVisible ? 'block' : 'hidden sm:block'}`}
          style={{
            left: `${p.left}%`,
            animation: `petalFall ${p.duration}s linear infinite`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
          }}
        >
          <div
            className="floral-particle"
            style={{
              animation: `petalSway ${p.swayDuration}s ease-in-out infinite alternate`,
            }}
          >
            {p.type === 'rose' && (
              <svg
                width={p.size}
                height={p.size * 1.25}
                viewBox="0 0 30 38"
                fill="none"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(120, 31, 50, 0.2))' }}
              >
                <defs>
                  <linearGradient id={`roseGrad-${p.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C44D68" />
                    <stop offset="50%" stopColor="#9E2A43" />
                    <stop offset="100%" stopColor="#781F32" />
                  </linearGradient>
                </defs>
                <path
                  d="M15 2 C25 6 30 18 27 28 C24 36 17 38 15 38 C13 38 6 36 3 28 C0 18 5 6 15 2 Z"
                  fill={`url(#roseGrad-${p.id})`}
                />
              </svg>
            )}

            {p.type === 'pinkPetal' && (
              <svg
                width={p.size}
                height={p.size * 1.2}
                viewBox="0 0 28 34"
                fill="none"
                style={{ filter: 'drop-shadow(0 2px 3px rgba(198, 120, 140, 0.18))' }}
              >
                <defs>
                  <linearGradient id={`pinkGrad-${p.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FCE1E6" />
                    <stop offset="100%" stopColor="#E699AA" />
                  </linearGradient>
                </defs>
                <path
                  d="M14 2 C23 7 27 17 24 26 C21 32 16 33 14 33 C12 33 7 32 4 26 C1 17 5 7 14 2 Z"
                  fill={`url(#pinkGrad-${p.id})`}
                />
              </svg>
            )}

            {p.type === 'jasmine' && (
              <svg
                width={p.size}
                height={p.size}
                viewBox="0 0 32 32"
                fill="none"
                style={{ filter: 'drop-shadow(0 1px 3px rgba(70, 53, 44, 0.14))' }}
              >
                <g transform="translate(16 16)">
                  {[0, 60, 120, 180, 240, 300].map((angle) => (
                    <ellipse
                      key={angle}
                      cx="0"
                      cy="-8"
                      rx="3.2"
                      ry="6.8"
                      fill="#FFFDF9"
                      stroke="#EBDDC3"
                      strokeWidth="0.6"
                      transform={`rotate(${angle})`}
                    />
                  ))}
                  <circle cx="0" cy="0" r="2.6" fill="#D4AF37" />
                </g>
              </svg>
            )}

            {p.type === 'goldDust' && (
              <div
                className="rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  background: 'radial-gradient(circle, #FFFDF9 0%, #F3E5AB 50%, #C5A253 100%)',
                  boxShadow: '0 0 8px rgba(197, 162, 83, 0.75)',
                }}
              />
            )}

            {p.type === 'floralSparkle' && (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2 L14.2 9.2 L22 12 L14.2 14.8 L12 22 L9.8 14.8 L2 12 L9.8 9.2 Z"
                  fill="#C5A253"
                  fillOpacity="0.65"
                />
                <circle cx="12" cy="12" r="2" fill="#FFF9EF" />
              </svg>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
