import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { InvitationCover } from '@/components/sections/InvitationCover';
import { QuoteSection } from '@/components/sections/QuoteSection';
import { WeddingBanner } from '@/components/sections/WeddingBanner';
import { BackgroundMusic, type BackgroundMusicHandle } from '@/components/ui/BackgroundMusic';
import { useLenis } from '@/hooks/useLenis';

type InvitationStage = 'cover' | 'quote' | 'banner';

export function App() {
  useLenis();
  const [stage, setStage] = useState<InvitationStage>('cover');
  const musicRef = useRef<BackgroundMusicHandle | null>(null);
  const isOpened = stage !== 'cover';

  const handleOpenStart = () => {
    musicRef.current?.prime();
  };

  const handleOpenInvitation = () => {
    setStage('quote');
    window.scrollTo({ top: 0 });
  };

  const handleQuoteFinished = useCallback(() => {
    setStage('banner');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full bg-[var(--color-bg-deep)]">
        <AnimatePresence mode="wait">
          {stage === 'cover' ? (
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
              <AnimatePresence mode="wait">
                {stage === 'quote' ? (
                  <QuoteSection
                    key="quote"
                    active
                    onFinished={handleQuoteFinished}
                  />
                ) : (
                  <WeddingBanner key="banner" />
                )}
              </AnimatePresence>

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
