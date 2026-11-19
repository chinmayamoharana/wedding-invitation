import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { useCountdown } from '../../hooks/useCountdown';
import { GoldDivider } from '../decorative/GoldDivider';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';

interface TimeUnitProps {
  value: number;
  label: string;
}

const TimeUnit: React.FC<TimeUnitProps> = ({ value, label }) => {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center flex-shrink-0">
      <div className="relative w-14 xs:w-16 sm:w-24 md:w-28 h-16 xs:h-20 sm:h-28 md:h-32 bg-card-paper rounded-xl sm:rounded-2xl border-2 border-gold-antique shadow-royal flex items-center justify-center overflow-hidden">
        {/* Subtle inner gold sheen */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-gold-light/20 to-transparent pointer-events-none" />

        {/* Value numeral */}
        <span className="font-display text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-bold text-maroon-dark tracking-wider">
          {formatted}
        </span>

        {/* Divider line across flip-style card */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gold-antique/30" />
      </div>

      <span className="font-royal text-[9px] xs:text-[10px] sm:text-xs md:text-sm uppercase tracking-widest text-gold-deep font-bold mt-1.5 sm:mt-3">
        {label}
      </span>
    </div>
  );
};

export const CountdownSection: React.FC = () => {
  const { days, hours, minutes, seconds, isPast, isValid } = useCountdown(
    weddingConfig.weddingDateISO
  );

  return (
    <section
      id="countdown"
      className="relative py-14 sm:py-20 px-3 sm:px-6 bg-gradient-to-b from-ivory-200 via-ivory to-ivory-100 overflow-hidden text-center"
    >
      <div className="max-w-3xl w-full mx-auto relative z-10">
        {/* Header Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-1.5 xs:space-x-2 text-gold-deep font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs uppercase font-semibold mb-2"
        >
          <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
          <span>Shubh Muhurat Countdown</span>
          <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-maroon-dark font-bold tracking-wide"
        >
          Counting Down To Forever
        </motion.h2>

        <GoldDivider variant="kalash" className="my-2" />

        <p className="font-serif italic text-sm sm:text-lg text-royalText-muted max-w-lg mx-auto mb-8 sm:mb-10 px-2">
          Every ticking moment brings us closer to the sacred vows of our seven lifetimes together.
        </p>

        {/* Countdown Grid or Celebration Message */}
        {isValid && !isPast ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-1 xs:gap-2 sm:gap-4 md:gap-6 px-1"
          >
            <TimeUnit value={days} label="Days" />
            <span className="font-display text-base xs:text-xl sm:text-4xl text-gold-antique -mt-4 sm:-mt-6 select-none">:</span>
            <TimeUnit value={hours} label="Hours" />
            <span className="font-display text-base xs:text-xl sm:text-4xl text-gold-antique -mt-4 sm:-mt-6 select-none">:</span>
            <TimeUnit value={minutes} label="Minutes" />
            <span className="font-display text-base xs:text-xl sm:text-4xl text-gold-antique -mt-4 sm:-mt-6 select-none">:</span>
            <TimeUnit value={seconds} label="Seconds" />
          </motion.div>
        ) : isPast ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-card-paper p-5 xs:p-8 rounded-2xl sm:rounded-3xl border-2 border-gold shadow-royal-lg max-w-lg mx-auto"
          >
            <CardCornerOrnaments />
            <div className="flex justify-center mb-3 text-maroon">
              <Heart className="w-8 h-8 sm:w-10 sm:h-10 fill-maroon" />
            </div>
            <h3 className="font-display text-xl xs:text-2xl sm:text-3xl text-maroon-dark font-bold mb-2">
              The Celebration Has Begun!
            </h3>
            <p className="font-serif italic text-base sm:text-lg text-royalText">
              Thank you for showering your divine blessings and love upon {weddingConfig.brideName} &amp; {weddingConfig.groomName}!
            </p>
          </motion.div>
        ) : (
          <div className="bg-card-paper p-4 xs:p-6 rounded-2xl border border-gold text-royalText">
            <p className="font-serif text-sm sm:text-base">Muhurat time will be announced shortly.</p>
          </div>
        )}

        {/* Date & Time reminder label */}
        <div className="mt-8 text-xs sm:text-sm font-sans text-royalText-muted">
          <span>{weddingConfig.weddingDateDisplay}</span> •{' '}
          <span className="font-semibold text-maroon-DEFAULT">
            {weddingConfig.weddingTimeDisplay}
          </span>
        </div>
      </div>
    </section>
  );
};
