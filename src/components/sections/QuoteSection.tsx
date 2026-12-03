import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { SparkleField } from '@/components/ui/SparkleField';

interface QuoteSectionProps {
  /** Whether the section has been revealed and should run its typing animation */
  active?: boolean;
  /** Invoked 3 seconds after the quote completes typing so the next section can fade in */
  onFinished?: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const START_DELAY_MS = 450;
const CHAR_INTERVAL_MS = 68;
const WORD_PAUSE_MS = 160;
const HOLD_AFTER_COMPLETE_MS = 3000;

function splitGraphemes(text: string, lang: string): string[] {
  const SegmenterCtor = (Intl as unknown as { Segmenter?: new (locale: string, opts: { granularity: 'grapheme' }) => { segment: (input: string) => Iterable<{ segment: string }> } }).Segmenter;
  if (typeof SegmenterCtor === 'function') {
    const segmenter = new SegmenterCtor(lang, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * Opening section of the invitation letter featuring Che Guevara's quote
 * revealed letter-by-letter with a typewriter animation.
 */
export function QuoteSection({ active = true, onFinished }: QuoteSectionProps) {
  const { config, language } = useLanguage();
  const { quote } = config;
  const shouldReduceMotion = useReducedMotion();
  const fullText = `“${quote.text}”`;
  const graphemes = useMemo(() => splitGraphemes(fullText, language), [fullText, language]);

  const [visibleCount, setVisibleCount] = useState<number>(() =>
    shouldReduceMotion ? graphemes.length : 0
  );

  useEffect(() => {
    if (!active) return;

    if (shouldReduceMotion) {
      setVisibleCount(graphemes.length);
      return;
    }

    setVisibleCount(0);
    let timerId: number | undefined;
    let currentIndex = 0;

    const scheduleNext = (delayMs: number) => {
      timerId = window.setTimeout(() => {
        currentIndex += 1;
        setVisibleCount(currentIndex);

        if (currentIndex < graphemes.length) {
          const justTyped = graphemes[currentIndex - 1];
          const nextDelay =
            justTyped === ' ' ? CHAR_INTERVAL_MS + WORD_PAUSE_MS : CHAR_INTERVAL_MS;
          scheduleNext(nextDelay);
        }
      }, delayMs);
    };

    scheduleNext(START_DELAY_MS);

    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [active, graphemes, shouldReduceMotion]);

  const isComplete = visibleCount >= graphemes.length;
  const typedText = graphemes.slice(0, visibleCount).join('');
  const remainingText = graphemes.slice(visibleCount).join('');

  useEffect(() => {
    if (!active || !isComplete || !onFinished) return;

    const finishTimer = window.setTimeout(() => {
      onFinished();
    }, HOLD_AFTER_COMPLETE_MS);

    return () => window.clearTimeout(finishTimer);
  }, [active, isComplete, onFinished]);

  return (
    <motion.section
      id="quote"
      aria-label={quote.ariaLabel}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.15, ease: EASE_OUT }}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 py-20 sm:px-8"
    >
      {/* Subtle ambient crimson glow behind the quote */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(139,12,19,0.28)_0%,rgba(45,8,10,0)_70%)] blur-2xl sm:h-[540px] sm:w-[620px]"
      />

      {/* Ambient falling gold & ivory sparkles */}
      <SparkleField />

      <motion.figure
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
        className="relative z-10 mx-auto flex max-w-[700px] flex-col items-center text-center"
      >
        {/* Ornamental Star Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT }}
          className="mb-8 flex items-center justify-center gap-3 sm:mb-10"
          aria-hidden="true"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[var(--color-gold-soft)] opacity-60 sm:w-14" />
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 text-[var(--color-gold)] opacity-90"
            fill="currentColor"
          >
            <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
          </svg>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[var(--color-gold-soft)] opacity-60 sm:w-14" />
        </motion.div>

        {/* Letter-by-letter Typed Quote */}
        <blockquote
          aria-label={`"${quote.text}" — ${quote.author}, ${quote.source}`}
          className="relative m-0"
        >
          <p className="font-display text-[1.55rem] font-normal italic leading-[1.6] tracking-[0.015em] text-[var(--color-gold)] drop-shadow-[0_2px_18px_rgba(230,198,124,0.14)] sm:text-[2.05rem] sm:leading-[1.55] md:text-[2.35rem]">
            <span>{typedText}</span>

            {/* Zero-width caret anchor prevents line-wrap jitter while typing */}
            {!shouldReduceMotion && !isComplete && (
              <span
                aria-hidden="true"
                className="relative inline-block w-0 align-baseline"
              >
                <motion.span
                  animate={{ opacity: [1, 0.15, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-[0.82em] left-[2px] inline-block h-[1em] w-[2px] rounded-full bg-[var(--color-gold)] shadow-[0_0_8px_rgba(230,198,124,0.65)]"
                />
              </span>
            )}

            {/* Invisible remainder locks final text height & line breaks from frame 0 */}
            <span aria-hidden="true" className="select-none opacity-0">
              {remainingText}
            </span>
          </p>

          {/* Vertical glare pass across the letterforms once typing completes */}
          {isComplete && !shouldReduceMotion && (
            <motion.p
              aria-hidden="true"
              initial={{ backgroundPosition: '100% 0%', opacity: 0 }}
              animate={{ backgroundPosition: '0% 0%', opacity: [0, 1, 1, 0] }}
              transition={{
                backgroundPosition: {
                  duration: 1.55,
                  delay: 0.12,
                  ease: [0.25, 0.1, 0.25, 1],
                },
                opacity: {
                  duration: 1.55,
                  delay: 0.12,
                  times: [0, 0.12, 0.88, 1],
                  ease: 'easeInOut',
                },
              }}
              style={{
                backgroundImage:
                  'linear-gradient(90deg, transparent 0%, transparent 38%, rgba(255, 250, 232, 0.92) 50%, transparent 62%, transparent 100%)',
                backgroundSize: '250% 100%',
              }}
              className="pointer-events-none absolute inset-0 select-none bg-clip-text font-display text-[1.55rem] font-normal italic leading-[1.6] tracking-[0.015em] text-transparent drop-shadow-[0_0_12px_rgba(255,248,220,0.45)] sm:text-[2.05rem] sm:leading-[1.55] md:text-[2.35rem]"
            >
              {fullText}
            </motion.p>
          )}
        </blockquote>

        {/* Attribution — fades in smoothly once the quote finishes typing */}
        <motion.figcaption
          initial={false}
          animate={
            isComplete
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 10 }
          }
          transition={{ duration: 0.85, ease: EASE_OUT }}
          className="mt-8 flex flex-col items-center sm:mt-10"
        >
          <div
            aria-hidden="true"
            className="mb-5 flex items-center justify-center gap-3"
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--color-gold-soft)] opacity-55 sm:w-12" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-gold)] opacity-80" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[var(--color-gold-soft)] opacity-55 sm:w-12" />
          </div>

          <cite className="not-italic font-serif text-[1.15rem] font-medium tracking-[0.08em] text-[var(--color-text-primary)] sm:text-[1.28rem]">
            {quote.author}
          </cite>
          <span className="mt-1 font-serif text-[0.98rem] italic tracking-[0.04em] text-[var(--color-text-secondary)] sm:text-[1.08rem]">
            {quote.source}
          </span>
        </motion.figcaption>
      </motion.figure>
    </motion.section>
  );
}
