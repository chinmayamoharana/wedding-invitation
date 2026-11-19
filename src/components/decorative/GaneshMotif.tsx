import React from 'react';

interface GaneshMotifProps {
  className?: string;
  size?: number;
}

export const GaneshMotif: React.FC<GaneshMotifProps> = ({ className = '', size = 96 }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-500 hover:scale-105"
        role="img"
        aria-label="Auspicious Lord Ganesha motif"
      >
        <defs>
          <linearGradient id="ganeshGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8D39B" />
            <stop offset="50%" stopColor="#C5A253" />
            <stop offset="100%" stopColor="#8C6424" />
          </linearGradient>
          <linearGradient id="maroonAccent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9E2A43" />
            <stop offset="100%" stopColor="#781F32" />
          </linearGradient>
          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#C5A253" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Outer auspicious halo circle */}
        <circle cx="60" cy="56" r="48" stroke="url(#ganeshGold)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="60" cy="56" r="44" stroke="url(#ganeshGold)" strokeWidth="0.8" opacity="0.4" />

        {/* Crown (Mukut) */}
        <path
          d="M50 24L60 14L70 24L66 32H54L50 24Z"
          fill="url(#ganeshGold)"
          stroke="#8C6424"
          strokeWidth="1"
        />
        <circle cx="60" cy="20" r="2.5" fill="url(#maroonAccent)" />
        <circle cx="60" cy="13" r="1.5" fill="#F3E5AB" />

        {/* Forehead Tilak (Trishul/Bindu) */}
        <path
          d="M57 32C57 36 60 38 60 41C60 38 63 36 63 32H57Z"
          fill="url(#maroonAccent)"
        />
        <circle cx="60" cy="30" r="2" fill="url(#maroonAccent)" />

        {/* Ears */}
        {/* Left ear */}
        <path
          d="M52 35C40 34 32 40 32 50C32 58 40 62 48 60C45 56 46 44 52 38"
          stroke="url(#ganeshGold)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#goldGlow)"
        />
        {/* Right ear */}
        <path
          d="M68 35C80 34 88 40 88 50C88 58 80 62 72 60C75 56 74 44 68 38"
          stroke="url(#ganeshGold)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#goldGlow)"
        />

        {/* Sacred Head & Trunk (Sond) */}
        <path
          d="M56 36C56 36 60 37 64 36C64 42 63 50 63 58C63 68 67 73 72 73C77 73 79 69 78 65C77 62 73 63 73 66"
          stroke="url(#ganeshGold)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#goldGlow)"
        />

        {/* Modak in palm / sweet motif */}
        <circle cx="76" cy="65" r="3" fill="url(#maroonAccent)" />
        <circle cx="76" cy="65" r="1.5" fill="#F3E5AB" />

        {/* Left Tusk (Dant) */}
        <path
          d="M52 54L46 56"
          stroke="url(#ganeshGold)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Lotus base petals */}
        <g opacity="0.85">
          <path
            d="M60 88C52 82 42 85 36 94C46 95 54 92 60 88Z"
            fill="url(#ganeshGold)"
          />
          <path
            d="M60 88C68 82 78 85 84 94C74 95 66 92 60 88Z"
            fill="url(#ganeshGold)"
          />
          <path
            d="M60 84C55 87 49 95 60 98C71 95 65 87 60 84Z"
            fill="url(#maroonAccent)"
          />
        </g>
      </svg>
      <span className="font-royal text-[11px] tracking-[0.25em] text-gold-deep uppercase mt-1 font-semibold">
        || श्री गणेशाय नमः ||
      </span>
    </div>
  );
};
