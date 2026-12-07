import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Check, Paperclip, Plus, Sparkles, Upload, X } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';
import { GoldDivider } from '../decorative/GoldDivider';

interface AlbumMemory {
  id: string;
  image: string;
  caption: string;
  author: string;
  rotation: number;
}

const STORAGE_KEY = 'wedding_shared_memory_book_v1';

const SEEDED_MEMORIES: AlbumMemory[] = [
  {
    id: 'mem-1',
    image: '/images/couple-illustration.jpg',
    caption: 'The beginning of forever.',
    author: `${weddingConfig.brideName} & ${weddingConfig.groomName}`,
    rotation: -2,
  },
  {
    id: 'mem-2',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    caption: 'A day full of laughter and sacred promises.',
    author: 'The Sharma Family',
    rotation: 2.2,
  },
  {
    id: 'mem-3',
    image:
      'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80',
    caption: 'Congratulations! Wishing you a lifetime of happiness.',
    author: 'Rahul & Family',
    rotation: -1.5,
  },
  {
    id: 'mem-4',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    caption: 'Together is our favorite place to be.',
    author: 'The Singhania Family',
    rotation: 1.8,
  },
];

export const MemoryBookSection: React.FC = () => {
  const [memories, setMemories] = useState<AlbumMemory[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AlbumMemory[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return SEEDED_MEMORIES;
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [caption, setCaption] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
    } catch {
      // ignore quota errors
    }
  }, [memories]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewUrl || !guestName.trim()) return;

    const newEntry: AlbumMemory = {
      id: `mem-${Date.now()}`,
      image: previewUrl,
      caption: caption.trim() || 'Wishing you a lifetime of love & joy!',
      author: guestName.trim(),
      rotation: Number(((Math.random() - 0.5) * 4.5).toFixed(1)),
    };

    setMemories((prev) => [newEntry, ...prev]);
    setGuestName('');
    setCaption('');
    setPreviewUrl('');
    setIsFormOpen(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 4000);
  };

  return (
    <section
      id="memory-book"
      className="relative py-14 xs:py-16 sm:py-20 px-3 xs:px-4 sm:px-6 bg-gradient-to-b from-ivory via-ivory-200/60 to-ivory overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center space-x-2 text-gold-deep font-royal tracking-[0.22em] text-[10px] xs:text-xs uppercase font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Shared Digital Wedding Album</span>
            <Sparkles className="w-3.5 h-3.5 text-gold" />
          </div>

          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl text-maroon-dark font-bold tracking-wide">
            Memories Made With Love
          </h2>

          <GoldDivider variant="lotus" className="my-2" />

          <p className="font-serif italic text-sm sm:text-base text-royalText-muted max-w-xl mx-auto">
            Upload your candid wedding photographs and cherished moments to build our shared digital wedding album.
          </p>

          <div className="mt-5 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setIsFormOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-maroon hover:bg-maroon-dark text-ivory font-royal text-xs uppercase tracking-[0.18em] shadow-royal transition-colors"
            >
              <Plus className="w-4 h-4 text-gold-light" />
              <span>Upload Wedding Photo</span>
            </button>

            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-serif">
                <Check className="w-3.5 h-3.5" />
                Your photograph has been added to the wedding memory book!
              </span>
            )}
          </div>
        </div>

        {/* Guest Photo Upload Form */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-10"
            >
              <form
                onSubmit={handleSubmit}
                className="relative max-w-2xl mx-auto rounded-3xl bg-card-paper border-2 border-gold-antique shadow-royal-lg p-5 sm:p-8 space-y-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl sm:text-2xl text-maroon-dark font-bold">
                    Add to the Memory Book
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="p-1.5 rounded-full hover:bg-ivory-200 text-royalText"
                    aria-label="Close upload form"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
                  <label className="relative flex flex-col items-center justify-center h-44 rounded-2xl border-2 border-dashed border-gold bg-ivory hover:bg-ivory-100 cursor-pointer overflow-hidden transition-colors">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Uploaded memory preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center px-4">
                        <Upload className="w-7 h-7 text-maroon mx-auto mb-2" />
                        <p className="font-royal text-xs uppercase tracking-wider text-maroon font-semibold">
                          Select Wedding Photo
                        </p>
                        <p className="font-serif text-xs text-royalText-muted mt-1">
                          JPG, PNG or WebP
                        </p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                      required
                    />
                  </label>

                  <div className="space-y-3">
                    <div>
                      <label className="block font-royal text-xs uppercase tracking-wider text-royalText mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="e.g. Rahul & Family"
                        className="w-full rounded-xl bg-ivory border border-gold/70 px-3.5 py-2 text-sm font-serif text-royalText focus:outline-none focus:ring-2 focus:ring-gold"
                      />
                    </div>
                    <div>
                      <label className="block font-royal text-xs uppercase tracking-wider text-royalText mb-1">
                        Memory Caption
                      </label>
                      <textarea
                        rows={3}
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        placeholder="Share a favorite moment from the celebration..."
                        className="w-full rounded-xl bg-ivory border border-gold/70 px-3.5 py-2 text-sm font-serif text-royalText focus:outline-none focus:ring-2 focus:ring-gold"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-4 py-2 rounded-full border border-gold/60 text-xs font-royal uppercase tracking-wider text-royalText"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!previewUrl || !guestName.trim()}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-maroon hover:bg-maroon-dark disabled:opacity-50 text-ivory font-royal text-xs uppercase tracking-[0.16em] shadow-royal transition-colors"
                  >
                    <Camera className="w-4 h-4 text-gold-light" />
                    <span>Pin Memory</span>
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Polaroid Scrapbook Grid */}
        <div className="relative rounded-3xl bg-card-paper border-2 border-gold-antique/80 shadow-royal-lg p-6 sm:p-10">
          <CardCornerOrnaments />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {memories.map((mem) => (
              <motion.div
                key={mem.id}
                whileHover={{ rotate: 0, scale: 1.03 }}
                style={{ rotate: mem.rotation }}
                className="relative bg-ivory-50 p-3 pb-5 rounded-sm shadow-royal-lg border border-ivory-400 transition-shadow"
              >
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-ivory-200 border border-gold flex items-center justify-center shadow-sm"
                  aria-hidden="true"
                >
                  <Paperclip className="w-3.5 h-3.5 text-gold-deep -rotate-45" />
                </div>

                <div className="aspect-[4/3] overflow-hidden bg-ivory-200 mt-1">
                  <img
                    src={mem.image}
                    alt={mem.caption}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                <p className="mt-3 font-serif italic text-sm text-maroon-dark text-center leading-snug">
                  “{mem.caption}”
                </p>
                <p className="mt-1.5 font-royal text-[10px] uppercase tracking-wider text-gold-deep text-center">
                  — {mem.author}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
