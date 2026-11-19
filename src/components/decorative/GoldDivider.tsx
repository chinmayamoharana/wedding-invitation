import React from 'react';

interface GoldDividerProps {
  className?: string;
  variant?: 'lotus' | 'simple' | 'kalash';
}

export const GoldDivider: React.FC<GoldDividerProps> = ({
  className = '',
  variant = 'lotus',
}) => {
  return (
    <div className={`flex items-center justify-center my-6 w-full max-w-md mx-auto ${className}`}>
      {/* Left decorative line */}
      <div className="flex-1 flex items-center">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold-antique to-gold" />
        <div className="w-1.5 h-1.5 rounded-full bg-gold-deep mx-1" />
        <div className="w-2.5 h-2.5 rotate-45 border border-gold bg-ivory-DEFAULT" />
      </div>

      {/* Central Motif */}
      <div className="px-3 flex items-center justify-center">
        {variant === 'lotus' && (
          <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
            <path
              d="M18 2C15 8 13 14 18 20C23 14 21 8 18 2Z"
              fill="#C5A253"
            />
            <path
              d="M18 10C12 7 8 10 7 17C12 17 16 14 18 10Z"
              fill="#A77B35"
            />
            <path
              d="M18 10C24 7 28 10 29 17C24 17 20 14 18 10Z"
              fill="#A77B35"
            />
            <circle cx="18" cy="21" r="1.5" fill="#781F32" />
          </svg>
        )}
        {variant === 'simple' && (
          <div className="flex items-center space-x-1.5">
            <div className="w-1.5 h-1.5 rotate-45 bg-gold-antique" />
            <div className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-gold-light to-gold shadow-xs" />
            <div className="w-1.5 h-1.5 rotate-45 bg-gold-antique" />
          </div>
        )}
        {variant === 'kalash' && (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="12" stroke="#C5A253" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="14" cy="14" r="4" fill="#781F32" />
            <circle cx="14" cy="14" r="2" fill="#F3E5AB" />
          </svg>
        )}
      </div>

      {/* Right decorative line */}
      <div className="flex-1 flex items-center">
        <div className="w-2.5 h-2.5 rotate-45 border border-gold bg-ivory-DEFAULT" />
        <div className="w-1.5 h-1.5 rounded-full bg-gold-deep mx-1" />
        <div className="h-[1px] w-full bg-gradient-to-l from-transparent via-gold-antique to-gold" />
      </div>
    </div>
  );
};
