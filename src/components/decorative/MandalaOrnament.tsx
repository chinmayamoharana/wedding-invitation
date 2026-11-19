import React from 'react';

interface MandalaProps {
  className?: string;
  size?: number;
  opacity?: number;
  spinning?: boolean;
}

export const MandalaOrnament: React.FC<MandalaProps> = ({
  className = '',
  size = 320,
  opacity = 0.15,
  spinning = false,
}) => {
  return (
    <div
      className={`inline-block select-none pointer-events-none ${spinning ? 'animate-[spin_90s_linear_infinite]' : ''} ${className}`}
      style={{ opacity }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="mandalaGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C5A253" />
            <stop offset="50%" stopColor="#A77B35" />
            <stop offset="100%" stopColor="#8C6424" />
          </linearGradient>
        </defs>

        {/* Concentric rings */}
        <circle cx="100" cy="100" r="95" stroke="url(#mandalaGold)" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="90" stroke="url(#mandalaGold)" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="75" stroke="url(#mandalaGold)" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="100" cy="100" r="50" stroke="url(#mandalaGold)" strokeWidth="1" />
        <circle cx="100" cy="100" r="30" stroke="url(#mandalaGold)" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="12" fill="url(#mandalaGold)" opacity="0.4" />
        <circle cx="100" cy="100" r="6" fill="#C5A253" />

        {/* 12-petaled Radial Motif */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 100 100)`}>
            {/* Outer Petal */}
            <path
              d="M 100 10 C 94 25 90 40 100 50 C 110 40 106 25 100 10 Z"
              stroke="url(#mandalaGold)"
              strokeWidth="0.9"
              fill="none"
            />
            {/* Small Bead */}
            <circle cx="100" cy="15" r="1.5" fill="#C5A253" />
            {/* Mid Petal */}
            <path
              d="M 100 45 C 96 55 94 65 100 72 C 106 65 104 55 100 45 Z"
              stroke="url(#mandalaGold)"
              strokeWidth="0.8"
              fill="none"
            />
            {/* Inner Ray */}
            <line x1="100" y1="75" x2="100" y2="88" stroke="url(#mandalaGold)" strokeWidth="0.8" />
          </g>
        ))}

        {/* 8 diamond accents between petals */}
        {[15, 75, 135, 195, 255, 315].map((deg) => (
          <g key={`diamond-${deg}`} transform={`rotate(${deg} 100 100)`}>
            <polygon points="100,24 103,28 100,32 97,28" fill="url(#mandalaGold)" opacity="0.8" />
          </g>
        ))}
      </svg>
    </div>
  );
};
