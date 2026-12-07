import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles, Shirt } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { CeremonyEvent } from '../../types/wedding';
import { GoldDivider } from '../decorative/GoldDivider';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';
import { SingleDiya } from '../decorative/DiyaPair';

// Dedicated SVG motifs for traditional Indian ceremonies
const CeremonyIcon: React.FC<{ type: CeremonyEvent['iconType']; className?: string }> = ({ type, className = "w-8 h-8 xs:w-10 xs:h-10" }) => {
  switch (type) {
    case 'haldi':
      return (
        <svg viewBox="0 0 60 60" fill="none" className={className}>
          {/* Haldi Katori (Brass Urli bowl of turmeric paste) */}
          <ellipse cx="30" cy="38" rx="22" ry="9" fill="#D4AF37" stroke="#8C6424" strokeWidth="1.5" />
          <ellipse cx="30" cy="36" rx="20" ry="7" fill="#FFC107" />
          <ellipse cx="30" cy="36" rx="14" ry="4" fill="#FFE082" />
          {/* Marigolds in bowl */}
          <circle cx="24" cy="34" r="5" fill="#FF9800" />
          <circle cx="36" cy="33" r="5" fill="#E65100" />
          <circle cx="30" cy="30" r="4.5" fill="#FFB300" />
          <circle cx="30" cy="30" r="2" fill="#781F32" />
          {/* Sunbeams */}
          <path d="M30 6 L30 14" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 14 L20 20" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
          <path d="M46 14 L40 20" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'mehendi':
      return (
        <svg viewBox="0 0 60 60" fill="none" className={className}>
          {/* Paisley / Kalka Mehndi Motif */}
          <path
            d="M30 48 C18 48 14 38 18 26 C22 16 32 10 38 14 C44 18 38 28 32 30 C26 32 26 42 30 48 Z"
            fill="#2E7D32"
            opacity="0.9"
          />
          <path
            d="M30 44 C22 44 19 36 22 28 C25 20 32 16 36 18 C40 20 36 26 32 28 C28 30 27 38 30 44 Z"
            fill="#81C784"
            opacity="0.8"
          />
          <circle cx="28" cy="32" r="2" fill="#FFF" />
          <circle cx="34" cy="22" r="1.5" fill="#FFF" />
          <circle cx="36" cy="16" r="1" fill="#FFF" />
          {/* Little floral dots */}
          <circle cx="44" cy="36" r="2.5" fill="#C5A253" />
          <circle cx="16" cy="18" r="2.5" fill="#C5A253" />
          <circle cx="46" cy="24" r="2" fill="#A77B35" />
        </svg>
      );
    case 'wedding':
      return (
        <svg viewBox="0 0 60 60" fill="none" className={className}>
          {/* Havan Kund with Sacred Vedic Fire */}
          {/* Flame */}
          <path
            d="M30 10 C24 18 20 25 24 33 C27 28 29 24 30 22 C31 24 33 28 36 33 C40 25 36 18 30 10 Z"
            fill="#FF5722"
          />
          <path
            d="M30 16 C26 22 24 26 27 32 C28.5 29 29.5 26 30 24 C30.5 26 31.5 29 33 32 C36 26 34 22 30 16 Z"
            fill="#FFC107"
          />
          {/* Sacred logs */}
          <line x1="18" y1="36" x2="42" y2="34" stroke="#5D4037" strokeWidth="4" strokeLinecap="round" />
          <line x1="20" y1="33" x2="40" y2="37" stroke="#4E342E" strokeWidth="3.5" strokeLinecap="round" />
          {/* Copper Kund (stepped altar) */}
          <polygon points="12,38 48,38 42,48 18,48" fill="#B76E79" stroke="#8C6424" strokeWidth="1.2" />
          <polygon points="16,48 44,48 40,54 20,54" fill="#8C6424" />
        </svg>
      );
    case 'reception':
      return (
        <svg viewBox="0 0 60 60" fill="none" className={className}>
          {/* Royal Palace Chandelier / Festive Flutes */}
          <path d="M30 8 L30 22" stroke="#C5A253" strokeWidth="2" />
          <ellipse cx="30" cy="24" rx="16" ry="4" fill="#C5A253" />
          <path d="M16 26 C16 36 22 42 30 46 C38 42 44 26 44 26" stroke="#C5A253" strokeWidth="1.5" fill="none" />
          {/* Crystals */}
          <circle cx="30" cy="50" r="3" fill="#F3E5AB" stroke="#8C6424" />
          <circle cx="20" cy="34" r="2" fill="#F3E5AB" />
          <circle cx="40" cy="34" r="2" fill="#F3E5AB" />
          <circle cx="25" cy="42" r="2" fill="#F3E5AB" />
          <circle cx="35" cy="42" r="2" fill="#F3E5AB" />
          <circle cx="30" cy="32" r="2.5" fill="#781F32" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 60 60" fill="none" className={className}>
          <circle cx="30" cy="30" r="20" stroke="#C5A253" strokeWidth="1.5" />
          <circle cx="30" cy="30" r="5" fill="#781F32" />
        </svg>
      );
  }
};

export const CeremonySection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  // Progressive scroll-linked timeline drawing
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });

  return (
    <section
      id="ceremony"
      className="relative py-14 xs:py-16 sm:py-20 px-3 xs:px-4 sm:px-6 bg-ivory overflow-hidden"
    >
      <div className="max-w-4xl w-full mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 xs:mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-1.5 xs:space-x-2 text-gold-deep font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs uppercase font-semibold mb-2">
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
            <span>Celebrations &amp; Festivities</span>
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
          </div>

          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-maroon-dark font-bold tracking-wide">
            Wedding Ceremonies
          </h2>

          <GoldDivider variant="lotus" className="my-2" />

          <p className="font-serif italic text-sm sm:text-lg text-royalText-muted max-w-xl mx-auto px-2">
            Each sacred rite holds centuries of love, blessings, and cultural heritage. We would be honored by your gracious presence at each event.
          </p>
        </div>

        {/* Vertical Timeline with Progressive Gold Drawing Line */}
        <div ref={timelineRef} className="relative">
          {/* Base Inactive Track Line */}
          <div className="absolute left-4 xs:left-6 md:left-1/2 top-4 bottom-8 -translate-x-1/2 w-0.5 bg-gold-antique/25" />

          {/* Active Animated Progress Line drawn as user scrolls */}
          <motion.div
            style={{
              scaleY: scrollYProgress,
              transformOrigin: 'top',
            }}
            className="absolute left-4 xs:left-6 md:left-1/2 top-4 bottom-8 -translate-x-1/2 w-1 bg-gradient-to-b from-gold-light via-gold to-maroon rounded-full shadow-gold-glow"
          />

          {/* Ceremony Events List */}
          <div className="space-y-8 xs:space-y-10 sm:space-y-12">
            {weddingConfig.ceremonies.map((event, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={event.id}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Timeline Milestone Node with Illumination Glow */}
                  <motion.div
                    whileInView={{ scale: [0.8, 1.15, 1] }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6 }}
                    className="absolute left-4 xs:left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center"
                  >
                    <div className="w-8 h-8 xs:w-10 xs:h-10 rounded-full bg-ivory-100 border-2 border-gold flex items-center justify-center shadow-royal hover:shadow-gold-glow transition-shadow">
                      <div className="w-3 h-3 xs:w-4 xs:h-4 rounded-full bg-gradient-to-br from-gold to-maroon animate-pulse" />
                    </div>
                  </motion.div>

                  {/* Spacer for Alternate Desktop Columns */}
                  <div className="hidden md:block w-1/2" />

                  {/* Ceremony Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.7, delay: index * 0.15 }}
                    className={`w-full md:w-1/2 pl-10 xs:pl-14 md:pl-0 ${
                      isEven ? 'md:pr-10' : 'md:pl-10'
                    }`}
                  >
                    <div className="relative bg-card-paper rounded-2xl p-4 xs:p-5 sm:p-7 shadow-royal border border-gold-antique/50 hover:shadow-royal-lg hover:border-gold transition-all duration-300 group">
                      <CardCornerOrnaments />

                      {/* Header with Ceremony Icon and Illuminated Mini Diya */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2.5 xs:space-x-3">
                          <div className="p-1.5 xs:p-2 rounded-xl bg-ivory-200 border border-gold/40 shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                            <CeremonyIcon type={event.iconType} />
                          </div>
                          <div>
                            <span className="font-sans text-[10px] xs:text-[11px] uppercase tracking-wider text-gold-deep font-bold">
                              Ceremony {index + 1}
                            </span>
                            <h3 className="font-display text-lg xs:text-xl sm:text-2xl font-bold text-maroon-dark">
                              {event.name}
                            </h3>
                          </div>
                        </div>

                        {/* Illuminating Traditional Diya accent */}
                        <div className="hidden sm:block scale-75 opacity-90">
                          <SingleDiya size={42} />
                        </div>
                      </div>

                      {/* Subtitle / Traditional Tagline */}
                      {event.subtitle && (
                        <p className="font-serif italic text-xs xs:text-sm text-gold-deep mb-2.5 xs:mb-3 font-medium">
                          {event.subtitle}
                        </p>
                      )}

                      {/* Description */}
                      <p className="font-serif text-xs xs:text-sm sm:text-base text-royalText leading-relaxed mb-3 xs:mb-4">
                        {event.description}
                      </p>

                      {/* Event Details Badges (Date, Time, Venue, Dress Code) */}
                      <div className="space-y-2 pt-3 border-t border-gold/20 text-xs sm:text-sm">
                        <div className="flex items-start space-x-2 text-royalText">
                          <Calendar className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-gold-deep shrink-0 mt-0.5" />
                          <span className="font-medium font-sans text-xs xs:text-sm break-words">
                            {event.date} ({event.day})
                          </span>
                        </div>

                        <div className="flex items-start space-x-2 text-royalText">
                          <Clock className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-gold-deep shrink-0 mt-0.5" />
                          <span className="font-sans font-medium text-maroon-DEFAULT text-xs xs:text-sm">
                            {event.time}
                          </span>
                        </div>

                        <div className="flex items-start space-x-2 text-royalText-muted">
                          <MapPin className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-maroon-light shrink-0 mt-0.5" />
                          <span className="font-serif italic text-xs xs:text-sm break-words">{event.venue}</span>
                        </div>

                        {event.dressCode && (
                          <div className="flex items-start space-x-2 text-royalText-muted pt-1">
                            <Shirt className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-gold-deep shrink-0 mt-0.5" />
                            <span className="font-sans text-[11px] xs:text-xs break-words">
                              <strong className="font-medium text-royalText">Attire:</strong>{' '}
                              {event.dressCode}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
