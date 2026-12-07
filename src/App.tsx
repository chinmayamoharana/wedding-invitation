import React, { Suspense, lazy } from 'react';
import { Navbar } from './components/common/Navbar';
import { ScrollProgress } from './components/common/ScrollProgress';
import { MusicPlayer } from './components/common/MusicPlayer';
import { BackToTop } from './components/common/BackToTop';
import { Footer } from './components/common/Footer';
import { FloatingFloralPetals } from './components/decorative/FloatingFloralPetals';

import { RoyalCurtainIntro } from './components/curtain/RoyalCurtainIntro';
import { InvitationSection } from './components/sections/InvitationSection';

const CoupleIllustrationSection = lazy(() =>
  import('./components/sections/CoupleIllustrationSection').then((m) => ({
    default: m.CoupleIllustrationSection,
  }))
);
const ScratchRevealSection = lazy(() =>
  import('./components/sections/ScratchRevealSection').then((m) => ({
    default: m.ScratchRevealSection,
  }))
);
const CeremonySection = lazy(() =>
  import('./components/sections/CeremonySection').then((m) => ({
    default: m.CeremonySection,
  }))
);
const VenueSection = lazy(() =>
  import('./components/sections/VenueSection').then((m) => ({
    default: m.VenueSection,
  }))
);
const CountdownSection = lazy(() =>
  import('./components/sections/CountdownSection').then((m) => ({
    default: m.CountdownSection,
  }))
);
const BlessingFormSection = lazy(() =>
  import('./components/sections/BlessingFormSection').then((m) => ({
    default: m.BlessingFormSection,
  }))
);
const BlessingsWall = lazy(() =>
  import('./components/sections/BlessingsWall').then((m) => ({
    default: m.BlessingsWall,
  }))
);
const MemoryBookSection = lazy(() =>
  import('./components/sections/MemoryBookSection').then((m) => ({
    default: m.MemoryBookSection,
  }))
);
const ThankYouSection = lazy(() =>
  import('./components/sections/ThankYouSection').then((m) => ({
    default: m.ThankYouSection,
  }))
);

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-ivory text-royalText font-serif antialiased selection:bg-gold-light selection:text-maroon-dark">
      {/* Falling Rose, Jasmine & Golden Dust Petals */}
      <FloatingFloralPetals />

      {/* Top Floating Progress Bar */}
      <ScrollProgress />

      {/* Floating Navigation Menu */}
      <Navbar />

      {/* Floating Background Music Player */}
      <MusicPlayer />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Main Single Page Invitation Flow */}
      <main className="w-full">
        {/* CINEMATIC OPENING: Dual Royal Curtain Scroll-Reveal of Welcome Section */}
        <RoyalCurtainIntro />

        {/* SECTION 2: Wedding Invitation Message */}
        <InvitationSection />

        <Suspense fallback={<div className="py-12 bg-ivory" aria-hidden="true" />}>
          {/* Couple Illustrated Portrait */}
          <CoupleIllustrationSection />

          {/* SECTION 3: Interactive Scroll-Reveal Wedding Date */}
          <ScratchRevealSection />

          {/* SECTION 4: Wedding Ceremony Details */}
          <CeremonySection />

          {/* SECTION 5: Wedding Venue */}
          <VenueSection />

          {/* SECTION 6: Countdown Timer */}
          <CountdownSection />

          {/* SECTION 7: Blessing and Wishes Form */}
          <BlessingFormSection />

          {/* SECTION 8: Guest Blessings Display */}
          <BlessingsWall />

          {/* Shared Wedding Memory Book */}
          <MemoryBookSection />

          {/* SECTION 9: Final Thank You Section */}
          <ThankYouSection />
        </Suspense>
      </main>

      {/* Royal Footer */}
      <Footer />
    </div>
  );
};

export default App;
