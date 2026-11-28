import { useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { InvitationCover } from '@/components/sections/InvitationCover';
import { BackgroundMusic, type BackgroundMusicHandle } from '@/components/ui/BackgroundMusic';
import { useLenis } from '@/hooks/useLenis';

export function App() {
  useLenis();
  const [isOpened, setIsOpened] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle | null>(null);

  const handleOpenStart = () => {
    musicRef.current?.prime();
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
    const nextSection = document.getElementById('story');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full bg-[var(--color-bg-deep)]">
        <InvitationCover
          onOpenStart={handleOpenStart}
          onOpened={handleOpenInvitation}
        />

        {/* Remaining section placeholders — content to be added in subsequent steps */}
        <main className="mx-auto w-full max-w-[var(--container-max)] px-[var(--mobile-gutter)] sm:px-8 lg:px-12">
          <section id="story" aria-label="Our Story" />
          <section id="events" aria-label="Events & Schedule" />
          <section id="venue" aria-label="Venue & Travel" />
          <section id="gallery" aria-label="Gallery" />
          <section id="footer" aria-label="Closing Note" />
        </main>

        <BackgroundMusic
          ref={musicRef}
          shouldPlay={isOpened}
          visible={isOpened}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
