import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { GoldDivider } from '../decorative/GoldDivider';
import { CornerOrnamentSVG } from '../decorative/CornerOrnaments';

interface RolledScrollRevealProps {
  scrollYProgress: MotionValue<number>;
}

const WoodenGoldFinial: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <div
    className={`relative flex items-center shrink-0 select-none ${
      side === 'left' ? 'flex-row-reverse' : 'flex-row'
    }`}
    aria-hidden="true"
  >
    {/* Carved brass/gold collar */}
    <div
      className="w-2.5 h-8 sm:h-9 rounded-sm border border-amber-900/40 shadow-md"
      style={{
        background:
          'linear-gradient(180deg, #7A5416 0%, #D9B45A 35%, #FFF2C6 50%, #B78932 78%, #5B3C0C 100%)',
      }}
    />
    {/* Carved rounded finial knob (stationary, no spinning) */}
    <div
      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-amber-950/50 shadow-lg flex items-center justify-center ${
        side === 'left' ? '-mr-0.5' : '-ml-0.5'
      }`}
      style={{
        background:
          'radial-gradient(circle at 35% 30%, #FFF4CC 0%, #D4A84E 35%, #9B6B22 72%, #5A3A0E 100%)',
      }}
    >
      <div className="w-2.5 h-2.5 rounded-full bg-amber-100/50 blur-[0.5px]" />
    </div>
    {/* Finial tip */}
    <div
      className={`w-2 h-3 border border-amber-950/40 ${
        side === 'left' ? 'rounded-l-full -mr-0.5' : 'rounded-r-full -ml-0.5'
      }`}
      style={{
        background: 'linear-gradient(180deg, #E5C16C 0%, #8E5F1B 100%)',
      }}
    />
  </div>
);

const HangingMotifSVG: React.FC<{ flip?: boolean }> = ({ flip }) => (
  <svg
    width="28"
    height="44"
    viewBox="0 0 36 58"
    fill="none"
    className={`text-maroon/80 ${flip ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    <path
      d="M18 2 C26 4 31 12 29 21 C27 29 20 33 15 30 C10 27 11 19 16 17 C20 15 23 19 21 22"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="#781F32"
      fillOpacity="0.16"
    />
    <circle cx="18" cy="36" r="2.2" fill="currentColor" />
    <path d="M12 40 L24 40 L21 48 L15 48 Z" fill="currentColor" fillOpacity="0.75" />
    <line x1="14" y1="48" x2="13" y2="55" stroke="currentColor" strokeWidth="1.2" />
    <line x1="18" y1="48" x2="18" y2="57" stroke="currentColor" strokeWidth="1.2" />
    <line x1="22" y1="48" x2="23" y2="55" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const RolledScrollReveal: React.FC<RolledScrollRevealProps> = ({
  scrollYProgress,
}) => {
  // Strictly vertical unroll without rotating rods/finials
  const closedCylinderHeight = useTransform(scrollYProgress, [0.04, 0.7], [46, 12]);
  const parchmentHeight = useTransform(scrollYProgress, [0.06, 0.78], [0, 395]);
  const parchmentOpacity = useTransform(scrollYProgress, [0.05, 0.16], [0, 1]);

  // Progressive reveal printed on the scroll
  const topTextOpacity = useTransform(scrollYProgress, [0.18, 0.34], [0, 1]);
  const namesOpacity = useTransform(scrollYProgress, [0.32, 0.48], [0, 1]);
  const dateOpacity = useTransform(scrollYProgress, [0.5, 0.74], [0, 1]);

  return (
    <div className="relative w-full max-w-[510px] mx-auto flex flex-col items-center">
      {/* TOP STATIONARY GOLDEN ROD + ROLLED PARCHMENT */}
      <div className="relative w-full flex items-center justify-center z-20">
        <WoodenGoldFinial side="left" />

        <div className="relative flex-1 flex flex-col items-center">
          {/* Metallic Golden Scroll Rod */}
          <div
            className="relative w-full h-7 sm:h-8 rounded-full border border-amber-900/50 shadow-lg overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, #7A5416 0%, #C89F48 18%, #F8E5A8 42%, #FFFDF5 50%, #D5AD53 68%, #9A6D22 88%, #5B3C0C 100%)',
            }}
          >
            <div className="absolute inset-y-0 left-5 w-1 bg-amber-950/30" />
            <div className="absolute inset-y-0 right-5 w-1 bg-amber-950/30" />
          </div>

          {/* Initially Rolled Embossed Golden Parchment Cylinder */}
          <motion.div
            style={{ height: closedCylinderHeight }}
            className="relative w-[92%] -mt-1.5 rounded-b-2xl border-x border-b border-amber-800/50 shadow-md overflow-hidden flex items-center justify-center"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #C7A049 0%, #EAD295 38%, #F6E6BD 55%, #CFA854 85%, #9B7228 100%)',
              }}
            />
          </motion.div>
        </div>

        <WoodenGoldFinial side="right" />
      </div>

      {/* UNROLLING ROYAL PARCHMENT CARD */}
      <motion.div
        data-testid="scroll-parchment"
        style={{ height: parchmentHeight, opacity: parchmentOpacity }}
        className="relative w-[86%] sm:w-[84%] -mt-1 border-x-2 border-amber-700/65 shadow-royal-lg overflow-hidden"
      >
        {/* Warm Antique Gold Parchment Texture */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: '#F3DFB1',
            backgroundImage:
              'radial-gradient(circle at 50% 35%, rgba(255, 251, 240, 0.72) 0%, rgba(238, 210, 148, 0.45) 60%, rgba(204, 162, 86, 0.38) 100%)',
          }}
        />

        {/* Double Filigree Border */}
        <div className="absolute inset-2.5 sm:inset-3 border border-gold-antique/75 pointer-events-none">
          <div className="absolute inset-1 border border-maroon/25" />
        </div>

        {/* Ornate Corner Filigree */}
        <div className="absolute top-3 left-3 pointer-events-none opacity-80">
          <CornerOrnamentSVG size={32} corner="top-left" />
        </div>
        <div className="absolute top-3 right-3 pointer-events-none opacity-80">
          <CornerOrnamentSVG size={32} corner="top-right" />
        </div>
        <div className="absolute bottom-3 left-3 pointer-events-none opacity-80">
          <CornerOrnamentSVG size={32} corner="bottom-left" />
        </div>
        <div className="absolute bottom-3 right-3 pointer-events-none opacity-80">
          <CornerOrnamentSVG size={32} corner="bottom-right" />
        </div>

        {/* Hanging Paisley Motifs */}
        <div className="absolute top-4 left-7 sm:left-9 pointer-events-none">
          <HangingMotifSVG />
        </div>
        <div className="absolute top-4 right-7 sm:right-9 pointer-events-none">
          <HangingMotifSVG flip />
        </div>

        {/* Printed Scroll Content */}
        <div className="relative h-full flex flex-col items-center justify-between px-6 sm:px-10 py-5 text-center">
          {/* Top Invocation */}
          <motion.div style={{ opacity: topTextOpacity }} className="pt-0.5">
            <p className="font-royal text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-maroon font-semibold">
              || Shree Ganeshaya Namah ||
            </p>
            <p className="mt-1 font-serif italic text-xs sm:text-sm text-royalText max-w-[265px] mx-auto leading-snug">
              With the heavenly blessings of{' '}
              <span className="font-semibold text-maroon-dark">
                {weddingConfig.brideParents.familyTitle}
              </span>{' '}
              &amp;{' '}
              <span className="font-semibold text-maroon-dark">
                {weddingConfig.groomParents.familyTitle}
              </span>
            </p>
          </motion.div>

          {/* Couple Names */}
          <motion.div
            style={{ opacity: namesOpacity }}
            className="flex flex-col items-center"
          >
            <p className="font-royal text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-gold-dark font-semibold mb-0.5">
              Royal Wedding Invitation
            </p>
            <h3 className="font-script text-3xl sm:text-4xl text-maroon-dark leading-none">
              {weddingConfig.brideName} <span className="text-gold-deep">&amp;</span>{' '}
              {weddingConfig.groomName}
            </h3>
            <GoldDivider variant="simple" className="w-36 sm:w-44 my-1.5" />
          </motion.div>

          {/* LUXURY FRAMED DATE REVEAL CARD */}
          <motion.div
            data-testid="scroll-date-box"
            style={{ opacity: dateOpacity }}
            className="relative w-full max-w-[340px] rounded-2xl bg-gradient-to-b from-maroon-dark via-maroon to-maroon-deep border-2 border-gold-light/90 px-3.5 sm:px-4 py-3.5 shadow-royal-lg text-ivory overflow-hidden"
          >
            {/* Inner Gold Frame */}
            <div className="absolute inset-1.5 rounded-xl border border-gold/45 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 font-royal text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-gold-light">
                <Sparkles className="w-3 h-3 text-gold-light" />
                {weddingConfig.scratchSecret.heading}
                <Sparkles className="w-3 h-3 text-gold-light" />
              </span>

              <div className="mt-1.5 flex items-center justify-center gap-1.5 text-ivory">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-light shrink-0" />
                <p className="font-display text-xs xs:text-sm sm:text-base font-bold tracking-wide text-gold-light whitespace-nowrap">
                  {weddingConfig.scratchSecret.dateReveal}
                </p>
              </div>

              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-ivory/10 px-3 py-0.5">
                <Clock className="w-3 h-3 text-gold-light" />
                <p className="font-royal text-[10px] sm:text-[11px] font-semibold text-ivory">
                  {weddingConfig.scratchSecret.timeReveal}
                </p>
              </div>

              <div className="mt-1.5 flex items-center justify-center gap-1 text-ivory/90">
                <MapPin className="w-3.5 h-3.5 text-gold-light shrink-0" />
                <p className="font-serif text-xs sm:text-sm">
                  {weddingConfig.scratchSecret.venueReveal}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Blessing Line */}
          <motion.p
            style={{ opacity: dateOpacity }}
            className="font-serif italic text-[11px] sm:text-xs text-maroon/90"
          >
            ✦ {weddingConfig.scratchSecret.message} ✦
          </motion.p>
        </div>
      </motion.div>

      {/* BOTTOM WEIGHTED GOLDEN ROD (glides down cleanly without spinning) */}
      <div className="relative w-full flex items-center justify-center -mt-1 z-20">
        <WoodenGoldFinial side="left" />
        <div
          className="flex-1 h-5 sm:h-6 rounded-full border border-amber-900/50 shadow-lg"
          style={{
            background:
              'linear-gradient(180deg, #7A5416 0%, #C89F48 20%, #F8E5A8 45%, #D5AD53 72%, #5B3C0C 100%)',
          }}
        />
        <WoodenGoldFinial side="right" />
      </div>
    </div>
  );
};
