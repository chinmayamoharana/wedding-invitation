import React from 'react';
import { Navbar } from './components/common/Navbar';
import { ScrollProgress } from './components/common/ScrollProgress';
import { MusicPlayer } from './components/common/MusicPlayer';
import { BackToTop } from './components/common/BackToTop';
import { Footer } from './components/common/Footer';
import { FloatingFloralPetals } from './components/decorative/FloatingFloralPetals';

import { RoyalCurtainIntro } from './components/curtain/RoyalCurtainIntro';
import { InvitationSection } from './components/sections/InvitationSection';
import { CoupleIllustrationSection } from './components/sections/CoupleIllustrationSection';
import { ScratchRevealSection } from './components/sections/ScratchRevealSection';
import { CeremonySection } from './components/sections/CeremonySection';
import { VenueSection } from './components/sections/VenueSection';
import { CountdownSection } from './components/sections/CountdownSection';
import { BlessingFormSection } from './components/sections/BlessingFormSection';
import { BlessingsWall } from './components/sections/BlessingsWall';
import { MemoryBookSection } from './components/sections/MemoryBookSection';
import { ThankYouSection } from './components/sections/ThankYouSection';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-ivory text-royalText font-serif antialiased selection:bg-gold-light selection:text-maroon-dark">
      {/* Falling Rose & Marigold Petals across entire website */}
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
      </main>

      {/* Royal Footer */}
      <Footer />
    </div>
  );
};

export default App;
