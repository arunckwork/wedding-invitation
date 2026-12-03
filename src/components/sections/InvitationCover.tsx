import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { SparkleField } from '@/components/ui/SparkleField';
import { ExplodingImage, type ExplodePhase } from '@/components/ui/ExplodingImage';
import { GoldDust, type DustOriginRect } from '@/components/ui/GoldDust';

export const ANIMATION = {
  // Duration in ms for the initial button squish and ripple
  buttonPressMs: 250,
  // Delay in ms before the botanicals begin slowly zooming in towards center
  awakenStartMs: 100,
  // Delay in ms when the botanicals scatter into tiles and gold dust mid-zoom
  explodeStartMs: 1050,
  // Delay in ms when the card begins its short recoil and upward exit
  exitStartMs: 1550,
  // Duration in sec of the card's recoil + upward ease-out exit
  exitDurationSec: 1.55,
  // Delay in ms when onOpened() is invoked to transition to the next section
  completeMs: 3150,
  // Duration in ms for the reduced-motion crossfade fallback
  reducedMotionMs: 400,
  // Tile grid columns/rows on desktop (>= 640px)
  desktopGrid: 14,
  // Tile grid columns/rows on mobile (< 640px)
  mobileGrid: 9,
  // Starting blur in px during the awaken pop (sharpens to 1px)
  awakenStartBlurPx: 6,
  // Ending blur in px as exploded tiles travel outward
  explodeEndBlurPx: 4,
  // Minimum tile explosion travel distance in px
  minDistancePx: 80,
  // Maximum tile explosion travel distance in px
  maxDistancePx: 320,
  // Primary warm gold color for dust sparkles and glow
  goldColor: '#E6BE6E',
  // Secondary silver-white color for dust sparkles
  silverColor: '#CFC7C0',
  // Number of 4-point sparkle dust particles spawned on desktop
  desktopDustCount: 48,
  // Number of 4-point sparkle dust particles spawned on mobile
  mobileDustCount: 40,
} as const;

