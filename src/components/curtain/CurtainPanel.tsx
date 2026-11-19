import React from 'react';
import { motion, MotionValue } from 'framer-motion';

interface CurtainPanelProps {
  side: 'left' | 'right';
  progressX: MotionValue<string>;
  scaleX?: MotionValue<number>;
  rotateZ?: MotionValue<number>;
  rotateY?: MotionValue<number>;
}

export const CurtainPanel: React.FC<CurtainPanelProps> = ({
  side,
  progressX,
  scaleX,
  rotateZ,
  rotateY,
}) => {
  const isLeft = side === 'left';

  return (
    <motion.div
      style={{
        x: progressX,
        scaleX: scaleX || 1,
        rotateZ: rotateZ || 0,
        rotateY: rotateY || 0,
        transformOrigin: isLeft ? 'left center' : 'right center',
        boxShadow: isLeft
          ? '25px 0 60px -5px rgba(0, 0, 0, 0.75), 12px 0 30px rgba(61, 16, 29, 0.5)'
          : '-25px 0 60px -5px rgba(0, 0, 0, 0.75), -12px 0 30px rgba(61, 16, 29, 0.5)',
      }}
      className={`absolute top-0 bottom-0 h-full w-[calc(50vw+4px)] z-20 pointer-events-auto select-none overflow-hidden ${
        isLeft ? 'left-0' : 'right-0'
      }`}
    >
      {/* -----------------------------------------------------------------
          1. REALISTIC VELVET FABRIC FOLDS (Irregular Natural Drapes)
          Using carefully mapped widths, deep shadow crevices & soft blooms
      ------------------------------------------------------------------ */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background: isLeft
            ? `linear-gradient(
                to right,
                #2B0B14 0%,
                #451321 3%,
                #64182D 6%,
                #85243E 9%,
                #963D50 11%,
                #64182D 14%,
                #3D101D 16%,
                #2B0B14 17%,
                #4A1223 20%,
                #782039 25%,
                #963D50 28%,
                #85243E 31%,
                #521527 34%,
                #3D101D 36%,
                #2B0B14 37%,
                #5B162B 42%,
                #81243D 46%,
                #963D50 49%,
                #6E1C32 52%,
                #3D101D 55%,
                #260811 56%,
                #4D1324 60%,
                #782039 65%,
                #963D50 68%,
                #81243D 71%,
                #4D1324 74%,
                #360D19 76%,
                #2B0B14 77%,
                #561427 82%,
                #85243E 86%,
                #963D50 88%,
                #6E1C32 91%,
                #3D101D 93%,
                #260811 94%,
                #4D1324 96%,
                #6E1C32 98%,
                #3D101D 100%
              )`
            : `linear-gradient(
                to left,
                #2B0B14 0%,
                #451321 3%,
                #64182D 6%,
                #85243E 9%,
                #963D50 11%,
                #64182D 14%,
                #3D101D 16%,
                #2B0B14 17%,
                #4A1223 20%,
                #782039 25%,
                #963D50 28%,
                #85243E 31%,
                #521527 34%,
                #3D101D 36%,
                #2B0B14 37%,
                #5B162B 42%,
                #81243D 46%,
                #963D50 49%,
                #6E1C32 52%,
                #3D101D 55%,
                #260811 56%,
                #4D1324 60%,
                #782039 65%,
                #963D50 68%,
                #81243D 71%,
                #4D1324 74%,
                #360D19 76%,
                #2B0B14 77%,
                #561427 82%,
                #85243E 86%,
                #963D50 88%,
                #6E1C32 91%,
                #3D101D 93%,
                #260811 94%,
                #4D1324 96%,
                #6E1C32 98%,
                #3D101D 100%
              )`,
        }}
      />

      {/* -----------------------------------------------------------------
          2. WARM PALACE CEILING STAGE LIGHTING & ABSORPTION
          Simulates warm tungsten/amber light falling across velvet nap
      ------------------------------------------------------------------ */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background: `
            radial-gradient(
              ellipse at ${isLeft ? '80%' : '20%'} 0%,
              rgba(226, 197, 141, 0.22) 0%,
              rgba(150, 61, 80, 0.14) 30%,
              rgba(61, 16, 29, 0.1) 60%,
              rgba(0, 0, 0, 0.55) 100%
            )
          `,
        }}
      />

      {/* -----------------------------------------------------------------
          3. REAL VELVET NAP MICRO-GRAIN TEXTURE
          Subtle tactile woven micro-ribbing
      ------------------------------------------------------------------ */}
      <div
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              to right,
              rgba(255, 255, 255, 0.12) 0px,
              rgba(255, 255, 255, 0.12) 1px,
              transparent 1px,
              transparent 5px
            )
          `,
        }}
      />

      {/* -----------------------------------------------------------------
          4. IMPERIAL ANTIQUE-GOLD EMBROIDERED INNER BORDER
          Rich Indian Zardozi / Gota Patti Brocade Band with Inset Stitches
      ------------------------------------------------------------------ */}
      <div
        className={`absolute top-0 bottom-0 w-10 xs:w-12 sm:w-16 md:w-20 z-10 flex flex-col items-center justify-between pointer-events-none ${
          isLeft ? 'right-0' : 'left-0'
        }`}
        style={{
          background: `
            linear-gradient(
              to ${isLeft ? 'left' : 'right'},
              #782039 0%,
              #B58A45 15%,
              #E2C58D 45%,
              #FFF2C2 50%,
              #D9BC82 55%,
              #B58A45 85%,
              #521323 100%
            )
          `,
          boxShadow: isLeft
            ? '-5px 0 15px rgba(0, 0, 0, 0.5), inset 2px 0 5px rgba(255, 255, 255, 0.5)'
            : '5px 0 15px rgba(0, 0, 0, 0.5), inset -2px 0 5px rgba(255, 255, 255, 0.5)',
        }}
      >
        {/* Fine Gold Bullion Cord Border Line */}
        <div
          className={`absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#FFFDF9] via-[#E2C58D] to-[#8C6424] shadow-xs ${
            isLeft ? 'left-1 sm:left-2' : 'right-1 sm:right-2'
          }`}
        />

        {/* Traditional Indian Floral Vines & Paisley Zari Embroidery SVGs */}
        <div className="w-full h-full flex flex-col justify-around py-3 overflow-hidden">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="flex justify-center my-0.5 filter drop-shadow-[0_1.5px_1px_rgba(0,0,0,0.5)]"
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 36 36"
                fill="none"
                className="opacity-95"
              >
                {/* Paisley Kalka outer curl */}
                <path
                  d="M18 3 C12 7 9 14 12 21 C14 26 21 26 23 21 C26 15 23 8 18 3 Z"
                  fill="#FFF3C4"
                />
                {/* Deep burgundy velvet inlay within embroidery */}
                <path
                  d="M18 7 C14 10 12 15 14 20 C15 23 20 23 21 20 C23 16 21 11 18 7 Z"
                  fill="#64182D"
                />
                {/* Gold bead French knot center */}
                <circle cx="18" cy="18" r="2.2" fill="#E2C58D" />
                <circle cx="18" cy="11" r="1.5" fill="#FFFDF9" />
                {/* Symmetrical floral vine leaves */}
                <path
                  d="M10 24 C8 21 11 17 14 20 C13 23 10 24 10 24 Z"
                  fill="#E2C58D"
                />
                <path
                  d="M26 24 C28 21 25 17 22 20 C23 23 26 24 26 24 Z"
                  fill="#E2C58D"
                />
                <path
                  d="M18 33 L15 28 L21 28 Z"
                  fill="#B58A45"
                />
              </svg>
            </div>
          ))}
        </div>

        {/* Inner Gold Foil Dashed Stitching Line */}
        <div
          className={`absolute top-0 bottom-0 w-[1.5px] border-r border-dashed border-[#FFFDF9]/90 ${
            isLeft ? 'right-1 sm:right-2' : 'left-1 sm:left-2'
          }`}
        />
      </div>

      {/* -----------------------------------------------------------------
          5. NATURAL GOLDEN BULLION TASSELS ALONG THE INNER MEETING EDGE
          Real dimensional tassels with braided heads, collars & silk threads
      ------------------------------------------------------------------ */}
      <div
        className={`absolute top-0 bottom-0 w-4 z-15 pointer-events-none flex flex-col justify-around py-3 ${
          isLeft ? 'right-[-2px]' : 'left-[-2px]'
        }`}
      >
        {Array.from({ length: 26 }).map((_, i) => (
          <div
            key={i}
            className={`flex items-center my-0.5 filter drop-shadow-[0_2px_3px_rgba(0,0,0,0.55)] ${
              isLeft ? 'justify-end' : 'justify-start'
            }`}
          >
            <svg width="14" height="20" viewBox="0 0 14 20" fill="none">
              {/* Tassel cord loop */}
              <line x1="7" y1="0" x2="7" y2="4" stroke="#E2C58D" strokeWidth="1.2" />
              {/* Braided Gold Head Bead */}
              <ellipse cx="7" cy="6" rx="4" ry="2.8" fill="url(#tasselGold)" />
              {/* Dark wine collar thread */}
              <rect x="4" y="8.5" width="6" height="1.5" rx="0.5" fill="#64182D" />
              {/* Fine silk bullion fringe skirt with highlight */}
              <path
                d="M4 10 C3.5 14 3 17 4 20 L10 20 C11 17 10.5 14 10 10 Z"
                fill="url(#fringeGold)"
              />
              <line x1="5.5" y1="10" x2="5.5" y2="19" stroke="#FFFDF9" strokeWidth="0.5" opacity="0.6" />
              <line x1="8.5" y1="10" x2="8.5" y2="19" stroke="#B58A45" strokeWidth="0.5" opacity="0.6" />

              <defs>
                <linearGradient id="tasselGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF9EF" />
                  <stop offset="50%" stopColor="#E2C58D" />
                  <stop offset="100%" stopColor="#8C6424" />
                </linearGradient>
                <linearGradient id="fringeGold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B58A45" />
                  <stop offset="50%" stopColor="#E2C58D" />
                  <stop offset="100%" stopColor="#8C6424" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        ))}
      </div>

      {/* -----------------------------------------------------------------
          6. REALISTIC GOLDEN CURTAIN TIEBACK ROPE & ROSETTE
          Multi-strand braided cord with Zari medallion on outer flank
      ------------------------------------------------------------------ */}
      <div
        className={`absolute top-[48%] -translate-y-1/2 w-12 xs:w-14 sm:w-18 h-28 sm:h-32 pointer-events-none z-10 flex flex-col items-center justify-center scale-75 xs:scale-90 sm:scale-100 ${
          isLeft ? 'left-1.5 xs:left-3 sm:left-6 origin-left' : 'right-1.5 xs:right-3 sm:right-6 origin-right'
        }`}
      >
        {/* Braided gold cord loop with realistic texture */}
        <div
          className="w-12 sm:w-16 h-20 rounded-full border-[3px] border-[#E2C58D] opacity-75 shadow-lg"
          style={{
            borderStyle: 'double',
            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))',
          }}
        />

        {/* Rosette Zari Medallion */}
        <div className="w-8 h-8 sm:w-9 sm:h-9 -mt-10 rounded-full bg-gradient-to-br from-[#FFFDF9] via-[#E2C58D] to-[#8C6424] p-[2px] shadow-xl flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#782039] via-[#64182D] to-[#3D101D] border border-[#E2C58D]/70 flex items-center justify-center shadow-inner">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFFDF9] to-[#E2C58D] shadow-xs" />
          </div>
        </div>

        {/* Cascading Royal Tassel Skirt with Gold Cap */}
        <div className="flex flex-col items-center -mt-0.5 filter drop-shadow-[0_3px_5px_rgba(0,0,0,0.5)]">
          {/* Bell cap */}
          <div className="w-4 h-2.5 bg-gradient-to-b from-[#FFFDF9] via-[#E2C58D] to-[#8C6424] rounded-t-sm" />
          {/* Collar */}
          <div className="w-3.5 h-1 bg-[#64182D]" />
          {/* Flowing silk fringe */}
          <div className="w-4 h-9 bg-gradient-to-b from-[#E2C58D] via-[#B58A45] to-[#64182D] rounded-b-md shadow-sm" />
        </div>
      </div>
    </motion.div>
  );
};
