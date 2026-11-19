import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquareHeart, Quote, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { BlessingMessage } from '../../types/wedding';
import { getStoredBlessings } from '../../utils/storage';
import { formatBlessingDate } from '../../utils/dateHelpers';
import { GoldDivider } from '../decorative/GoldDivider';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';

export const BlessingsWall: React.FC = () => {
  const [blessings, setBlessings] = useState<BlessingMessage[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const loadBlessings = () => {
    const list = getStoredBlessings();
    // Only show public blessings on the wall
    const publicOnly = list.filter((b) => b.isPublic);
    setBlessings(publicOnly);
  };

  useEffect(() => {
    loadBlessings();

    const handleNewBlessing = () => {
      loadBlessings();
      setActiveIdx(0);
      if (scrollRef.current) {
        scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('blessing-added', handleNewBlessing);
    window.addEventListener('storage', handleNewBlessing);

    return () => {
      window.removeEventListener('blessing-added', handleNewBlessing);
      window.removeEventListener('storage', handleNewBlessing);
    };
  }, []);

  const scrollToBlessing = (index: number) => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const cards = container.children;
      if (cards[index]) {
        (cards[index] as HTMLElement).scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
        setActiveIdx(index);
      }
    }
  };

  const nextBlessing = () => {
    if (activeIdx < blessings.length - 1) {
      scrollToBlessing(activeIdx + 1);
    }
  };

  const prevBlessing = () => {
    if (activeIdx > 0) {
      scrollToBlessing(activeIdx - 1);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const firstChild = container.firstElementChild as HTMLElement;
    const cardWidth = firstChild ? firstChild.offsetWidth + 16 : 300;
    const newIdx = Math.round(scrollLeft / cardWidth);
    if (newIdx >= 0 && newIdx < blessings.length && newIdx !== activeIdx) {
      setActiveIdx(newIdx);
    }
  };

  return (
    <section
      id="wishes-wall"
      className="relative py-14 xs:py-16 sm:py-20 px-3 xs:px-4 sm:px-6 bg-gradient-to-b from-ivory via-ivory-100 to-ivory-200 overflow-hidden"
    >
      <div className="max-w-5xl w-full mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 xs:mb-10 sm:mb-12">
          <div className="inline-flex items-center space-x-1.5 xs:space-x-2 text-gold-deep font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs uppercase font-semibold mb-2">
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
            <span>Words of Love &amp; Grace</span>
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
          </div>

          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-maroon-dark font-bold tracking-wide">
            Guest Blessings Wall
          </h2>

          <GoldDivider variant="kalash" className="my-2" />

          <p className="font-serif italic text-sm sm:text-lg text-royalText-muted max-w-xl mx-auto px-2">
            Warm wishes, heartfelt prayers, and joyful messages bestowed upon the couple by cherished family and friends.
          </p>
        </div>

        {/* Blessings Display */}
        {blessings.length === 0 ? (
          <div className="text-center py-10 xs:py-12 px-4 xs:px-6 max-w-md mx-auto bg-card-paper rounded-2xl border border-gold-antique/50 shadow-sm">
            <MessageSquareHeart className="w-10 h-10 xs:w-12 xs:h-12 text-gold-deep mx-auto mb-3 opacity-80" />
            <h4 className="font-display text-base xs:text-lg text-maroon font-bold mb-1">
              Be the First to Bless the Couple
            </h4>
            <p className="font-serif text-xs xs:text-sm text-royalText-muted mb-4">
              Share your sacred prayers and warm wishes in the form above to illuminate this wall.
            </p>
            <a
              href="#blessings"
              className="inline-block px-5 py-2 rounded-full bg-gold text-maroon font-royal text-xs uppercase tracking-wider font-semibold active:scale-95 transition-transform"
            >
              Leave a Blessing
            </a>
          </div>
        ) : (
          <>
            {/* ========================================================================= */}
            {/* MOBILE & TABLET: Swipe Cards from Right to Left (< lg)                   */}
            {/* ========================================================================= */}
            <div className="block lg:hidden">
              {/* Swipe instruction & Navigation Header */}
              <div className="flex items-center justify-between mb-3 px-2">
                <button
                  onClick={prevBlessing}
                  disabled={activeIdx === 0}
                  className="p-1.5 rounded-full border border-gold-antique/50 bg-card-paper text-maroon hover:bg-gold-light/30 transition-all disabled:opacity-30 disabled:pointer-events-none active:scale-95 shadow-xs"
                  aria-label="Previous blessing card"
                >
                  <ChevronLeft className="w-4 h-4 xs:w-5 xs:h-5" />
                </button>

                <div className="flex items-center space-x-1.5 text-royalText-muted">
                  <span className="font-royal text-[10px] xs:text-xs font-semibold text-gold-deep uppercase tracking-wider">
                    Blessing {activeIdx + 1} of {blessings.length}
                  </span>
                  <span className="text-gold-deep text-xs font-bold animate-pulse">→</span>
                  <span className="font-serif text-[11px] text-royalText-muted hidden xs:inline italic">
                    Swipe right to left
                  </span>
                </div>

                <button
                  onClick={nextBlessing}
                  disabled={activeIdx === blessings.length - 1}
                  className="p-1.5 rounded-full border border-gold-antique/50 bg-card-paper text-maroon hover:bg-gold-light/30 transition-all disabled:opacity-30 disabled:pointer-events-none active:scale-95 shadow-xs"
                  aria-label="Next blessing card"
                >
                  <ChevronRight className="w-4 h-4 xs:w-5 xs:h-5" />
                </button>
              </div>

              {/* Swipeable Track Container with Touch Momentum & Scroll Snap */}
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 xs:gap-4 px-1 py-2 scroll-smooth touch-pan-x"
              >
                {blessings.map((item, idx) => (
                  <div
                    key={item.id}
                    className="w-[88vw] xs:w-[84vw] sm:w-[440px] shrink-0 snap-center flex flex-col justify-between bg-card-paper rounded-2xl p-5 xs:p-6 shadow-royal border border-gold-antique/50 hover:border-gold hover:shadow-royal-lg transition-all duration-300 min-h-[250px] relative"
                  >
                    {/* 4 Perfectly Aligned Ornate Filigree Corners */}
                    <CardCornerOrnaments size={26} className="opacity-45" />

                    <div>
                      {/* Top Bar with Quote icon & Blessing badge */}
                      <div className="flex items-center justify-between mb-3">
                        <Quote className="w-5 h-5 xs:w-6 xs:h-6 text-gold rotate-180 opacity-80" />
                        <span className="font-royal text-[9px] xs:text-[10px] uppercase tracking-wider text-gold-deep/80 px-2 py-0.5 rounded-full bg-ivory-200/80 border border-gold/30">
                          Blessing #{idx + 1}
                        </span>
                      </div>

                      {/* Message Content */}
                      <p className="font-serif italic text-sm xs:text-base text-royalText leading-relaxed mb-4 break-words">
                        "{item.message}"
                      </p>
                    </div>

                    {/* Footer with Guest info & Date */}
                    <div className="pt-3 border-t border-gold/20 flex flex-col justify-end">
                      <div className="flex items-center space-x-1.5 mb-1">
                        <Heart className="w-3.5 h-3.5 text-maroon fill-maroon shrink-0" />
                        <h4 className="font-display text-sm xs:text-base font-bold text-maroon-dark break-words">
                          {item.guestName}
                        </h4>
                      </div>
                      <div className="flex items-center justify-between text-[10px] xs:text-[11px] text-royalText-muted font-sans">
                        <span className="font-medium text-gold-deep truncate max-w-[65%]">
                          {item.relationship || 'Well-wisher'}
                        </span>
                        <span className="shrink-0">{formatBlessingDate(item.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Dots for Mobile & Tablet */}
              {blessings.length > 1 && (
                <div className="flex justify-center items-center space-x-1.5 mt-3">
                  {blessings.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={() => scrollToBlessing(dotIdx)}
                      aria-label={`Jump to blessing ${dotIdx + 1}`}
                      className={`transition-all duration-300 rounded-full ${
                        activeIdx === dotIdx
                          ? 'w-5 h-2 bg-gradient-to-r from-gold-deep to-maroon'
                          : 'w-2 h-2 bg-gold-antique/30 hover:bg-gold-antique/60'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* ========================================================================= */}
            {/* DESKTOP VIEW: Full 3-Column Luxury Grid (lg:grid)                         */}
            {/* ========================================================================= */}
            <div className="hidden lg:grid grid-cols-3 gap-6">
              <AnimatePresence>
                {blessings.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="relative flex flex-col justify-between bg-card-paper rounded-2xl p-6 shadow-royal border border-gold-antique/40 hover:border-gold hover:shadow-royal-lg transition-all duration-300"
                  >
                    {/* 4 Perfectly Aligned Ornate Filigree Corners */}
                    <CardCornerOrnaments size={26} className="opacity-45" />

                    {/* Quote Icon */}
                    <div className="mb-3">
                      <Quote className="w-6 h-6 text-gold rotate-180 opacity-70" />
                    </div>

                    {/* Message Content */}
                    <p className="font-serif italic text-base text-royalText leading-relaxed mb-6 break-words">
                      "{item.message}"
                    </p>

                    {/* Footer with Guest info & Date */}
                    <div className="pt-3 border-t border-gold/20 flex flex-col justify-end">
                      <div className="flex items-center space-x-1.5 mb-1">
                        <Heart className="w-3.5 h-3.5 text-maroon fill-maroon shrink-0" />
                        <h4 className="font-display text-sm font-bold text-maroon-dark break-words">
                          {item.guestName}
                        </h4>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-royalText-muted font-sans">
                        <span className="font-medium text-gold-deep truncate max-w-[60%]">
                          {item.relationship || 'Well-wisher'}
                        </span>
                        <span className="shrink-0">{formatBlessingDate(item.createdAt)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
