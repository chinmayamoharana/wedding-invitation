import React from 'react';

interface DiyaProps {
  className?: string;
  size?: number;
}

export const SingleDiya: React.FC<DiyaProps> = ({ className = '', size = 56 }) => {
  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {/* Diya Flame with flickering animation */}
      <div className="relative -mb-1 animate-diya-flicker">
        <svg
          width={size * 0.4}
          height={size * 0.55}
          viewBox="0 0 24 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-diya-glow filter drop-shadow-md"
        >
          <defs>
            <radialGradient id="flameInner" cx="50%" cy="70%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="30%" stopColor="#FFF176" />
              <stop offset="70%" stopColor="#FF9800" />
              <stop offset="100%" stopColor="#E65100" />
            </radialGradient>
            <radialGradient id="flameOuter" cx="50%" cy="80%" r="60%">
              <stop offset="0%" stopColor="#FFE082" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#FF6F00" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#BF360C" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Flame outer halo */}
          <path
            d="M12 2C8 9 4 17 4 23C4 28 7.5 32 12 32C16.5 32 20 28 20 23C20 17 16 9 12 2Z"
            fill="url(#flameOuter)"
          />
          {/* Flame core */}
          <path
            d="M12 6C9.5 12 7 18 7 23C7 26.5 9.2 29 12 29C14.8 29 17 26.5 17 23C17 18 14.5 12 12 6Z"
            fill="url(#flameInner)"
          />
          {/* Flame white wick spark */}
          <circle cx="12" cy="24" r="2" fill="#FFFFFF" opacity="0.9" />
        </svg>
      </div>

      {/* Brass Diya Vessel */}
      <svg
        width={size}
        height={size * 0.5}
        viewBox="0 0 80 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="filter drop-shadow-sm"
      >
        <defs>
          <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="35%" stopColor="#C5A253" />
            <stop offset="70%" stopColor="#A77B35" />
            <stop offset="100%" stopColor="#684813" />
          </linearGradient>
          <linearGradient id="brassRim" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="100%" stopColor="#A77B35" />
          </linearGradient>
        </defs>

        {/* Diya Body bowl */}
        <path
          d="M 6 12 C 10 28 25 34 40 34 C 55 34 70 28 74 12 C 60 14 40 15 6 12 Z"
          fill="url(#brassGrad)"
          stroke="#8C6424"
          strokeWidth="1.2"
        />

        {/* Diya Spout (where wick sits) */}
        <path
          d="M 32 12 C 37 6 43 6 48 12 Z"
          fill="#5D4037"
        />

        {/* Ornate Rim */}
        <ellipse cx="40" cy="12" rx="34" ry="4" fill="url(#brassRim)" stroke="#8C6424" strokeWidth="0.8" />
        <ellipse cx="40" cy="12" rx="30" ry="2.5" fill="#4E342E" opacity="0.7" />

        {/* Diya Pedestal Stand */}
        <path
          d="M 34 33 L 30 38 L 50 38 L 46 33 Z"
          fill="url(#brassGrad)"
          stroke="#8C6424"
          strokeWidth="0.8"
        />
        <rect x="26" y="38" width="28" height="2" rx="1" fill="#A77B35" />
      </svg>
    </div>
  );
};

export const DiyaPair: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex items-center justify-between w-full max-w-lg mx-auto pointer-events-none ${className}`}>
      <SingleDiya size={64} className="transform -scale-x-100" />
      <SingleDiya size={64} />
    </div>
  );
};
