import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { SparkleField } from '@/components/ui/SparkleField';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Full-viewport wedding invitation banner displaying "THE WEDDING OF"
 * and the couple's names in calligraphic script over deep velvet crimson.
 */
export function WeddingBanner() {
  const { couple } = siteConfig;

  return (
    <motion.section
      id="banner"
      aria-label="Wedding Invitation Banner"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.25, ease: EASE_OUT }}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 py-16 text-center sm:px-8"
    >
      {/* Rich velvety crimson radial backdrop matching the banner aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(92,8,13,0.58)_0%,rgba(52,5,8,0.4)_52%,rgba(28,3,4,0)_100%)]"
      />

      {/* Subtle twinkling stars in the outer atmosphere */}
      <SparkleField />

      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT }}
          className="mb-12 font-serif text-[0.82rem] font-normal uppercase tracking-[0.34em] text-[var(--color-gold)] opacity-90 sm:mb-16 sm:text-[0.98rem]"
        >
          The Wedding Of
        </motion.p>

        {/* Couple Names */}
        <h1 className="m-0 flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.38, ease: EASE_OUT }}
            className="block px-4 font-script text-[4.5rem] font-normal leading-[1.08] text-[var(--color-gold)] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-[6rem] md:text-[7rem]"
          >
            {couple.partnerOne}
          </motion.span>

          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.56, ease: EASE_OUT }}
            className="my-3 block font-display text-[2.1rem] font-normal leading-none text-[var(--color-gold)] drop-shadow-[0_2px_16px_rgba(0,0,0,0.4)] sm:my-5 sm:text-[2.65rem]"
          >
            &amp;
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.72, ease: EASE_OUT }}
            className="block px-4 font-script text-[4.5rem] font-normal leading-[1.12] text-[var(--color-gold)] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-[6rem] md:text-[7rem]"
          >
            {couple.partnerTwo}
          </motion.span>
        </h1>
      </div>
    </motion.section>
  );
}
