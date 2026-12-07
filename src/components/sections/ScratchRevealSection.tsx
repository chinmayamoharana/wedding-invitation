import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import { RolledScrollReveal } from '../scratch/RolledScrollReveal';
import { GoldDivider } from '../decorative/GoldDivider';
import { MandalaOrnament } from '../decorative/MandalaOrnament';

export const ScratchRevealSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgress = useMotionValue(0);
  const [isUnrolled, setIsUnrolled] = useState(false);

  useMotionValueEvent(scrollProgress, 'change', (latest) => {
    setIsUnrolled(latest > 0.72);
  });

  useEffect(() => {
    let rafId: number | null = null;
    const updateProgress = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollableDistance = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollableDistance;
      const clamped = Math.min(1, Math.max(0, raw));
      scrollProgress.set(clamped);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollProgress]);

  return (
    <section
      id="scratch"
      ref={sectionRef}
      className="relative h-[165vh] bg-gradient-to-b from-ivory-200 via-ivory to-ivory-100"
    >
      {/* Sticky Stage pinned to viewport height so scroll fits cleanly */}
      <div className="sticky top-0 h-screen w-full py-6 sm:py-10 px-3 xs:px-4 sm:px-6 flex flex-col items-center justify-center overflow-hidden">
        {/* Background Decorative Mandala (stationary, no spinning) */}
        <div className="absolute -top-20 -right-20 pointer-events-none opacity-10">
          <MandalaOrnament size={400} />
        </div>
        <div className="absolute -bottom-20 -left-20 pointer-events-none opacity-10">
          <MandalaOrnament size={400} />
        </div>

        <div className="max-w-2xl w-full mx-auto relative z-10 text-center">
          {/* Section Tag */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-1.5 xs:space-x-2 text-gold-deep font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs uppercase font-semibold mb-1.5"
          >
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold shrink-0" />
            <span>Royal Scroll Reveal</span>
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold shrink-0" />
          </motion.div>

          {/* Section Title */}
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display text-2xl xs:text-3xl sm:text-4xl text-maroon-dark font-bold tracking-wide px-2"
          >
            Unveil Our Special Day
          </motion.h2>

          <GoldDivider variant="lotus" className="my-1.5" />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="font-serif italic text-xs xs:text-sm sm:text-base text-royalText-muted max-w-lg mx-auto mb-4 sm:mb-5 px-2"
          >
            Scroll gently to unroll the royal golden scroll and unveil our auspicious wedding date &amp; sacred muhurat.
          </motion.p>

          {/* The Rolled Scroll Reveal Component */}
          <div className="w-full flex justify-center">
            <RolledScrollReveal scrollYProgress={scrollProgress} />
          </div>

          {!isUnrolled && (
            <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-royal uppercase tracking-[0.2em] text-gold-deep/80">
              <span>Scroll to Unroll</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