interface InvitationCoverProps {
  onOpen?: () => void;
  onOpened?: () => void;
  onOpenStart?: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Full-viewport wedding invitation cover card matching the royal crimson & gold aesthetic.
 */
export function InvitationCover({ onOpen, onOpened, onOpenStart }: InvitationCoverProps) {
  const { config, language } = useLanguage();
  const { couple, date, cover } = config;
  const isMalayalam = language === 'ml';
  const shouldReduceMotion = useReducedMotion();

  const [isOpening, setIsOpening] = useState(false);
  const [artPhase, setArtPhase] = useState<ExplodePhase>('idle');
  const [explodeTriggered, setExplodeTriggered] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isReducedFading, setIsReducedFading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [dustOrigins, setDustOrigins] = useState<DustOriginRect[]>([]);

  const topArtWrapperRef = useRef<HTMLDivElement | null>(null);
  const bottomArtWrapperRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  // Track viewport width for responsive grid size (9x9 mobile, 14x14 desktop)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Clear scheduled animation timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const notifyOpened = useCallback(() => {
    if (onOpened) {
      onOpened();
    } else {
      onOpen?.();
    }
  }, [onOpen, onOpened]);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpenStart?.();

    if (shouldReduceMotion) {
      setIsReducedFading(true);
      const t = window.setTimeout(() => {
        notifyOpened();
      }, ANIMATION.reducedMotionMs);
      timersRef.current.push(t);
      return;
    }

    // 1. Slow zoom-in towards center with slight blur (0.1s - 0.95s)
    timersRef.current.push(
      window.setTimeout(() => {
        setArtPhase('awaken');
      }, ANIMATION.awakenStartMs)
    );

    // 2. Scatter into tiles + Gold Dust (0.95s)
    timersRef.current.push(
      window.setTimeout(() => {
        const origins: DustOriginRect[] = [];
        const topRect = topArtWrapperRef.current?.getBoundingClientRect();
        const bottomRect = bottomArtWrapperRef.current?.getBoundingClientRect();
        if (topRect) {
          origins.push({
            left: topRect.left,
            top: topRect.top,
            width: topRect.width,
            height: topRect.height,
            direction: 'up',
          });
        }
        if (bottomRect) {
          origins.push({
            left: bottomRect.left,
            top: bottomRect.top,
            width: bottomRect.width,
            height: bottomRect.height,
            direction: 'down',
          });
        }
        setDustOrigins(origins);
        setArtPhase('explode');
        setExplodeTriggered(true);
      }, ANIMATION.explodeStartMs)
    );

    // 3. Card short recoil + ease-out upwards (1.45s - 2.35s)
    timersRef.current.push(
      window.setTimeout(() => {
        setIsExiting(true);
      }, ANIMATION.exitStartMs)
    );

    // 4. Complete (~2.4s)
    timersRef.current.push(
      window.setTimeout(() => {
        notifyOpened();
      }, ANIMATION.completeMs)
    );
  };

  const gridSize = isMobile ? ANIMATION.mobileGrid : ANIMATION.desktopGrid;
  const dustCount = isMobile ? ANIMATION.mobileDustCount : ANIMATION.desktopDustCount;
  const isContentDimmed = isOpening && !isExiting && !isReducedFading;
  const exitTravelY =
    typeof window !== 'undefined' ? -(window.innerHeight + 160) : -1100;

  return (
    <section
      id="cover"
      aria-label={cover.ariaLabel}
      aria-busy={isOpening}
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[var(--color-bg-deep)] px-4 py-10 sm:px-8"
    >
      {/* Subtle ambient crimson glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,12,19,0.32)_0%,rgba(45,8,10,0)_70%)] blur-2xl sm:h-[580px] sm:w-[640px]"
      />

      {/* Twinkling four-pointed stars in outer margin */}
      <SparkleField />

      {/* 4-point gold & silver dust burst alongside exploding botanicals */}
      <GoldDust
        active={explodeTriggered && !isReducedFading}
        origins={dustOrigins}
        count={dustCount}
        goldColor={ANIMATION.goldColor}
        silverColor={ANIMATION.silverColor}
      />

      {/* Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={
          isReducedFading
            ? { opacity: 0, y: 0, scale: 1 }
            : isExiting
              ? {
                  opacity: 1,
                  y: [0, 28, exitTravelY],
                  scale: [1, 0.985, 1],
                }
              : { opacity: 1, y: 0, scale: 1 }
        }
        transition={
          isReducedFading
            ? { duration: ANIMATION.reducedMotionMs / 1000, ease: 'easeOut' }
            : isExiting
              ? {
                  duration: ANIMATION.exitDurationSec,
                  times: [0, 0.26, 1],
                  ease: [
                    [0.37, 0, 0.63, 1],
                    [0.16, 1, 0.3, 1],
                  ],
                }
              : { duration: 0.85, ease: EASE_OUT }
        }
        className="relative w-full max-w-[358px] overflow-hidden rounded-[8px] border border-[rgba(230,198,124,0.16)] bg-[linear-gradient(135deg,#4f0408_0%,#7a080e_46%,#5c050a_76%,#3c0306_100%)] px-6 py-9 text-center shadow-[0_24px_64px_rgba(0,0,0,0.68),0_0_80px_rgba(122,8,14,0.32)] sm:max-w-[540px] sm:px-12 sm:py-11"
      >
        {/* Top botanical line-art wreath */}
        <div
          ref={topArtWrapperRef}
          className="pointer-events-none absolute left-1/2 top-0 w-[88%] -translate-x-1/2 -translate-y-1/2 select-none"
        >
          <ExplodingImage
            src="/images/floral-wreath.webp"
            cols={gridSize}
            rows={gridSize}
            trigger={explodeTriggered}
            direction="up"
            phase={artPhase}
            className="block h-auto w-full"
          />
        </div>

        {/* Bottom botanical line-art wreath */}
        <div
          ref={bottomArtWrapperRef}
          className="pointer-events-none absolute bottom-0 left-1/2 w-[88%] -translate-x-1/2 translate-y-1/2 select-none"
        >
          <ExplodingImage
            src="/images/floral-wreath.webp"
            cols={gridSize}
            rows={gridSize}
            trigger={explodeTriggered}
            direction="down"
            phase={artPhase}
            flipped
            className="block h-auto w-full"
          />
        </div>

        {/* Card Content */}
        <motion.div
          animate={
            isContentDimmed
              ? { opacity: 0.72, scale: 1 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="relative z-10 flex flex-col items-center"
        >
          {/* Top Gold Heart Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              isOpening && !shouldReduceMotion
                ? { opacity: 1, scale: [1, 1.22, 1] }
                : { opacity: 1, scale: 1 }
            }
            transition={
              isOpening && !shouldReduceMotion
                ? { duration: 0.35, ease: 'easeOut' }
                : { duration: 0.6, delay: 0.15, ease: EASE_OUT }
            }
            className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#f3d794_0%,#dfb86d_58%,#c4994d_100%)] shadow-[0_0_24px_rgba(230,198,124,0.32)] sm:mb-5 sm:h-[52px] sm:w-[52px]"
          >
            <motion.svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-[#320507] sm:h-[22px] sm:w-[22px]"
              aria-hidden="true"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </motion.svg>
          </motion.div>

          {/* Couple Names */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT }}
            className="flex flex-col items-center leading-tight"
          >
            <h1
              className={`font-cover-display font-normal text-[var(--color-gold)] ${
                isMalayalam
                  ? 'text-[2.35rem] leading-[1.3] sm:text-[2.95rem]'
                  : 'text-[3.15rem] leading-[1.15] tracking-[0.01em] sm:text-[3.75rem]'
              }`}
            >
              <span className="block">{couple.partnerOne}</span>
              <span className="my-1 block font-cover-serif text-base font-normal italic text-[var(--color-gold-soft)] sm:text-lg">
                &amp;
              </span>
              <span className="block">{couple.partnerTwo}</span>
            </h1>
          </motion.div>

          {/* Ornamental Divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.7 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.35, ease: EASE_OUT }}
            className="my-4 flex items-center justify-center gap-3 sm:my-4"
            aria-hidden="true"
          >
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[var(--color-gold-soft)] opacity-70 sm:w-12" />
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-[var(--color-gold)] opacity-85"
              fill="currentColor"
            >
              <path d="M12 6.5c-1.1-1.7-3.4-2-4.8-.6-1.4 1.4-1.2 3.8.5 5.4L12 15.5l4.3-4.2c1.7-1.6 1.9-4 .5-5.4-1.4-1.4-3.7-1.1-4.8.6z" />
            </svg>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[var(--color-gold-soft)] opacity-70 sm:w-12" />
          </motion.div>

          {/* Wedding Date */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: EASE_OUT }}
            className="font-display text-[1rem] font-normal tracking-[0.06em] text-[var(--color-gold)] sm:text-[1.1rem]"
          >
            <time dateTime={date.iso}>{date.display}</time>
          </motion.p>

          {/* Invitation Line */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE_OUT }}
            className="mt-4 font-serif text-[1rem] italic tracking-[0.04em] text-[var(--color-text-secondary)] sm:mt-5 sm:text-[1.08rem]"
          >
            {cover.invitationLine}
          </motion.p>

          {/* Open Pill Button */}
          <div className="relative mt-5 inline-flex items-center justify-center sm:mt-6">
            {/* Soft gold radial ripple on click */}
            {isOpening && !shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.5, opacity: 0.75 }}
                animate={{ scale: 2.3, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(243,215,148,0.65)_0%,rgba(230,190,110,0)_70%)]"
              />
            )}

            <motion.button
              type="button"
              onClick={handleOpenClick}
              disabled={isOpening}
              initial={{ opacity: 0, y: 10 }}
              animate={
                isOpening && !shouldReduceMotion
                  ? { opacity: 1, y: 0, scale: [1, 0.95, 1.04, 1] }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={
                isOpening && !shouldReduceMotion
                  ? { duration: ANIMATION.buttonPressMs / 1000, ease: 'easeOut' }
                  : { duration: 0.6, delay: 0.58, ease: EASE_OUT }
              }
              whileHover={isOpening ? undefined : { scale: 1.03 }}
              whileTap={isOpening ? undefined : { scale: 0.97 }}
              className="relative inline-flex min-w-[126px] items-center justify-center overflow-hidden rounded-full border border-[#fbe9bc]/85 bg-[linear-gradient(135deg,#f0d490_0%,#dcb76c_55%,#c99e4e_100%)] px-8 py-2.5 font-cover-serif text-[1rem] font-medium tracking-[0.06em] text-[var(--color-text-dark)] shadow-[0_0_0_3px_rgba(84,5,9,0.95),0_0_0_4px_rgba(230,198,124,0.65),0_0_26px_rgba(230,198,124,0.32)] transition-shadow duration-300 hover:shadow-[0_0_0_3px_rgba(84,5,9,0.95),0_0_0_4px_rgba(243,215,148,0.85),0_0_34px_rgba(230,198,124,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#5c060b] disabled:cursor-default sm:min-w-[134px] sm:py-2.5 sm:text-[1.05rem]"
            >
              {/* Shimmering flash moving left to right */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent_0%,rgba(255,252,235,0.68)_50%,transparent_100%)]"
                initial={{ x: '-140%' }}
                animate={{ x: '280%' }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                  ease: 'easeInOut',
                }}
              />
              <span className="relative z-10">{cover.openLabel}</span>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
