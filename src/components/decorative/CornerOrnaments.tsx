import React from 'react';

export type CornerPosition = 'top-left' | 'top-right' | 'bottom-right' | 'bottom-left';

export interface CornerOrnamentSVGProps {
  className?: string;
  size?: number;
  corner?: CornerPosition;
}

export const CornerOrnamentSVG: React.FC<CornerOrnamentSVGProps> = ({
  className = '',
  size = 44,
  corner = 'top-left',
}) => {
  // Rotate around exact center (30, 30) of 60x60 viewBox:
  // - top-left: 0 deg (vertex at (2, 2))
  // - top-right: 90 deg (vertex at (58, 2))
  // - bottom-right: 180 deg (vertex at (58, 58))
  // - bottom-left: 270 deg (vertex at (2, 58))
  const rotation =
    corner === 'top-right'
      ? 90
      : corner === 'bottom-right'
      ? 180
      : corner === 'bottom-left'
      ? 270
      : 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: 'block' }}
    >
      <g transform={rotation ? `rotate(${rotation} 30 30)` : undefined}>
        {/* Ornate Leaf / Paisley Flourishes */}
        <path
          d="M4 4H36C26 8 20 16 18 26C16 18 8 12 4 4Z"
          fill="#C5A253"
          opacity="0.85"
        />
        <path
          d="M4 4V36C8 26 16 20 26 18C18 16 12 8 4 4Z"
          fill="#A77B35"
          opacity="0.85"
        />
        {/* Outer Solid Royal L-Border */}
        <path
          d="M2 2L58 2"
          stroke="#C5A253"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M2 2L2 58"
          stroke="#C5A253"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Inner Dashed Delicate Accent Line */}
        <path
          d="M8 8L42 8"
          stroke="#A77B35"
          strokeWidth="0.9"
          strokeDasharray="2.5 2"
        />
        <path
          d="M8 8L8 42"
          stroke="#A77B35"
          strokeWidth="0.9"
          strokeDasharray="2.5 2"
        />
        {/* Ruby & Kundan Corner Gems */}
        <circle cx="10" cy="10" r="2.5" fill="#781F32" />
        <circle cx="4" cy="4" r="2" fill="#F3E5AB" stroke="#C5A253" strokeWidth="0.5" />
      </g>
    </svg>
  );
};

export interface CardCornerOrnamentsProps {
  size?: number;
  className?: string;
  insetClassName?: string;
}

export const CardCornerOrnaments: React.FC<CardCornerOrnamentsProps> = ({
  size = 40,
  className = '',
  insetClassName,
}) => {
  return (
    <>
      {/* Top Left */}
      <div
        className={`absolute top-1.5 xs:top-2 left-1.5 xs:left-2 pointer-events-none select-none z-10 ${
          insetClassName || ''
        }`}
      >
        <CornerOrnamentSVG
          size={size}
          corner="top-left"
          className={className}
        />
      </div>

      {/* Top Right */}
      <div
        className={`absolute top-1.5 xs:top-2 right-1.5 xs:right-2 pointer-events-none select-none z-10 ${
          insetClassName || ''
        }`}
      >
        <CornerOrnamentSVG
          size={size}
          corner="top-right"
          className={className}
        />
      </div>

      {/* Bottom Right */}
      <div
        className={`absolute bottom-1.5 xs:bottom-2 right-1.5 xs:right-2 pointer-events-none select-none z-10 ${
          insetClassName || ''
        }`}
      >
        <CornerOrnamentSVG
          size={size}
          corner="bottom-right"
          className={className}
        />
      </div>

      {/* Bottom Left */}
      <div
        className={`absolute bottom-1.5 xs:bottom-2 left-1.5 xs:left-2 pointer-events-none select-none z-10 ${
          insetClassName || ''
        }`}
      >
        <CornerOrnamentSVG
          size={size}
          corner="bottom-left"
          className={className}
        />
      </div>
    </>
  );
};
