import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function DirectionsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

/**
 * Reception venue Google Map & Get Directions sub-section inside CeremonyInfo.
 */
export function VenueMap() {
  const { config } = useLanguage();
  const { reception } = config;

  return (
    <motion.div
      id="venue-map"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT }}
      className="mt-10 flex w-full flex-col items-center text-center sm:mt-12"
    >
      <h3 className="font-display text-[1.05rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)] sm:text-[1.25rem]">
        {reception.mapHeading}
      </h3>

      <p className="mt-2.5 font-serif text-[0.95rem] text-[var(--color-text-primary)] sm:mt-3 sm:text-[1.05rem]">
        {reception.venue}
      </p>

      <div className="group relative mt-5 w-full max-w-[540px] rounded-xl border border-[rgba(230,198,124,0.4)] bg-[rgba(39,4,6,0.75)] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] sm:mt-6">
        <div className="relative overflow-hidden rounded-lg border border-[rgba(230,198,124,0.2)] bg-[#270406]">
          <iframe
            src={reception.mapEmbedUrl}
            title={`${reception.mapHeading} — ${reception.venue}`}
            className="block h-[250px] w-full border-0 transition-[filter] duration-500 [filter:invert(92%)_hue-rotate(155deg)_sepia(35%)_saturate(135%)_brightness(0.84)_contrast(1.06)] group-hover:[filter:invert(90%)_hue-rotate(155deg)_sepia(25%)_saturate(125%)_brightness(0.92)_contrast(1.04)] sm:h-[310px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          {/* Subtle crimson & gold vignette so the map blends into the card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-lg bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(39,4,6,0.55)_100%)] shadow-[inset_0_0_24px_rgba(39,4,6,0.65)] mix-blend-multiply"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-lg bg-[rgba(92,6,11,0.18)] mix-blend-color"
          />
        </div>
      </div>

      <div className="mt-6 sm:mt-7">
        <a
          href={reception.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 rounded-sm border border-[rgba(230,198,124,0.6)] bg-transparent px-5 py-2.5 font-serif text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-gold)] transition-colors duration-300 hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-text-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-card)] sm:px-6 sm:py-3 sm:text-[0.84rem]"
        >
          <DirectionsIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
          <span>{reception.directionsLabel}</span>
        </a>
      </div>
    </motion.div>
  );
}
