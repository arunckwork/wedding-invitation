import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface BackgroundMusicHandle {
  /** Unlocks the audio element synchronously during a user gesture */
  prime: () => void;
}

interface BackgroundMusicProps {
  src?: string;
  shouldPlay: boolean;
  visible: boolean;
  targetVolume?: number;
  fadeInMs?: number;
}

/**
 * Plays looping background music with a smooth volume fade-in and renders
 * a floating mute/unmute button in the bottom-right corner.
 */
export const BackgroundMusic = forwardRef<BackgroundMusicHandle, BackgroundMusicProps>(
  function BackgroundMusic(
    {
      src = '/audio/wedding-bg.mp3',
      shouldPlay,
      visible,
      targetVolume = 0.55,
      fadeInMs = 1200,
    },
    ref
  ) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const rafRef = useRef<number | null>(null);
    const hasStartedRef = useRef(false);
    const [isMuted, setIsMuted] = useState(false);

    useImperativeHandle(ref, () => ({
      prime() {
        const audio = audioRef.current;
        if (!audio || hasStartedRef.current) return;
        // Start silent playback synchronously on user click so browsers never block unmuting after the animation
        audio.muted = true;
        audio.volume = 0;
        audio.play().catch(() => {
          // Ignore if blocked; will retry when shouldPlay turns true
        });
      },
    }));

    const startFadeIn = (audio: HTMLAudioElement) => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      audio.volume = 0;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / fadeInMs, 1);
        // Gentle ease-out curve for natural fade-in
        const eased = 1 - Math.pow(1 - progress, 2);
        audio.volume = eased * targetVolume;

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(step);
    };

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio || !shouldPlay || hasStartedRef.current) return;

      hasStartedRef.current = true;
      audio.currentTime = 0;
      audio.muted = isMuted;
      audio.volume = 0;

      if (!audio.paused) {
        startFadeIn(audio);
        return;
      }

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            startFadeIn(audio);
          })
          .catch(() => {
            // Autoplay blocked by browser; user can start playback via floating button
            setIsMuted(true);
          });
      } else {
        startFadeIn(audio);
      }
    }, [shouldPlay]);

    useEffect(() => {
      return () => {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
        }
      };
    }, []);

    const handleToggleMute = () => {
      const audio = audioRef.current;
      if (!audio) return;

      const nextMuted = !isMuted;
      setIsMuted(nextMuted);
      audio.muted = nextMuted;

      if (!nextMuted && audio.paused) {
        audio
          .play()
          .then(() => {
            if (audio.volume === 0) {
              startFadeIn(audio);
            }
          })
          .catch(() => {});
      } else if (!nextMuted && audio.volume === 0) {
        startFadeIn(audio);
      }
    };

    return (
      <>
        <audio ref={audioRef} src={src} loop preload="auto" />

        <AnimatePresence>
          {visible && (
            <motion.button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
              aria-pressed={isMuted}
              title={isMuted ? 'Unmute music' : 'Mute music'}
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(230,198,124,0.45)] bg-[linear-gradient(135deg,#4f0408_0%,#7a080e_58%,#3c0306_100%)] text-[var(--color-gold)] shadow-[0_8px_24px_rgba(0,0,0,0.55),0_0_18px_rgba(230,198,124,0.22)] transition-shadow duration-300 hover:border-[rgba(243,215,148,0.75)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.65),0_0_24px_rgba(230,198,124,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-deep)] sm:bottom-7 sm:right-7"
            >
              <svg
                viewBox="0 0 24 24"
                className={`h-5 w-5 transition-opacity duration-200 ${isMuted ? 'opacity-60' : 'opacity-100'}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 18V5l10-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="16" cy="16" r="3" />
                {isMuted && <line x1="3" y1="3" x2="21" y2="21" strokeWidth="2" />}
              </svg>
            </motion.button>
          )}
        </AnimatePresence>
      </>
    );
  }
);
