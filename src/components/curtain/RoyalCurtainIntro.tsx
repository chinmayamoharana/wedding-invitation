import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { CurtainPanel } from './CurtainPanel';
import { WelcomeSection } from '../sections/WelcomeSection';
import { weddingConfig } from '../../config/weddingConfig';

export const RoyalCurtainIntro: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Master scroll progress for the 280vh pinned curtain track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // =========================================================================
  // ULTRA-SMOOTH SCROLL PHYSICS
  // Tuned spring smoothing with low mass (0.18) & high stiffness (140)
  // Eliminates wheel-click jitter and steps while tracking input with zero lag
  // =========================================================================
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.18,
    restDelta: 0.0001,
  });

  // =========================================================================
  // 1. REFINED CINEMATIC SCROLL TIMELINE (0% to 100%)
  //
  // 0%–15%:   STILLNESS (Curtains 100% closed, zero gap, zero movement)
  // 15%–35%:  GENTLE INITIAL PULL (Movement starts slowly & gradually from center)
  // 35%–65%:  MAIN OPENING (Curtains glide smoothly outward with natural easing)
  // 65%–85%:  FINAL OPENING & SETTLING (Reaches fully open without abrupt stop)
  // 85%–100%: FULLY OPEN (Both curtains stay completely outside viewport)
  // =========================================================================
  const leftCurtainX = useTransform(
    smoothProgress,
    [0, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 1.0],
    ['0%', '0%', '-10%', '-30%', '-54%', '-74%', '-90%', '-99%', '-105%', '-105%']
  );

  const rightCurtainX = useTransform(
    smoothProgress,
    [0, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 1.0],
    ['0%', '0%', '10%', '30%', '54%', '74%', '90%', '99%', '105%', '105%']
  );

  // =========================================================================
  // 2. REALISTIC HEAVY VELVET FABRIC BEHAVIOR
  // Subtle horizontal gathering compression against the stage outer walls
  // =========================================================================
  const leftCurtainScaleX = useTransform(
    smoothProgress,
    [0, 0.15, 0.35, 0.65, 0.85, 1.0],
    [1.0, 1.0, 0.98, 0.95, 0.93, 0.93]
  );

  const rightCurtainScaleX = useTransform(
    smoothProgress,
    [0, 0.15, 0.35, 0.65, 0.85, 1.0],
    [1.0, 1.0, 0.98, 0.95, 0.93, 0.93]
  );

  // Small coordinated rotational inertia as heavy bottom hem trails the pull
  const leftCurtainRotateZ = useTransform(
    smoothProgress,
    [0, 0.15, 0.35, 0.65, 0.85, 1.0],
    [0, 0, 0.8, 0.5, 0, 0]
  );

  const rightCurtainRotateZ = useTransform(
    smoothProgress,
    [0, 0.15, 0.35, 0.65, 0.85, 1.0],
    [0, 0, -0.8, -0.5, 0, 0]
  );

  // Subtle 3D perspective depth during fabric gathering
  const leftCurtainRotateY = useTransform(
    smoothProgress,
    [0, 0.15, 0.35, 0.65, 0.85, 1.0],
    [0, 0, -2.2, -1.2, 0, 0]
  );

  const rightCurtainRotateY = useTransform(
    smoothProgress,
    [0, 0.15, 0.35, 0.65, 0.85, 1.0],
    [0, 0, 2.2, 1.2, 0, 0]
  );

  // Top valance / pelmet arch lifts smoothly at 65%–85% to clear the welcome screen
  const pelmetY = useTransform(
    smoothProgress,
    [0, 0.65, 0.85, 1.0],
    [0, 0, -140, -140]
  );

  // =========================================================================
  // 3. OVERLAYS & MEDALLION DISSOLVE
  // Center royal seal / medallion dissolving gracefully as initial pull begins
  // =========================================================================
  const sealOpacity = useTransform(smoothProgress, [0, 0.14, 0.28, 1.0], [1, 1, 0, 0]);
  const sealScale = useTransform(smoothProgress, [0, 0.14, 0.28, 1.0], [1, 1, 0.6, 0.6]);

  // Invocation header and scroll prompt fading cleanly during initial pull
  const overlayOpacity = useTransform(smoothProgress, [0, 0.10, 0.24, 1.0], [1, 1, 0, 0]);
  const overlayY = useTransform(smoothProgress, [0, 0.10, 0.24, 1.0], [0, 0, -25, -25]);

  // =========================================================================
  // 4. WELCOME CONTENT BEHIND THE CURTAINS (Always mounted, 100% visible)
  // Progressive opacity from 15% to 58%, remaining solidly at 1.0
  // =========================================================================
  const welcomeOpacity = useTransform(
    smoothProgress,
    [0, 0.15, 0.58, 1.0],
    [0, 0, 1.0, 1.0]
  );
  const welcomeScale = useTransform(
    smoothProgress,
    [0, 0.15, 0.68, 1.0],
    [0.96, 0.96, 1.0, 1.0]
  );

  // Pointer events on the curtain overlay: passes through to welcome section once opened
  const curtainPointerEvents = useTransform(smoothProgress, (v) =>
    v >= 0.75 ? 'none' : 'auto'
  );

  // Skip intro smoothly scrolls to the end of the curtain track (1.8 * innerHeight)
  const handleSkipIntro = () => {
    window.scrollTo({
      top: window.innerHeight * 1.8,
      behavior: 'smooth',
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[280vh] bg-ivory"
      id="curtain-experience"
    >
      {/* =====================================================================
          PINNED FULL-SCREEN STICKY STAGE (top: 0, height: 100vh, width: 100%)
          Stays firmly fixed in the viewport throughout the 280vh scroll track!
      ====================================================================== */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* -----------------------------------------------------------------
            LAYER 1: THE WELCOME PAGE (Mounted from the beginning behind curtains)
            Transitions smoothly to full clarity and remains 100% visible!
        ------------------------------------------------------------------ */}
        <div className="absolute inset-0 z-0 h-full w-full overflow-hidden flex items-center justify-center pointer-events-auto">
          <motion.div
            style={{
              opacity: welcomeOpacity,
              scale: welcomeScale,
            }}
            className="w-full h-full"
          >
            <WelcomeSection />
          </motion.div>
        </div>

        {/* -----------------------------------------------------------------
            LAYER 2 & 3: LEFT AND RIGHT ROYAL CURTAINS (z-20)
        ------------------------------------------------------------------ */}
        <motion.div
          style={{
            pointerEvents: curtainPointerEvents as unknown as React.CSSProperties['pointerEvents'],
            perspective: 1200,
          }}
          className="absolute inset-0 z-20 h-full w-full overflow-hidden"
        >
          {/* Left Curtain (0% -> -105%) */}
          <CurtainPanel
            side="left"
            progressX={leftCurtainX}
            scaleX={leftCurtainScaleX}
            rotateZ={leftCurtainRotateZ}
            rotateY={leftCurtainRotateY}
          />

          {/* Right Curtain (0% -> +105%) */}
          <CurtainPanel
            side="right"
            progressX={rightCurtainX}
            scaleX={rightCurtainScaleX}
            rotateZ={rightCurtainRotateZ}
            rotateY={rightCurtainRotateY}
          />

          {/* ---------------------------------------------------------------
              LAYER 4: TOP ROYAL PELMET / VALANCE SWAG ARCH (z-25)
              Lifts upward in Stage D (68%–85%) to completely clear the view
          ---------------------------------------------------------------- */}
          <motion.div
            style={{ y: pelmetY }}
            className="absolute top-0 left-0 right-0 h-12 xs:h-16 sm:h-24 md:h-28 z-25 pointer-events-none overflow-hidden"
          >
            <svg
              viewBox="0 0 1200 120"
              className="w-full h-full filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.7)]"
              preserveAspectRatio="none"
            >
              <defs>
                {/* Luxurious Deep Burgundy Velvet Pelmet Gradient */}
                <linearGradient id="pelmetVelvetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2B0B14" />
                  <stop offset="25%" stopColor="#3D101D" />
                  <stop offset="60%" stopColor="#64182D" />
                  <stop offset="85%" stopColor="#782039" />
                  <stop offset="100%" stopColor="#963D50" />
                </linearGradient>

                {/* Shading overlay simulating velvet swag drape curves */}
                <linearGradient id="pelmetSwagShade" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2B0B14" stopOpacity="0.8" />
                  <stop offset="10%" stopColor="#963D50" stopOpacity="0.25" />
                  <stop offset="20%" stopColor="#2B0B14" stopOpacity="0.8" />
                  <stop offset="30%" stopColor="#963D50" stopOpacity="0.25" />
                  <stop offset="40%" stopColor="#2B0B14" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#963D50" stopOpacity="0.25" />
                  <stop offset="60%" stopColor="#2B0B14" stopOpacity="0.8" />
                  <stop offset="70%" stopColor="#963D50" stopOpacity="0.25" />
                  <stop offset="80%" stopColor="#2B0B14" stopOpacity="0.8" />
                  <stop offset="90%" stopColor="#963D50" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#2B0B14" stopOpacity="0.8" />
                </linearGradient>

                {/* Imperial Antique Gold Embroidered Pelmet Border */}
                <linearGradient id="goldPelmetBraid" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8C6424" />
                  <stop offset="15%" stopColor="#B58A45" />
                  <stop offset="30%" stopColor="#FFF2C2" />
                  <stop offset="50%" stopColor="#E2C58D" />
                  <stop offset="70%" stopColor="#FFF2C2" />
                  <stop offset="85%" stopColor="#B58A45" />
                  <stop offset="100%" stopColor="#8C6424" />
                </linearGradient>
              </defs>

              {/* 5-Arch Scalloped Pelmet Velvet Swags */}
              <path
                d="M 0 0 L 1200 0 L 1200 42 
                   Q 1080 118 960 52 
                   Q 840 118 720 52 
                   Q 600 118 480 52 
                   Q 360 118 240 52 
                   Q 120 118 0 42 Z"
                fill="url(#pelmetVelvetGrad)"
                stroke="url(#goldPelmetBraid)"
                strokeWidth="4"
              />

              {/* Swag Drape 3D Depth Shading */}
              <path
                d="M 0 0 L 1200 0 L 1200 42 
                   Q 1080 118 960 52 
                   Q 840 118 720 52 
                   Q 600 118 480 52 
                   Q 360 118 240 52 
                   Q 120 118 0 42 Z"
                fill="url(#pelmetSwagShade)"
              />

              {/* Inner Zari Gota Patti Dashed Stitching Line */}
              <path
                d="M 0 0 L 1200 0 L 1200 32 
                   Q 1080 104 960 42 
                   Q 840 104 720 42 
                   Q 600 104 480 42 
                   Q 360 104 240 42 
                   Q 120 104 0 32 Z"
                fill="none"
                stroke="#FFF2C2"
                strokeWidth="1.6"
                strokeDasharray="6 4"
                opacity="0.85"
              />
            </svg>

            {/* Hanging Golden Tassel Bells Along Pelmet Arch Dips */}
            <div className="absolute bottom-1 left-0 right-0 flex justify-around px-8">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center -mt-2 filter drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)]">
                  {/* Braided Gold Head Bead */}
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFF9EF] via-[#E2C58D] to-[#8C6424] shadow-xs" />
                  {/* Velvet Collar & Silk Fringe Bell */}
                  <div className="w-1.5 h-3.5 bg-gradient-to-b from-[#B58A45] via-[#E2C58D] to-[#64182D] rounded-b-xs shadow-xs" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* ---------------------------------------------------------------
              LAYER 5: CENTER MEDALLION & SEAM EMBLEM (z-30)
          ---------------------------------------------------------------- */}
          <motion.div
            style={{
              opacity: sealOpacity,
              scale: sealScale,
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center pointer-events-none"
          >
            <div
              className="relative w-16 h-16 xs:w-20 xs:h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#FFFDF9] via-[#E2C58D] to-[#8C6424] p-[2px] sm:p-[3px]"
              style={{
                boxShadow:
                  '0 15px 35px -5px rgba(0, 0, 0, 0.8), 0 0 35px rgba(226, 197, 141, 0.45)',
              }}
            >
              {/* Inner Velvet Inlay with Beaded Gold Rim */}
              <div className="w-full h-full rounded-full border-2 border-dashed border-[#FFF3C4]/60 flex items-center justify-center bg-gradient-to-br from-[#782039] via-[#64182D] to-[#3D101D] p-1.5 sm:p-2 shadow-inner">
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="font-display font-bold text-xs xs:text-sm sm:text-xl text-[#FFF3C4] tracking-wider leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {weddingConfig.brideName[0]}&amp;{weddingConfig.groomName[0]}
                  </span>
                  <span className="font-royal text-[7px] xs:text-[8px] sm:text-[10px] uppercase tracking-widest text-[#E2C58D] font-bold mt-0.5 sm:mt-1 drop-shadow-xs">
                    शुभ विवाह
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ---------------------------------------------------------------
              STAGE A: TOP WEDDING INVOCATION (Over the closed curtains)
          ---------------------------------------------------------------- */}
          <motion.div
            style={{
              opacity: overlayOpacity,
              y: overlayY,
            }}
            className="absolute top-12 xs:top-16 sm:top-20 inset-x-2 xs:inset-x-4 flex flex-col items-center text-center z-30 pointer-events-none"
          >
            <div className="inline-flex items-center space-x-1.5 sm:space-x-2 text-[#E2C58D] font-royal tracking-[0.22em] sm:tracking-[0.28em] text-[10px] xs:text-xs sm:text-sm uppercase font-bold drop-shadow-md">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E2C58D] animate-pulse" />
              <span>|| श्री गणेशाय नमः ||</span>
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E2C58D] animate-pulse" />
            </div>

            <div className="w-16 sm:w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#E2C58D] to-transparent my-1.5 sm:my-2" />

            <h1 className="font-display text-lg xs:text-xl sm:text-3xl md:text-4xl text-[#FFF9EF] font-bold tracking-wider drop-shadow-md px-2">
              {weddingConfig.brideName} &amp; {weddingConfig.groomName}
            </h1>
          </motion.div>

          {/* ---------------------------------------------------------------
              STAGE A: BOTTOM SCROLL INSTRUCTION
          ---------------------------------------------------------------- */}
          <motion.div
            style={{
              opacity: overlayOpacity,
              y: overlayY,
            }}
            className="absolute bottom-6 xs:bottom-8 sm:bottom-14 inset-x-2 xs:inset-x-4 flex flex-col items-center text-center z-30 pointer-events-none"
          >
            <span className="font-serif italic text-sm xs:text-base sm:text-xl text-[#FFF9EF] font-medium drop-shadow-md">
              A Royal Celebration Awaits...
            </span>

            <span className="font-royal text-[10px] xs:text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#E2C58D] font-bold mt-1 sm:mt-1.5 drop-shadow-sm">
              Scroll to Unveil Our Celebration
            </span>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-1.5 sm:mt-2.5 p-1 rounded-full text-[#E2C58D] drop-shadow"
            >
              <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            </motion.div>
          </motion.div>

          {/* ---------------------------------------------------------------
              LAYER 6: TOP-RIGHT "SKIP INTRO" CONTROL
          ---------------------------------------------------------------- */}
          <div className="absolute top-3.5 right-3.5 xs:top-5 xs:right-5 sm:top-6 sm:right-6 z-40 pointer-events-auto">
            <button
              onClick={handleSkipIntro}
              className="inline-flex items-center space-x-1.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-[#3D101D]/85 hover:bg-[#64182D] backdrop-blur-md border border-[#E2C58D]/50 text-[#FFF9EF] font-royal text-[10px] sm:text-[11px] uppercase tracking-wider sm:tracking-widest font-semibold shadow-lg active:scale-95 transition-all"
              aria-label="Skip curtain intro to wedding details"
            >
              <span>Skip Intro</span>
              <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E2C58D]" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
