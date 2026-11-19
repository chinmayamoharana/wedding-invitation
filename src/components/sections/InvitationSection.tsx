import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';
import { GoldDivider } from '../decorative/GoldDivider';
import { LotusMotif } from '../decorative/LotusMotif';

export const InvitationSection: React.FC = () => {
  return (
    <section
      id="invitation"
      className="relative py-14 xs:py-16 sm:py-20 px-3 xs:px-4 sm:px-6 flex flex-col items-center justify-center bg-ivory overflow-hidden"
    >
      <div className="max-w-3xl w-full mx-auto relative z-10">
        {/* Entrance motion card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative bg-card-paper rounded-2xl xs:rounded-3xl p-5 xs:p-7 sm:p-10 md:p-12 shadow-royal-lg border-2 border-gold-antique text-center overflow-hidden"
        >
          {/* Ornate Gold Filigree Corners */}
          <CardCornerOrnaments />

          {/* Auspicious Lotus Header */}
          <div className="flex justify-center mb-2 xs:mb-3">
            <LotusMotif size={50} colorVariant="gold" />
          </div>

          <div className="inline-flex items-center space-x-1.5 xs:space-x-2 text-gold-deep font-royal tracking-[0.2em] text-[10px] xs:text-xs uppercase font-semibold">
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold shrink-0" />
            <span>Sacred Union</span>
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold shrink-0" />
          </div>

          {/* Main Invitation Heading */}
          <h2 className="font-display text-xl xs:text-2xl sm:text-3xl md:text-4xl text-maroon-dark font-bold mt-2 mb-3 xs:mb-4 tracking-wide px-2">
            {weddingConfig.invitationHeading}
          </h2>

          <GoldDivider variant="kalash" className="my-1.5 xs:my-2" />

          {/* Invitation Invitation Body Message */}
          <p className="font-serif italic text-sm xs:text-base sm:text-xl text-royalText leading-relaxed max-w-xl mx-auto my-4 sm:my-6 px-1 xs:px-2">
            "{weddingConfig.invitationMessage}"
          </p>

          {/* Couple Announcement with Full Names & Lineage */}
          <div className="my-5 xs:my-8 py-4 xs:py-6 border-y border-gold/30 bg-ivory-100/50 rounded-xl xs:rounded-2xl px-2.5 xs:px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xs:gap-8 items-center">
              {/* Bride Column */}
              <div className="flex flex-col items-center">
                <span className="font-royal text-[10px] xs:text-xs uppercase tracking-widest text-gold-deep font-semibold mb-1">
                  The Bride
                </span>
                <h3 className="font-display text-xl xs:text-2xl sm:text-3xl font-bold text-maroon-dark px-1">
                  {weddingConfig.brideFullName}
                </h3>
                <p className="font-serif text-xs xs:text-sm text-royalText-muted mt-1">
                  Daughter of
                </p>
                <p className="font-serif font-medium text-sm xs:text-base text-royalText px-1">
                  {weddingConfig.brideParents.mother} &amp; {weddingConfig.brideParents.father}
                </p>
                {weddingConfig.grandparents?.bride && (
                  <p className="font-serif italic text-[11px] xs:text-xs text-royalText-light mt-0.5 xs:mt-1 px-1">
                    {weddingConfig.grandparents.bride}
                  </p>
                )}
              </div>

              {/* Groom Column */}
              <div className="flex flex-col items-center">
                <span className="font-royal text-[10px] xs:text-xs uppercase tracking-widest text-gold-deep font-semibold mb-1">
                  The Groom
                </span>
                <h3 className="font-display text-xl xs:text-2xl sm:text-3xl font-bold text-maroon-dark px-1">
                  {weddingConfig.groomFullName}
                </h3>
                <p className="font-serif text-xs xs:text-sm text-royalText-muted mt-1">
                  Son of
                </p>
                <p className="font-serif font-medium text-sm xs:text-base text-royalText px-1">
                  {weddingConfig.groomParents.mother} &amp; {weddingConfig.groomParents.father}
                </p>
                {weddingConfig.grandparents?.groom && (
                  <p className="font-serif italic text-[11px] xs:text-xs text-royalText-light mt-0.5 xs:mt-1 px-1">
                    {weddingConfig.grandparents.groom}
                  </p>
                )}
              </div>
            </div>

            {/* Connecting Sacred Knot */}
            <div className="flex items-center justify-center mt-5 xs:mt-6 pt-3.5 xs:pt-4 border-t border-gold/20">
              <span className="font-script text-lg xs:text-xl sm:text-2xl text-maroon-light px-2 text-center">
                Bound by destiny &amp; blessed by tradition
              </span>
            </div>
          </div>

          {/* Date & Location Note */}
          <div className="flex flex-col items-center space-y-1 px-2">
            <p className="font-royal text-xs xs:text-sm sm:text-base text-gold-deep font-semibold tracking-wide">
              {weddingConfig.weddingDateDisplay}
            </p>
            <p className="font-serif text-xs sm:text-sm text-royalText-muted">
              {weddingConfig.venue.name}, {weddingConfig.venue.city}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
