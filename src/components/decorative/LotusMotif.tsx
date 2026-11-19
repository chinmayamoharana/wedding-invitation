import React from 'react';

interface LotusMotifProps {
  className?: string;
  size?: number;
  colorVariant?: 'gold' | 'maroon' | 'roseGold';
}

export const LotusMotif: React.FC<LotusMotifProps> = ({
  className = '',
  size = 64,
  colorVariant = 'gold',
}) => {
  const gradientId = `lotusGrad-${colorVariant}-${Math.random().toString(36).substr(2, 5)}`;

  return (
    <svg
      width={size}
      height={size * 0.75}
      viewBox="0 0 100 75"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`transition-all duration-300 ${className}`}
      role="img"
      aria-label="Traditional Indian lotus motif"
    >
      <defs>
        {colorVariant === 'gold' && (
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="40%" stopColor="#C5A253" />
            <stop offset="85%" stopColor="#8C6424" />
          </linearGradient>
        )}
        {colorVariant === 'maroon' && (
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C44D68" />
            <stop offset="50%" stopColor="#781F32" />
            <stop offset="100%" stopColor="#4A0E1B" />
          </linearGradient>
        )}
        {colorVariant === 'roseGold' && (
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D0C5" />
            <stop offset="50%" stopColor="#D98880" />
            <stop offset="100%" stopColor="#A77B35" />
          </linearGradient>
        )}
      </defs>

      {/* Back outer petals */}
      <path
        d="M 50 45 C 32 30 18 42 12 55 C 26 58 40 52 50 45 Z"
        fill={`url(#${gradientId})`}
        opacity="0.85"
      />
      <path
        d="M 50 45 C 68 30 82 42 88 55 C 74 58 60 52 50 45 Z"
        fill={`url(#${gradientId})`}
        opacity="0.85"
      />

      {/* Middle side petals */}
      <path
        d="M 50 50 C 35 25 22 20 20 40 C 26 50 38 52 50 50 Z"
        fill={`url(#${gradientId})`}
        opacity="0.9"
      />
      <path
        d="M 50 50 C 65 25 78 20 80 40 C 74 50 62 52 50 50 Z"
        fill={`url(#${gradientId})`}
        opacity="0.9"
      />

      {/* Inner upright side petals */}
      <path
        d="M 50 55 C 40 28 32 18 36 10 C 44 20 47 38 50 55 Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M 50 55 C 60 28 68 18 64 10 C 56 20 53 38 50 55 Z"
        fill={`url(#${gradientId})`}
      />

      {/* Central dominant petal */}
      <path
        d="M 50 60 C 42 35 44 14 50 4 C 56 14 58 35 50 60 Z"
        fill={`url(#${gradientId})`}
      />

      {/* Lotus base calyx / pad */}
      <path
        d="M 34 58 C 42 66 58 66 66 58 C 58 62 42 62 34 58 Z"
        fill="#A77B35"
      />
      <circle cx="50" cy="62" r="2.5" fill="#C5A253" />
    </svg>
  );
};
