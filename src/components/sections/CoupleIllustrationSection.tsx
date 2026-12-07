import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Palette, RotateCcw, Sparkles, Upload } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';
import { GoldDivider } from '../decorative/GoldDivider';

const STORAGE_KEY = 'wedding_custom_couple_illustration_v1';
const DEFAULT_ILLUSTRATION = '/images/couple-illustration.jpg';

export const CoupleIllustrationSection: React.FC = () => {
  const [customPortrait, setCustomPortrait] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (customPortrait) {
        localStorage.setItem(STORAGE_KEY, customPortrait);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage quota errors
    }
  }, [customPortrait]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomPortrait(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const portraitSrc = customPortrait || DEFAULT_ILLUSTRATION;

  return (
    <section
      id="couple-illustration"
      className="relative py-14 xs:py-16 sm:py-20 px-3 xs:px-4 sm:px-6 bg-gradient-to-b from-ivory via-ivory-200/70 to-ivory overflow-hidden"
    >
      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 text-gold-deep font-royal tracking-[0.22em] text-[10px] xs:text-xs uppercase font-semibold mb-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>Royal Keepsake Portrait</span>
          <Sparkles className="w-3.5 h-3.5 text-gold" />
        </motion.div>

        <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl text-maroon-dark font-bold tracking-wide">
          Illustrated Couple Portrait
        </h2>

        <GoldDivider variant="lotus" className="my-2" />

        <p className="font-serif italic text-sm sm:text-base text-royalText-muted max-w-lg mx-auto mb-7">
          A handcrafted watercolor portrait in traditional wedding attire — or upload your own custom couple illustration.
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-lg mx-auto bg-card-paper rounded-3xl p-4 sm:p-6 border-2 border-gold-antique shadow-royal-lg"
        >
          <CardCornerOrnaments />

          <div className="relative overflow-hidden rounded-2xl border-2 border-gold/70 bg-ivory-200">
            <img
              src={portraitSrc}
              alt={`${weddingConfig.brideName} and ${weddingConfig.groomName} royal couple illustration`}
              className="w-full h-auto max-h-[460px] object-cover object-top"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-maroon-deep/55 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 inset-x-0 text-center pointer-events-none">
              <span className="font-script text-2xl sm:text-3xl text-ivory drop-shadow">
                {weddingConfig.brideName} &amp; {weddingConfig.groomName}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-maroon hover:bg-maroon-dark text-ivory font-royal text-xs uppercase tracking-[0.16em] shadow-royal cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5 text-gold-light" />
              <span>Upload Custom Portrait</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="sr-only"
              />
            </label>

            {customPortrait && (
              <button
                type="button"
                onClick={() => setCustomPortrait(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-ivory hover:bg-ivory-200 border border-gold text-maroon font-royal text-xs uppercase tracking-[0.14em] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Default</span>
              </button>
            )}

            {!customPortrait && (
              <span className="inline-flex items-center gap-1.5 text-xs font-serif italic text-royalText-muted">
                <Palette className="w-3.5 h-3.5 text-gold-deep" />
                Traditional Bridal Lehenga &amp; Ivory Sherwani
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
