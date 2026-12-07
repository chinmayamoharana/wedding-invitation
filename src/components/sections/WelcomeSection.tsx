import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { GaneshMotif } from '../decorative/GaneshMotif';
import { TraditionalArch } from '../decorative/TraditionalArch';
import { HangingGarlands } from '../decorative/HangingGarlands';
import { DiyaPair } from '../decorative/DiyaPair';
import { LotusMotif } from '../decorative/LotusMotif';
import { MandalaOrnament } from '../decorative/MandalaOrnament';
import { FloatingGoldDust } from '../decorative/FloatingGoldDust';
import { GoldDivider } from '../decorative/GoldDivider';

export const WelcomeSection: React.FC = () => {
  const scrollToNext = () => {
    const el = document.getElementById('invitation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="welcome"
      className="relative min-h-screen flex flex-col items-center justify-between pt-10 xs:pt-14 sm:pt-16 pb-4 sm:pb-8 px-3 sm:px-6 overflow-hidden bg-gradient-to-b from-ivory-100 via-ivory to-ivory-200"
    >
      {/* Background Mandala & Floating Golden Dust */}
      <FloatingGoldDust />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <MandalaOrnament size={560} opacity={0.07} spinning={false} />
      </div>

      {/* Hanging Garlands along the top */}
      <HangingGarlands />

      {/* Subtle palace arches on side borders */}
      <div className="w-full max-w-4xl mx-auto my-auto relative z-10 px-1 xs:px-2">
        <TraditionalArch>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="flex flex-col items-center text-center py-4 xs:py-6 sm:py-10"
          >
            {/* 1. Auspicious Ganesh Inscription & Motif */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-2 xs:mb-4 scale-75 xs:scale-90 sm:scale-100 origin-center"
            >
              <GaneshMotif size={90} />
            </motion.div>

            {/* Auspicious Lotus Motif */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="my-0.5 xs:my-1 scale-75 xs:scale-90 sm:scale-100"
            >
              <LotusMotif size={46} colorVariant="gold" />
            </motion.div>

            {/* 2. Welcome Auspicious Inscription */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex items-center space-x-1.5 sm:space-x-2 text-gold-deep font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs sm:text-sm uppercase font-semibold my-1.5 sm:my-2 px-2"
            >
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold animate-pulse shrink-0" />
              <span>शुभ विवाह • Royal Wedding Invitation</span>
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold animate-pulse shrink-0" />
            </motion.div>

            {/* 3. Couple Names with Regal Typography & Calligraphy Accent */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 1, ease: 'easeOut' }}
              className="my-2 xs:my-3 sm:my-5"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="font-display text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-bold text-maroon-dark tracking-wide filter drop-shadow-sm px-2">
                  {weddingConfig.brideName}
                </span>

                {/* Elegant cursive ampersand & lotus flourish */}
                <div className="flex items-center justify-center my-0.5 sm:my-2">
                  <span className="h-[1px] w-8 xs:w-12 sm:w-20 bg-gradient-to-r from-transparent via-gold-antique to-gold" />
                  <span className="font-script text-2xl xs:text-3xl sm:text-5xl text-gold-antique mx-2.5 sm:mx-4 font-normal">
                    &amp;
                  </span>
                  <span className="h-[1px] w-8 xs:w-12 sm:w-20 bg-gradient-to-l from-transparent via-gold-antique to-gold" />
                </div>

                <span className="font-display text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-bold text-maroon-dark tracking-wide filter drop-shadow-sm px-2">
                  {weddingConfig.groomName}
                </span>
              </div>
            </motion.div>

            {/* Decorative Gold Divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="w-full px-4"
            >
              <GoldDivider variant="lotus" className="my-1 sm:my-2" />
            </motion.div>

            {/* 4. Invitation Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="font-serif italic text-sm xs:text-base sm:text-xl text-royalText-muted max-w-xl mx-auto px-3 sm:px-4 mt-1.5 sm:mt-2 leading-relaxed"
            >
              "{weddingConfig.welcomeSubtitle}"
            </motion.p>

            {/* Couple Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="font-sans text-[11px] xs:text-xs sm:text-sm text-gold-deep tracking-wider uppercase font-medium mt-2 sm:mt-3 px-2"
            >
              {weddingConfig.weddingDateDisplay} • {weddingConfig.venue.city}
            </motion.p>

            {/* 5. Traditional Flickering Diyas */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              className="w-full mt-3 sm:mt-6 scale-75 xs:scale-90 sm:scale-100 origin-center"
            >
              <DiyaPair />
            </motion.div>
          </motion.div>
        </TraditionalArch>
      </div>

      {/* 6. Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center cursor-pointer mt-2 sm:mt-4 group px-2"
        onClick={scrollToNext}
      >
        <span className="font-royal text-[10px] xs:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] text-gold-deep uppercase font-medium group-hover:text-maroon transition-colors text-center">
          Scroll to enter the celebration
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-0.5 sm:mt-1 p-1 rounded-full text-gold-deep group-hover:text-maroon transition-colors"
        >
          <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
