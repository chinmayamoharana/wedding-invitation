import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Check, Link2, MapPin, Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { getPersonalizedInviteLink, resolveGuestFromUrl } from '../../utils/guestUtils';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';
import { GoldDivider } from '../decorative/GoldDivider';
import { LotusMotif } from '../decorative/LotusMotif';

export const InvitationSection: React.FC = () => {
  const guest = useMemo(() => resolveGuestFromUrl(), []);
  const [copiedGuest, setCopiedGuest] = useState(false);

  const handleCopyPersonalized = async () => {
    try {
      await navigator.clipboard.writeText(getPersonalizedInviteLink(guest.slug));
      setCopiedGuest(true);
      setTimeout(() => setCopiedGuest(false), 2500);
    } catch {
      // ignore clipboard failures
    }
  };

  return (
    <section
      id="invitation"
      className="relative py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-6 flex flex-col items-center justify-center bg-ivory overflow-hidden"
    >
      <div className="max-w-3xl w-full mx-auto relative z-10">
        {/* Luxury Heirloom Royal Card */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="relative rounded-[28px] p-[3px] bg-gradient-to-br from-gold-light via-gold to-gold-deep shadow-royal-lg"
        >
          <div
            className="relative rounded-[25px] px-4 xs:px-6 sm:px-10 md:px-12 py-7 xs:py-9 sm:py-12 text-center overflow-hidden border border-gold-light/60"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, #FFFDF8 0%, #FBF2E0 58%, #F4E4C3 100%)',
            }}
          >
            {/* Inner Fine Gold Frame */}
            <div className="absolute inset-3 sm:inset-4 rounded-[18px] border border-gold/45 pointer-events-none">
              <div className="absolute inset-1 rounded-[14px] border border-maroon/15" />
            </div>

            {/* Ornate Gold Filigree Corners */}
            <CardCornerOrnaments />

            {/* Royal Maroon Personalized Guest Crest */}
            <div className="relative z-10 mb-6 max-w-md mx-auto rounded-2xl bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark border border-gold/80 px-5 py-4 shadow-royal text-ivory">
              <div className="absolute inset-1 rounded-xl border border-gold/30 pointer-events-none" />
              <p className="font-script text-2xl xs:text-3xl sm:text-4xl text-gold-light leading-tight">
                {guest.greeting}
              </p>
              <p className="font-serif italic text-xs xs:text-sm text-ivory/90 mt-1">
                Your presence would make our celebration even more special.
              </p>
              <button
                type="button"
                onClick={handleCopyPersonalized}
                className="relative z-10 mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/10 hover:bg-ivory/20 border border-gold/50 text-[10px] font-royal uppercase tracking-[0.16em] text-gold-light transition-colors"
              >
                {copiedGuest ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-300" />
                    <span>Invite Link Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3 h-3" />
                    <span>Copy Personalized Invite Link</span>
                  </>
                )}
              </button>
            </div>

            {/* Auspicious Lotus Header */}
            <div className="relative z-10 flex justify-center mb-2">
              <LotusMotif size={46} colorVariant="gold" />
            </div>

            <div className="relative z-10 inline-flex items-center space-x-2 text-gold-deep font-royal tracking-[0.24em] text-[10px] xs:text-xs uppercase font-semibold">
              <Sparkles className="w-3 h-3 text-gold shrink-0" />
              <span>Sacred Union</span>
              <Sparkles className="w-3 h-3 text-gold shrink-0" />
            </div>

            {/* Main Invitation Heading */}
            <h2 className="relative z-10 font-display text-xl xs:text-2xl sm:text-3xl md:text-4xl text-maroon-dark font-bold mt-2 mb-3 tracking-wide px-2">
              {weddingConfig.invitationHeading}
            </h2>

            <GoldDivider variant="kalash" className="my-2" />

            {/* Invitation Message */}
            <p className="relative z-10 font-serif italic text-sm xs:text-base sm:text-xl text-royalText leading-relaxed max-w-xl mx-auto my-4 sm:my-5 px-2">
              “{weddingConfig.invitationMessage}”
            </p>

            {/* Bride & Groom Twin Medallion Panels */}
            <div className="relative z-10 my-6 py-5 px-3 sm:px-6 rounded-2xl bg-ivory/80 border border-gold/55 shadow-gold-inner">
              <div className="grid grid-cols-1 md:grid-cols-11 gap-5 md:gap-3 items-center">
                {/* Bride Column */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <span className="px-3 py-0.5 rounded-full bg-maroon/10 border border-maroon/20 font-royal text-[10px] uppercase tracking-[0.2em] text-maroon font-semibold mb-2">
                    The Bride
                  </span>
                  <h3 className="font-display text-xl xs:text-2xl font-bold text-maroon-dark whitespace-nowrap">
                    {weddingConfig.brideFullName}
                  </h3>
                  <p className="font-serif italic text-xs text-royalText-muted mt-1.5">
                    Daughter of
                  </p>
                  <p className="font-serif font-medium text-xs xs:text-sm text-royalText mt-0.5 leading-snug">
                    {weddingConfig.brideParents.mother}
                    <br />
                    &amp; {weddingConfig.brideParents.father}
                  </p>
                  {weddingConfig.grandparents?.bride && (
                    <p className="font-serif italic text-[11px] text-royalText-light mt-1.5 leading-snug max-w-[230px]">
                      {weddingConfig.grandparents.bride}
                    </p>
                  )}
                </div>

                {/* Central Sacred Ampersand Divider */}
                <div className="md:col-span-1 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep flex items-center justify-center shadow-sm border border-ivory">
                    <span className="font-script text-xl text-maroon-dark font-bold">
                      &amp;
                    </span>
                  </div>
                </div>

                {/* Groom Column */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <span className="px-3 py-0.5 rounded-full bg-maroon/10 border border-maroon/20 font-royal text-[10px] uppercase tracking-[0.2em] text-maroon font-semibold mb-2">
                    The Groom
                  </span>
                  <h3 className="font-display text-xl xs:text-2xl font-bold text-maroon-dark whitespace-nowrap">
                    {weddingConfig.groomFullName}
                  </h3>
                  <p className="font-serif italic text-xs text-royalText-muted mt-1.5">
                    Son of
                  </p>
                  <p className="font-serif font-medium text-xs xs:text-sm text-royalText mt-0.5 leading-snug">
                    {weddingConfig.groomParents.mother}
                    <br />
                    &amp; {weddingConfig.groomParents.father}
                  </p>
                  {weddingConfig.grandparents?.groom && (
                    <p className="font-serif italic text-[11px] text-royalText-light mt-1.5 leading-snug max-w-[230px]">
                      {weddingConfig.grandparents.groom}
                    </p>
                  )}
                </div>
              </div>

              {/* Connecting Sacred Knot */}
              <div className="mt-5 pt-3.5 border-t border-gold/30">
                <span className="font-script text-xl sm:text-2xl text-maroon-light">
                  Bound by destiny &amp; blessed by tradition
                </span>
              </div>
            </div>

            {/* Venue & Scroll-to-Unveil Date Cue (Date intentionally omitted here) */}
            <div className="relative z-10 flex flex-col items-center space-y-2.5 pt-1">
              <div className="inline-flex items-center gap-1.5 font-serif text-sm sm:text-base font-medium text-royalText">
                <MapPin className="w-4 h-4 text-maroon shrink-0" />
                <span>
                  {weddingConfig.venue.name}, {weddingConfig.venue.city}
                </span>
              </div>

              <a
                href="#scratch"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-ivory-200/90 hover:bg-gold-light/30 border border-gold/60 font-royal text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-maroon-dark transition-colors"
              >
                <span>Scroll to Unveil Our Special Date</span>
                <ArrowDown className="w-3 h-3 text-gold-deep" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
