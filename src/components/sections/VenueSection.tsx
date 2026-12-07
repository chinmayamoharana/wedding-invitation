import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Navigation,
  Bed,
  Car,
  Sparkles,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Compass,
  Building2,
} from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { GoldDivider } from '../decorative/GoldDivider';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';

export const VenueSection: React.FC = () => {
  const { venue } = weddingConfig;
  const [activeCard, setActiveCard] = useState(0);
  const [activeLandmark, setActiveLandmark] = useState('mandap');
  const scrollRef = useRef<HTMLDivElement>(null);

  const PALACE_LANDMARKS = [
    { id: 'gate', label: 'Royal Gate', sublabel: 'Baraat Welcome • 5:00 PM', top: '80%', left: '30%' },
    { id: 'gardens', label: 'Sunflowers Courtyard', sublabel: 'Haldi & Mehendi', top: '57%', left: '34%' },
    { id: 'mandap', label: 'Royal Mandap', sublabel: 'Sacred Pheras • 7:15 PM', top: '40%', left: '66%' },
    { id: 'ballroom', label: 'Mewar Ballroom', sublabel: 'Royal Reception', top: '18%', left: '48%' },
  ];

  const totalCards = 3;

  const scrollToCard = (index: number) => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const cards = container.children;
      if (cards[index]) {
        (cards[index] as HTMLElement).scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
        setActiveCard(index);
      }
    }
  };

  const nextCard = () => {
    const next = Math.min(activeCard + 1, totalCards - 1);
    scrollToCard(next);
  };

  const prevCard = () => {
    const prev = Math.max(activeCard - 1, 0);
    scrollToCard(prev);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 16
      : 320;
    const newIdx = Math.round(scrollLeft / cardWidth);
    if (newIdx >= 0 && newIdx < totalCards && newIdx !== activeCard) {
      setActiveCard(newIdx);
    }
  };

  return (
    <section
      id="venue"
      className="relative py-14 xs:py-16 sm:py-20 px-3 xs:px-4 sm:px-6 bg-gradient-to-b from-ivory via-ivory-100 to-ivory-200 overflow-hidden"
    >
      <div className="max-w-5xl w-full mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 xs:mb-10 sm:mb-12">
          <div className="inline-flex items-center space-x-1.5 xs:space-x-2 text-gold-deep font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs uppercase font-semibold mb-2">
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
            <span>The Destination</span>
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
          </div>

          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-maroon-dark font-bold tracking-wide">
            Wedding Venue
          </h2>

          <GoldDivider variant="lotus" className="my-2" />

          <p className="font-serif italic text-sm sm:text-lg text-royalText-muted max-w-xl mx-auto px-2">
            {venue.tagline || 'Where royal history, serene waters, and sacred vows meet.'}
          </p>
        </div>

        {/* ILLUSTRATED ROYAL PALACE VENUE MAP */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 bg-card-paper rounded-3xl p-4 sm:p-6 border-2 border-gold-antique shadow-royal-lg relative"
        >
          <CardCornerOrnaments />

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-maroon-dark">
              <Compass className="w-5 h-5 text-gold-deep" />
              <span className="font-royal text-xs sm:text-sm uppercase tracking-[0.18em] font-bold">
                Illustrated Palace Map — {venue.name}
              </span>
            </div>

            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-maroon hover:bg-maroon-dark text-ivory font-royal text-[11px] uppercase tracking-[0.15em] shadow-sm transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-gold-light" />
              <span>Google Maps Navigation</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>

          <div className="relative rounded-2xl overflow-hidden border-2 border-gold/70 bg-ivory-200">
            <img
              src="/images/venue-map.jpg"
              alt={`Illustrated wedding venue map for ${venue.name}`}
              className="w-full h-[260px] sm:h-[400px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/25 via-transparent to-transparent pointer-events-none" />

            {PALACE_LANDMARKS.map((landmark) => {
              const isActive = activeLandmark === landmark.id;
              return (
                <button
                  key={landmark.id}
                  type="button"
                  onClick={() => setActiveLandmark(landmark.id)}
                  style={{ top: landmark.top, left: landmark.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 text-left"
                >
                  <span
                    className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border shadow-md text-[9px] sm:text-xs font-royal font-semibold transition-all ${
                      isActive
                        ? 'bg-maroon text-gold-light border-gold scale-105'
                        : 'bg-ivory/95 text-maroon-dark border-gold/80 hover:bg-ivory-200'
                    }`}
                  >
                    <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                    <span className="whitespace-nowrap">{landmark.label}</span>
                  </span>
                </button>
              );
            })}

            {/* Active Landmark Caption Pill at Bottom */}
            {(() => {
              const current = PALACE_LANDMARKS.find((l) => l.id === activeLandmark);
              if (!current) return null;
              return (
                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 px-3.5 py-1 rounded-full bg-ivory/95 backdrop-blur-sm border border-gold shadow-md text-center whitespace-nowrap">
                  <span className="font-royal text-[10px] sm:text-xs font-semibold text-maroon-dark">
                    {current.label}
                  </span>
                  <span className="mx-1.5 text-gold">•</span>
                  <span className="font-serif italic text-[11px] sm:text-xs text-royalText">
                    {current.sublabel}
                  </span>
                </div>
              );
            })()}
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* MOBILE & TABLET: Interactive Swipe Cards (Right-to-Left Swipe) (< lg)      */}
        {/* ========================================================================= */}
        <div className="block lg:hidden">
          {/* Swipe Header Controls & Category Pills */}
          <div className="flex flex-col items-center mb-4">
            {/* Quick-jump category pills */}
            <div className="flex items-center justify-center gap-1.5 xs:gap-2 mb-3 w-full px-1">
              {[
                { title: 'Palace', icon: Building2 },
                { title: 'Live Map', icon: Compass },
                { title: 'Hospitality', icon: Bed },
              ].map((tab, idx) => {
                const IconComponent = tab.icon;
                const isActive = activeCard === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => scrollToCard(idx)}
                    className={`flex items-center space-x-1 xs:space-x-1.5 px-2.5 xs:px-3 py-1.5 rounded-full text-[11px] xs:text-xs font-royal transition-all duration-200 border ${
                      isActive
                        ? 'bg-maroon text-gold-light border-gold shadow-sm font-semibold'
                        : 'bg-card-paper/80 text-royalText border-gold-antique/40 hover:bg-gold-light/20'
                    }`}
                  >
                    <IconComponent className="w-3 h-3 xs:w-3.5 xs:h-3.5 shrink-0" />
                    <span>{tab.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Swipe instruction & Arrow Navigation Controls */}
            <div className="flex items-center justify-between w-full max-w-md px-2 text-royalText-muted">
              <button
                onClick={prevCard}
                disabled={activeCard === 0}
                className="p-1.5 rounded-full border border-gold-antique/50 bg-card-paper text-maroon hover:bg-gold-light/30 transition-all disabled:opacity-30 disabled:pointer-events-none active:scale-95 shadow-xs"
                aria-label="Previous venue card"
              >
                <ChevronLeft className="w-4 h-4 xs:w-5 xs:h-5" />
              </button>

              <div className="flex items-center space-x-1.5 xs:space-x-2">
                <span className="font-royal text-[10px] xs:text-xs font-semibold text-gold-deep tracking-wider uppercase">
                  Swipe cards ({activeCard + 1} of {totalCards})
                </span>
                <span className="inline-block animate-pulse text-gold-deep text-xs font-bold">→</span>
              </div>

              <button
                onClick={nextCard}
                disabled={activeCard === totalCards - 1}
                className="p-1.5 rounded-full border border-gold-antique/50 bg-card-paper text-maroon hover:bg-gold-light/30 transition-all disabled:opacity-30 disabled:pointer-events-none active:scale-95 shadow-xs"
                aria-label="Next venue card"
              >
                <ChevronRight className="w-4 h-4 xs:w-5 xs:h-5" />
              </button>
            </div>
          </div>

          {/* Swipe Track Container with Native Scroll-Snap & Touch Gestures */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 xs:gap-4 px-1 py-2 scroll-smooth touch-pan-x"
          >
            {/* CARD 1: Palace Overview & Address */}
            <div className="w-[88vw] xs:w-[84vw] sm:w-[520px] shrink-0 snap-center flex flex-col justify-between relative bg-card-paper rounded-2xl sm:rounded-3xl p-5 xs:p-6 sm:p-8 shadow-royal border border-gold-antique min-h-[460px] xs:min-h-[480px]">
              <CardCornerOrnaments />

              <div>
                <div className="w-10 h-10 xs:w-12 xs:h-12 rounded-xl xs:rounded-2xl bg-ivory-200 border border-gold flex items-center justify-center mb-3 xs:mb-4 text-maroon shadow-xs">
                  <MapPin className="w-5 h-5 xs:w-6 xs:h-6 text-maroon-light stroke-[1.8]" />
                </div>

                <span className="font-sans text-[10px] xs:text-xs uppercase tracking-widest text-gold-deep font-bold">
                  Card 1 of 3 • Royal Destination
                </span>

                <h3 className="font-display text-xl xs:text-2xl sm:text-3xl font-bold text-maroon-dark mt-1 mb-2">
                  {venue.name}
                </h3>

                <p className="font-serif italic text-xs xs:text-sm text-gold-deep mb-3">
                  {venue.tagline}
                </p>

                <div className="space-y-1 font-serif text-sm sm:text-base text-royalText my-3 sm:my-4 p-3 rounded-xl bg-ivory-200/50 border border-gold/25">
                  <p>{venue.addressLine1}</p>
                  <p>{venue.addressLine2}</p>
                  <p className="font-semibold text-maroon-DEFAULT">
                    {venue.city}, {venue.state} — {venue.pincode}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gold/20 flex flex-col space-y-2.5">
                <a
                  href={venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-1.5 xs:space-x-2 py-2.5 sm:py-3 px-3 xs:px-4 sm:px-6 rounded-xl bg-gradient-to-r from-gold-antique via-gold to-gold-deep text-maroon-dark font-royal font-bold text-xs xs:text-sm shadow-md hover:brightness-105 active:scale-98 transition-all border border-gold-light"
                >
                  <Navigation className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3 h-3 xs:w-3.5 xs:h-3.5 opacity-70 ml-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => scrollToCard(1)}
                  className="text-center font-royal text-[11px] text-gold-deep hover:text-maroon underline tracking-wider"
                >
                  Swipe or tap here for Interactive Map →
                </button>
              </div>
            </div>

            {/* CARD 2: Interactive Location Map */}
            <div className="w-[88vw] xs:w-[84vw] sm:w-[520px] shrink-0 snap-center flex flex-col justify-between relative bg-card-paper rounded-2xl sm:rounded-3xl p-4 xs:p-5 sm:p-6 shadow-royal border border-gold-antique min-h-[460px] xs:min-h-[480px]">
              <CardCornerOrnaments />

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-sans text-[10px] xs:text-xs uppercase tracking-widest text-gold-deep font-bold">
                    Card 2 of 3 • Location Map
                  </span>
                  <div className="bg-ivory-200/90 px-2.5 py-0.5 rounded-full border border-gold/50 flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-ping" />
                    <span className="font-royal text-[9px] xs:text-[10px] text-maroon-dark font-bold">
                      Lake Pichola, Udaipur
                    </span>
                  </div>
                </div>

                <div className="relative w-full h-[270px] xs:h-[300px] sm:h-[320px] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-gold-antique bg-ivory-300 shadow-inner">
                  {venue.googleMapsEmbedUrl ? (
                    <iframe
                      title="Wedding Venue Location Map Mobile"
                      src={venue.googleMapsEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-card-paper">
                      <MapPin className="w-10 h-10 text-gold-deep mb-2" />
                      <h4 className="font-display text-base text-maroon font-bold">{venue.name}</h4>
                      <p className="font-serif text-xs text-royalText-muted mt-1">{venue.city}, {venue.state}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-gold/20 flex flex-col space-y-2">
                <a
                  href={venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold-antique via-gold to-gold-deep text-maroon-dark font-royal font-bold text-xs xs:text-sm shadow-md hover:brightness-105 active:scale-98 transition-all border border-gold-light"
                >
                  <Navigation className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
                  <span>Open Full Screen in Google Maps</span>
                </a>

                <button
                  type="button"
                  onClick={() => scrollToCard(2)}
                  className="text-center font-royal text-[11px] text-gold-deep hover:text-maroon underline tracking-wider"
                >
                  Swipe or tap for Guest Hospitality &amp; Valet →
                </button>
              </div>
            </div>

            {/* CARD 3: Royal Hospitality & Guest Amenities */}
            <div className="w-[88vw] xs:w-[84vw] sm:w-[520px] shrink-0 snap-center flex flex-col justify-between relative bg-card-paper rounded-2xl sm:rounded-3xl p-5 xs:p-6 sm:p-8 shadow-royal border border-gold-antique min-h-[460px] xs:min-h-[480px]">
              <CardCornerOrnaments />

              <div>
                <span className="font-sans text-[10px] xs:text-xs uppercase tracking-widest text-gold-deep font-bold">
                  Card 3 of 3 • Royal Amenities
                </span>

                <h3 className="font-display text-lg xs:text-xl sm:text-2xl font-bold text-maroon-dark mt-1 mb-2">
                  Guest Comfort &amp; Hospitality
                </h3>

                {/* Accommodation note */}
                {venue.accommodationNote && (
                  <div className="mt-2.5 p-3.5 rounded-xl bg-ivory-200/70 border border-gold/40 text-xs text-royalText leading-relaxed">
                    <div className="flex items-center space-x-1.5 font-sans font-bold text-maroon-DEFAULT mb-1">
                      <Bed className="w-4 h-4 text-gold-deep" />
                      <span className="text-xs sm:text-sm">Guest Accommodation</span>
                    </div>
                    <p className="font-serif text-xs xs:text-sm">{venue.accommodationNote}</p>
                  </div>
                )}

                {/* Parking note */}
                {venue.parkingNote && (
                  <div className="mt-3 p-3.5 rounded-xl bg-ivory-200/70 border border-gold/40 text-xs text-royalText leading-relaxed">
                    <div className="flex items-center space-x-1.5 font-sans font-bold text-maroon-DEFAULT mb-1">
                      <Car className="w-4 h-4 text-gold-deep" />
                      <span className="text-xs sm:text-sm">Valet &amp; Lake Pichola Boat Transfer</span>
                    </div>
                    <p className="font-serif text-xs xs:text-sm">{venue.parkingNote}</p>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-gold/20 flex flex-col space-y-2">
                <a
                  href={venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold-antique via-gold to-gold-deep text-maroon-dark font-royal font-bold text-xs xs:text-sm shadow-md hover:brightness-105 active:scale-98 transition-all border border-gold-light"
                >
                  <Navigation className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
                  <span>Navigate to The Oberoi Udaivilas</span>
                </a>

                <button
                  type="button"
                  onClick={() => scrollToCard(0)}
                  className="text-center font-royal text-[11px] text-gold-deep hover:text-maroon underline tracking-wider"
                >
                  ← Back to Palace Overview (Card 1)
                </button>
              </div>
            </div>
          </div>

          {/* Pagination Indicator Dots for Mobile & Tablet */}
          <div className="flex justify-center items-center space-x-2 mt-3">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                onClick={() => scrollToCard(idx)}
                aria-label={`Jump to venue card ${idx + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  activeCard === idx
                    ? 'w-6 h-2 bg-gradient-to-r from-gold-deep to-maroon'
                    : 'w-2 h-2 bg-gold-antique/30 hover:bg-gold-antique/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP VIEW: Side-by-Side 2-Column Royal Palace Layout (lg:grid)          */}
        {/* ========================================================================= */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Venue Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="col-span-5 flex flex-col justify-between relative bg-card-paper rounded-3xl p-8 shadow-royal border border-gold-antique"
          >
            <CardCornerOrnaments />

            <div>
              {/* Palace Crest / Silhouette Badge */}
              <div className="w-12 h-12 rounded-2xl bg-ivory-200 border border-gold flex items-center justify-center mb-4 text-maroon shadow-xs">
                <MapPin className="w-6 h-6 text-maroon-light stroke-[1.8]" />
              </div>

              <span className="font-sans text-xs uppercase tracking-widest text-gold-deep font-bold">
                Royal Destination
              </span>

              <h3 className="font-display text-3xl font-bold text-maroon-dark mt-1 mb-2">
                {venue.name}
              </h3>

              <div className="space-y-1 font-serif text-base text-royalText my-4">
                <p>{venue.addressLine1}</p>
                <p>{venue.addressLine2}</p>
                <p className="font-semibold text-maroon-DEFAULT">
                  {venue.city}, {venue.state} — {venue.pincode}
                </p>
              </div>

              {/* Accommodation note */}
              {venue.accommodationNote && (
                <div className="mt-5 p-3.5 rounded-xl bg-ivory-200/60 border border-gold/30 text-xs text-royalText leading-relaxed">
                  <div className="flex items-center space-x-1.5 font-sans font-bold text-maroon-DEFAULT mb-1">
                    <Bed className="w-3.5 h-3.5 text-gold-deep" />
                    <span>Guest Accommodation</span>
                  </div>
                  <p className="font-serif text-sm">{venue.accommodationNote}</p>
                </div>
              )}

              {/* Parking note */}
              {venue.parkingNote && (
                <div className="mt-3 p-3.5 rounded-xl bg-ivory-200/60 border border-gold/30 text-xs text-royalText leading-relaxed">
                  <div className="flex items-center space-x-1.5 font-sans font-bold text-maroon-DEFAULT mb-1">
                    <Car className="w-3.5 h-3.5 text-gold-deep" />
                    <span>Valet &amp; Parking</span>
                  </div>
                  <p className="font-serif text-sm">{venue.parkingNote}</p>
                </div>
              )}
            </div>

            {/* Get Directions Button */}
            <div className="mt-8 pt-4 border-t border-gold/20">
              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 py-3 px-6 rounded-xl bg-gradient-to-r from-gold-antique via-gold to-gold-deep text-maroon-dark font-royal font-bold text-sm shadow-md hover:brightness-105 active:scale-98 transition-all border border-gold-light"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70 ml-1" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Google Maps Interactive Embed & Palace Frame */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="col-span-7 flex flex-col"
          >
            <div className="relative w-full h-full min-h-[460px] rounded-3xl overflow-hidden shadow-royal-lg border-2 border-gold-antique bg-ivory-300">
              {venue.googleMapsEmbedUrl ? (
                <iframe
                  title="Wedding Venue Location Map Desktop"
                  src={venue.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-card-paper">
                  <MapPin className="w-12 h-12 text-gold-deep mb-2" />
                  <h4 className="font-display text-xl text-maroon font-bold">
                    {venue.name}
                  </h4>
                  <p className="font-serif text-sm text-royalText-muted mt-1">
                    {venue.city}, {venue.state}
                  </p>
                  <a
                    href={venue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 px-4 py-2 rounded-lg bg-gold text-maroon font-royal text-xs font-semibold"
                  >
                    Open in Google Maps
                  </a>
                </div>
              )}

              {/* Decorative overlay tag on top-left of map */}
              <div className="absolute top-4 left-4 bg-card-paper/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-gold shadow-sm flex items-center space-x-2 pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-green-600 animate-ping" />
                <span className="font-royal text-xs text-maroon-dark font-bold">
                  {venue.city}, Rajasthan
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
