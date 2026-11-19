import React from 'react';

interface TraditionalArchProps {
  className?: string;
  children?: React.ReactNode;
}

export const TraditionalArch: React.FC<TraditionalArchProps> = ({ className = '', children }) => {
  return (
    <div className={`relative w-full max-w-4xl mx-auto ${className}`}>
      {/* Decorative Top Arch SVG */}
      <div className="w-full flex justify-center overflow-hidden">
        <svg
          viewBox="0 0 1000 160"
          className="w-full h-auto max-h-36 drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="archGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8C6424" />
              <stop offset="25%" stopColor="#C5A253" />
              <stop offset="50%" stopColor="#F3E5AB" />
              <stop offset="75%" stopColor="#C5A253" />
              <stop offset="100%" stopColor="#8C6424" />
            </linearGradient>
            <linearGradient id="archMaroon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5B1323" />
              <stop offset="50%" stopColor="#781F32" />
              <stop offset="100%" stopColor="#5B1323" />
            </linearGradient>
            <pattern id="jaaliPattern" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1.5" fill="#C5A253" opacity="0.4" />
              <path d="M0 10L10 0L20 10L10 20Z" fill="none" stroke="#C5A253" strokeWidth="0.5" opacity="0.3" />
            </pattern>
          </defs>

          {/* Top border beam */}
          <rect x="20" y="8" width="960" height="8" rx="4" fill="url(#archMaroon)" stroke="url(#archGold)" strokeWidth="1.5" />
          <line x1="20" y1="22" x2="980" y2="22" stroke="url(#archGold)" strokeWidth="1" strokeDasharray="4 4" />

          {/* Scalloped Cusped Arch Path */}
          <path
            d="M 50 160 
               L 50 70 
               Q 120 70 170 85 
               Q 220 100 270 70 
               Q 320 40 380 55 
               Q 440 70 500 28 
               Q 560 70 620 55 
               Q 680 40 730 70 
               Q 780 100 830 85 
               Q 880 70 950 70 
               L 950 160"
            stroke="url(#archGold)"
            strokeWidth="3"
            fill="none"
          />

          {/* Inner accent curve */}
          <path
            d="M 70 160 
               L 70 80 
               Q 135 80 180 93 
               Q 225 106 270 80 
               Q 315 52 375 66 
               Q 435 80 500 42 
               Q 565 80 625 66 
               Q 685 52 730 80 
               Q 775 106 820 93 
               Q 865 80 930 80 
               L 930 160"
            stroke="url(#archGold)"
            strokeWidth="1.2"
            strokeDasharray="2 2"
            fill="none"
            opacity="0.8"
          />

          {/* Center Pinnacle Kalash */}
          <g transform="translate(500, 26)">
            <circle cx="0" cy="-6" r="5" fill="url(#archGold)" />
            <path d="M-4 -11 L0 -20 L4 -11 Z" fill="url(#archGold)" />
            <circle cx="0" cy="-21" r="2" fill="#F3E5AB" />
          </g>
        </svg>
      </div>

      {/* Frame content container */}
      <div className="relative z-10 px-4 md:px-8">
        {children}
      </div>
    </div>
  );
};
