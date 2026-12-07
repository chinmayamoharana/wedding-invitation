import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Share2, Copy, Check, MessageSquare } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { generateWhatsAppShareUrl, copyInvitationLink } from '../../utils/whatsappShare';

const NAV_ITEMS = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'scratch', label: 'Reveal Date' },
  { id: 'ceremony', label: 'Ceremonies' },
  { id: 'venue', label: 'Venue' },
  { id: 'countdown', label: 'Muhurat' },
  { id: 'blessings', label: 'Wishes' },
  { id: 'memory-book', label: 'Memories' },
];

export const Navbar: React.FC = () => {
  const { activeSection } = useScrollProgress();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [scrolledPastEnvelope, setScrolledPastEnvelope] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      // Display navbar once curtains have opened and welcome section is fully revealed
      setScrolledPastEnvelope(window.scrollY >= window.innerHeight * 1.45);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    if (id === 'welcome') {
      window.scrollTo({
        top: window.innerHeight * 1.8,
        behavior: 'smooth',
      });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 60;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  const handleCopyLink = async () => {
    const success = await copyInvitationLink();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    window.open(generateWhatsAppShareUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <header
        className={`fixed top-3 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none transition-all duration-500 ${
          scrolledPastEnvelope
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between pointer-events-auto">
          {/* Couple Monogram Badge */}
          <button
            onClick={() => scrollToSection('welcome')}
            className="flex items-center space-x-1.5 xs:space-x-2 bg-ivory-100/90 backdrop-blur-md px-2.5 xs:px-3.5 py-1 xs:py-1.5 rounded-full border border-gold-antique/50 shadow-royal hover:shadow-gold-glow transition-all active:scale-95 text-left shrink"
          >
            <div className="w-6 h-6 xs:w-7 xs:h-7 rounded-full bg-gradient-to-br from-gold-light to-gold-deep flex items-center justify-center text-maroon-dark font-royal font-bold text-[10px] xs:text-xs shadow-xs shrink-0">
              {weddingConfig.brideName[0]}&amp;{weddingConfig.groomName[0]}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-xs sm:text-sm font-bold text-maroon-dark tracking-wide truncate max-w-[120px] xs:max-w-none">
                {weddingConfig.brideName} &amp; {weddingConfig.groomName}
              </span>
              <span className="font-sans text-[8px] xs:text-[9px] text-gold-deep tracking-wider uppercase font-semibold">
                Royal Vivah
              </span>
            </div>
          </button>

          {/* Desktop Floating Pill Menu */}
          <nav className="hidden lg:flex items-center space-x-1 bg-ivory-100/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold-antique/40 shadow-royal">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-royal transition-all duration-200 tracking-wider font-semibold ${
                    isActive
                      ? 'bg-maroon text-gold-light shadow-xs'
                      : 'text-royalText hover:text-maroon hover:bg-gold-light/20'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons: Share & Mobile Menu Toggle */}
          <div className="flex items-center space-x-1.5 xs:space-x-2 shrink-0">
            <button
              onClick={() => setShareModalOpen(true)}
              className="inline-flex items-center space-x-1 xs:space-x-1.5 bg-gradient-to-r from-gold-light via-gold to-gold-deep text-maroon-dark font-royal font-bold text-xs px-2.5 xs:px-3.5 py-1.5 rounded-full shadow-royal hover:brightness-105 active:scale-95 transition-all border border-gold-light"
              aria-label="Share invitation"
              title="Share Invitation"
            >
              <Share2 className="w-3.5 h-3.5 stroke-[2.2]" />
              <span className="hidden sm:inline">Share</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-1.5 xs:p-2 rounded-full bg-ivory-100/90 backdrop-blur-md border border-gold-antique/50 text-maroon shadow-royal hover:bg-gold-light/30 transition-all active:scale-95"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-4 h-4 xs:w-5 xs:h-5" /> : <Menu className="w-4 h-4 xs:w-5 xs:h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 top-16 z-40 lg:hidden max-w-sm mx-auto bg-card-paper/95 backdrop-blur-lg border-2 border-gold-antique rounded-2xl shadow-royal-lg p-3 xs:p-4 max-h-[75vh] overflow-y-auto"
          >
            <div className="flex flex-col space-y-1.5">
              <div className="text-center pb-2 border-b border-gold/30">
                <span className="font-display text-sm font-bold text-maroon-DEFAULT">
                  {weddingConfig.brideName} &amp; {weddingConfig.groomName}
                </span>
                <p className="font-serif italic text-xs text-royalText-muted">
                  {weddingConfig.weddingDateDisplay}
                </p>
              </div>

              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-3.5 py-2 rounded-lg text-xs xs:text-sm font-royal font-medium transition-all ${
                      isActive
                        ? 'bg-maroon text-gold-light font-semibold'
                        : 'text-royalText hover:bg-gold-light/20'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Modal Dialog */}
      <AnimatePresence>
        {shareModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 xs:p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-sm sm:max-w-md bg-card-paper border-2 border-gold rounded-2xl shadow-royal-lg p-5 xs:p-6 text-center"
            >
              <button
                onClick={() => setShareModalOpen(false)}
                className="absolute top-3 right-3 p-1.5 text-royalText-muted hover:text-maroon rounded-full"
                aria-label="Close share dialog"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-display text-xl text-maroon-dark font-bold mb-1">
                Share The Royal Invitation
              </h3>
              <p className="font-serif text-sm text-royalText-muted mb-5">
                Invite your loved ones to celebrate with {weddingConfig.brideName} &amp; {weddingConfig.groomName}
              </p>

              <div className="flex flex-col space-y-3">
                {/* WhatsApp Share Button */}
                <button
                  onClick={handleWhatsAppShare}
                  className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-medium shadow-md transition-transform active:scale-98"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>Share on WhatsApp</span>
                </button>

                {/* Copy Link Button */}
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl border border-gold bg-ivory-100 hover:bg-gold-light/20 text-maroon-dark font-medium transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5 text-green-600" />
                      <span className="text-green-700 font-semibold">Link Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5 text-gold-deep" />
                      <span>Copy Invitation Link</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-royalText-muted mt-4 font-serif italic">
                {weddingConfig.socialSharing.hashtags}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
