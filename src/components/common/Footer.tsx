import React from 'react';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { LotusMotif } from '../decorative/LotusMotif';
import { GoldDivider } from '../decorative/GoldDivider';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-gradient-to-b from-ivory-DEFAULT to-ivory-300 border-t border-gold-antique/40 py-12 px-4 text-center overflow-hidden">
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        <LotusMotif size={42} colorVariant="gold" className="mb-2" />

        <h4 className="font-display text-lg sm:text-xl text-maroon-dark font-bold tracking-wider">
          {weddingConfig.brideName} &amp; {weddingConfig.groomName}
        </h4>

        <p className="font-sans text-xs text-gold-deep tracking-widest uppercase font-semibold mt-1">
          {weddingConfig.weddingDateDisplay} • {weddingConfig.venue.city}
        </p>

        <GoldDivider variant="simple" className="my-4 max-w-xs" />

        <p className="font-serif italic text-sm text-royalText-muted max-w-md">
          "Where there is love, there is life and divine blessings."
        </p>

        <div className="flex items-center space-x-1.5 text-xs text-royalText-muted/80 mt-6 font-sans">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 fill-maroon text-maroon inline" />
          <span>for a royal celebration of love</span>
        </div>

        <p className="text-[11px] text-royalText-muted/60 mt-1 font-sans">
          {weddingConfig.socialSharing.hashtags}
        </p>
      </div>
    </footer>
  );
};
