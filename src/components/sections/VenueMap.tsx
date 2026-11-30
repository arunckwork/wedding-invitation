import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';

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
  const { reception } = siteConfig;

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

      <div className="mt-5 w-full max-w-[540px] overflow-hidden rounded-xl border border-[rgba(230,198,124,0.35)] bg-[rgba(39,4,6,0.6)] shadow-[0_12px_32px_rgba(0,0,0,0.4)] sm:mt-6">
        <iframe
          src={reception.mapEmbedUrl}
          title={`${reception.mapHeading} — ${reception.venue}`}
          className="block h-[250px] w-full border-0 sm:h-[310px]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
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
