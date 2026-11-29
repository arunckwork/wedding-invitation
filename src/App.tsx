import { useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { InvitationCover } from '@/components/sections/InvitationCover';
import { QuoteSection } from '@/components/sections/QuoteSection';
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
    window.scrollTo({ top: 0 });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full bg-[var(--color-bg-deep)]">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <InvitationCover
              key="cover"
              onOpenStart={handleOpenStart}
              onOpened={handleOpenInvitation}
            />
          ) : (
            <motion.main
              key="letter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-[var(--container-max)] px-[var(--mobile-gutter)] sm:px-8 lg:px-12"
            >
              <QuoteSection active={isOpened} />
              {/* Remaining section placeholders — content to be added in subsequent steps */}
              <section id="story" aria-label="Our Story" />
              <section id="events" aria-label="Events & Schedule" />
              <section id="venue" aria-label="Venue & Travel" />
              <section id="gallery" aria-label="Gallery" />
              <section id="footer" aria-label="Closing Note" />
            </motion.main>
          )}
        </AnimatePresence>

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
