import React from 'react';
import { motion } from 'framer-motion';
import { Share2, ArrowUp, Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { generateWhatsAppShareUrl } from '../../utils/whatsappShare';
import { LotusMotif } from '../decorative/LotusMotif';
import { GoldDivider } from '../decorative/GoldDivider';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';
import { SingleDiya } from '../decorative/DiyaPair';

export const ThankYouSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleShare = () => {
    window.open(generateWhatsAppShareUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="thank-you"
      className="relative py-14 xs:py-16 sm:py-24 px-3 xs:px-4 sm:px-6 bg-gradient-to-b from-ivory-200 via-ivory to-ivory-300 text-center overflow-hidden"
    >
      <div className="max-w-3xl w-full mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-card-paper rounded-2xl sm:rounded-3xl p-5 xs:p-7 sm:p-14 shadow-royal-lg border-2 border-gold-antique"
        >
          <CardCornerOrnaments />

          {/* Central Lotus Motif */}
          <div className="flex justify-center mb-3 xs:mb-4">
            <LotusMotif size={52} colorVariant="maroon" />
          </div>

          <div className="inline-flex items-center space-x-1.5 xs:space-x-2 text-gold-deep font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs uppercase font-semibold mb-2">
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
            <span>Gratitude &amp; Joy</span>
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
          </div>

          {/* Main Title */}
          <h2 className="font-display text-xl xs:text-2xl sm:text-4xl md:text-5xl text-maroon-dark font-bold tracking-wide leading-tight my-2">
            Your Love, Presence &amp; Blessings Mean Everything.
          </h2>

          <GoldDivider variant="lotus" className="my-3 sm:my-4" />

          {/* Emotional closing text */}
          <p className="font-serif italic text-sm xs:text-base sm:text-xl text-royalText leading-relaxed max-w-xl mx-auto my-4 sm:my-6 px-1">
            "Thank you for being a part of our beautiful beginning. We look forward to celebrating with you!"
          </p>

          {/* Couple Sign-off */}
          <div className="my-6 sm:my-8 flex flex-col items-center">
            <span className="font-script text-3xl xs:text-4xl sm:text-5xl text-maroon font-bold">
              {weddingConfig.brideName} &amp; {weddingConfig.groomName}
            </span>
            <span className="font-royal text-[10px] xs:text-xs uppercase tracking-widest text-gold-deep font-bold mt-2 px-2">
              With the blessings of the Sharma &amp; Singhania Families
            </span>
          </div>

          {/* Flanking Diyas */}
          <div className="flex items-center justify-center space-x-6 sm:space-x-12 my-4 sm:my-6">
            <SingleDiya size={40} className="transform -scale-x-100" />
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gold-deep" />
            <SingleDiya size={40} />
          </div>

          {/* Action Buttons: WhatsApp Share & Back to Top */}
          <div className="pt-5 sm:pt-6 border-t border-gold/30 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
            <button
              onClick={handleShare}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 py-2.5 sm:py-3 px-4 sm:px-6 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-sans font-medium text-xs sm:text-sm shadow-md transition-all active:scale-95"
            >
              <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Share Invitation on WhatsApp</span>
            </button>

            <button
              onClick={scrollToTop}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 py-2.5 sm:py-3 px-4 sm:px-6 rounded-full border border-gold bg-ivory-100 hover:bg-gold-light/20 text-maroon-dark font-royal text-[11px] xs:text-xs uppercase tracking-wider font-bold transition-all active:scale-95"
            >
              <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Back to Top</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
