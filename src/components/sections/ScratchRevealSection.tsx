import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ScratchCard } from '../scratch/ScratchCard';
import { GoldDivider } from '../decorative/GoldDivider';
import { MandalaOrnament } from '../decorative/MandalaOrnament';

export const ScratchRevealSection: React.FC = () => {
  return (
    <section
      id="scratch"
      className="relative py-14 xs:py-16 sm:py-20 px-3 xs:px-4 sm:px-6 flex flex-col items-center bg-gradient-to-b from-ivory-200 via-ivory to-ivory-100 overflow-hidden"
    >
      {/* Background Decorative Mandala */}
      <div className="absolute -top-20 -right-20 pointer-events-none opacity-10">
        <MandalaOrnament size={400} spinning />
      </div>
      <div className="absolute -bottom-20 -left-20 pointer-events-none opacity-10">
        <MandalaOrnament size={400} />
      </div>

      <div className="max-w-2xl w-full mx-auto relative z-10 text-center">
        {/* Section Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-1.5 xs:space-x-2 text-gold-deep font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs uppercase font-semibold mb-2"
        >
          <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold shrink-0" />
          <span>Interactive Experience</span>
          <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold shrink-0" />
        </motion.div>

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-2xl xs:text-3xl sm:text-4xl text-maroon-dark font-bold tracking-wide px-2"
        >
          Unveil Our Special Day
        </motion.h2>

        <GoldDivider variant="lotus" className="my-1.5 xs:my-2" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-serif italic text-sm xs:text-base sm:text-lg text-royalText-muted max-w-lg mx-auto mb-6 xs:mb-8 px-2"
        >
          Gently scratch the shimmering golden foil below using your finger or mouse to discover our auspicious wedding date &amp; sacred muhurat.
        </motion.p>

        {/* The Scratch Card Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full flex justify-center"
        >
          <ScratchCard />
        </motion.div>
      </div>
    </section>
  );
};
