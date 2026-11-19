import React from 'react';
import { motion } from 'framer-motion';

export const HangingGarlands: React.FC = () => {
  return (
    <div className="absolute top-0 left-0 right-0 pointer-events-none z-20 flex justify-between overflow-hidden">
      {/* Left Hanging Garland Cluster */}
      <motion.div
        className="flex space-x-2 sm:space-x-3 origin-top scale-75 xs:scale-90 sm:scale-100"
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <GarlandStrand height={120} marigolds={6} />
        <GarlandStrand height={160} marigolds={8} delay={0.3} />
        <div className="hidden xs:block">
          <GarlandStrand height={100} marigolds={5} delay={0.6} />
        </div>
      </motion.div>

      {/* Center Swag Garland */}
      <div className="hidden md:flex flex-1 justify-center px-4 pt-1">
        <svg
          viewBox="0 0 600 60"
          className="w-full max-w-xl h-12 opacity-80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Swag string */}
          <path
            d="M 10 0 Q 300 70 590 0"
            stroke="#A77B35"
            strokeWidth="1.5"
            fill="none"
          />
          {/* Marigolds along swag */}
          {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((cx, i) => {
            // Quadratic bezier calculation for y
            const t = (cx - 10) / 580;
            const cy = 2 * (1 - t) * t * 70;
            const isYellow = i % 2 === 0;
            return (
              <g key={cx}>
                {/* Mango leaf */}
                <path
                  d={`M ${cx} ${cy} Q ${cx - 5} ${cy + 12} ${cx} ${cy + 18} Q ${cx + 5} ${cy + 12} ${cx} ${cy}`}
                  fill="#3B6E3D"
                  opacity="0.8"
                />
                {/* Flower */}
                <circle cx={cx} cy={cy + 4} r={6} fill={isYellow ? '#FFB800' : '#E65100'} />
                <circle cx={cx} cy={cy + 4} r={3} fill={isYellow ? '#FFF176' : '#FF9800'} />
                <circle cx={cx} cy={cy + 4} r={1.2} fill="#B71C1C" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Right Hanging Garland Cluster */}
      <motion.div
        className="flex space-x-2 sm:space-x-3 origin-top scale-75 xs:scale-90 sm:scale-100"
        animate={{ rotate: [2, -2, 2] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="hidden xs:block">
          <GarlandStrand height={100} marigolds={5} delay={0.4} />
        </div>
        <GarlandStrand height={170} marigolds={9} delay={0.1} />
        <GarlandStrand height={110} marigolds={6} delay={0.7} />
      </motion.div>
    </div>
  );
};

interface GarlandStrandProps {
  height: number;
  marigolds: number;
  delay?: number;
}

const GarlandStrand: React.FC<GarlandStrandProps> = ({ height, marigolds, delay = 0 }) => {
  return (
    <motion.div
      className="flex flex-col items-center"
      style={{ height }}
      animate={{ y: [0, 4, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {/* String */}
      <div className="w-[1.5px] bg-gold-antique h-4 opacity-70" />
      
      {/* Repeated Marigold & Leaf nodes */}
      {Array.from({ length: marigolds }).map((_, idx) => {
        const isOrange = idx % 2 === 0;
        return (
          <div key={idx} className="relative flex flex-col items-center -my-0.5">
            {/* Small Mango Leaf */}
            {idx % 3 === 0 && (
              <svg width="12" height="14" viewBox="0 0 12 14" className="opacity-75 -mb-1">
                <path d="M6 0 C2 4 1 9 6 14 C11 9 10 4 6 0 Z" fill="#2E7D32" />
              </svg>
            )}
            
            {/* Fluffy Marigold Flower */}
            <div
              className={`w-4 h-4 rounded-full shadow-sm flex items-center justify-center ${
                isOrange
                  ? 'bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600'
                  : 'bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-500'
              }`}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-maroon-DEFAULT/60" />
            </div>
            
            {/* Tiny connecting thread */}
            <div className="w-[1px] h-1.5 bg-gold-deep/50" />
          </div>
        );
      })}

      {/* Bell / Brass Ghungroo at the bottom tip */}
      <div className="w-2.5 h-3 bg-gradient-to-b from-gold-shimmer to-gold-deep rounded-b-sm shadow-xs mt-0.5" />
    </motion.div>
  );
};
