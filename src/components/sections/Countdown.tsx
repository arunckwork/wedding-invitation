import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { type SiteConfig } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';
import { useCountdown, type CountdownStatus } from '@/hooks/useCountdown';
import { downloadWeddingCalendar } from '@/lib/calendar';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const ANNOUNCE_THROTTLE_MS = 60_000;

function RollingDigit({ digit }: { digit: string }) {
  return (
    <span className="relative inline-flex h-[1.15em] w-[0.64em] items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={digit}
          initial={{ y: '75%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-75%', opacity: 0 }}
          transition={{ duration: 0.32, ease: EASE_OUT }}
          className="inline-block will-change-transform"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface CountdownUnitProps {
  value: number;
  label: string;
}

function CountdownUnit({ value, label }: CountdownUnitProps) {
  const digits = String(value).padStart(2, '0').split('');

  return (
    <div className="flex min-w-[3.4rem] flex-col items-center sm:min-w-[4.5rem]">
      <div className="flex items-center justify-center font-display text-[1.75rem] font-bold leading-none tracking-[0.02em] text-[var(--color-gold)] tabular-nums sm:text-[2.35rem]">
        {digits.map((digit, index) => (
          <RollingDigit key={`${label}-${index}`} digit={digit} />
        ))}
      </div>
      <span className="mt-2 font-serif text-[0.68rem] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] sm:text-[0.76rem]">
        {label}
      </span>
    </div>
  );
}

function CalendarIcon({ className }: { className?: string }) {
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
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function formatAnnouncement(
  countdown: SiteConfig['countdown'],
  status: CountdownStatus,
  days: number,
  hours: number,
  minutes: number
): string {
  if (status === 'today') return countdown.todayMessage;
  if (status === 'past') return countdown.pastMessage;
  return countdown.remainingAnnouncement(days, hours, minutes);
}

/**
 * Countdown & Add-to-calendar sub-section designed to sit inline within CeremonyInfo.
 */
export function Countdown() {
  const { config } = useLanguage();
  const { ceremony, countdown } = config;
  const { days, hours, minutes, seconds, status } = useCountdown(
    ceremony.dateTimeIso,
    ceremony.timeZone
  );

  const [announcement, setAnnouncement] = useState<string>(() =>
    formatAnnouncement(countdown, status, days, hours, minutes)
  );
  const lastAnnouncedAtRef = useRef<number>(Date.now());
  const lastStatusRef = useRef<CountdownStatus>(status);

  useEffect(() => {
    const now = Date.now();
    const statusChanged = lastStatusRef.current !== status;
    const throttleElapsed = now - lastAnnouncedAtRef.current >= ANNOUNCE_THROTTLE_MS;

    if (statusChanged || throttleElapsed) {
      lastStatusRef.current = status;
      lastAnnouncedAtRef.current = now;
      setAnnouncement(formatAnnouncement(countdown, status, days, hours, minutes));
    }
  }, [countdown, status, days, hours, minutes]);

  return (
    <motion.div
      id="countdown"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT }}
      className="mt-10 flex w-full flex-col items-center text-center sm:mt-12"
    >
      <h3 className="font-display text-[1.05rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)] sm:text-[1.25rem]">
        {countdown.heading}
      </h3>

      <p className="mt-2.5 font-serif text-[0.78rem] uppercase tracking-[0.18em] text-[var(--color-gold-soft)] sm:mt-3 sm:text-[0.88rem]">
        {countdown.subtitle}
      </p>

      {/* Polite, minute-throttled live region for assistive tech */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {status === 'counting' ? (
        <div
          aria-hidden="true"
          className="mt-6 flex items-center justify-center gap-2.5 sm:mt-7 sm:gap-5"
        >
          <CountdownUnit value={days} label={countdown.units.days} />
          <span
            aria-hidden="true"
            className="h-8 w-px bg-[var(--color-gold)] opacity-45 sm:h-10"
          />
          <CountdownUnit value={hours} label={countdown.units.hours} />
          <span
            aria-hidden="true"
            className="h-8 w-px bg-[var(--color-gold)] opacity-45 sm:h-10"
          />
          <CountdownUnit value={minutes} label={countdown.units.minutes} />
          <span
            aria-hidden="true"
            className="h-8 w-px bg-[var(--color-gold)] opacity-45 sm:h-10"
          />
          <CountdownUnit value={seconds} label={countdown.units.seconds} />
        </div>
      ) : (
        <p className="mt-6 font-display text-[1.5rem] font-bold tracking-[0.03em] text-[var(--color-gold)] sm:mt-7 sm:text-[1.9rem]">
          {status === 'today' ? countdown.todayMessage : countdown.pastMessage}
        </p>
      )}

      <div className="mt-7 sm:mt-8">
        <button
          type="button"
          onClick={() => downloadWeddingCalendar(config)}
          className="group inline-flex items-center gap-2.5 rounded-sm border border-[rgba(230,198,124,0.6)] bg-transparent px-5 py-2.5 font-serif text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-gold)] transition-colors duration-300 hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-text-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-card)] sm:px-6 sm:py-3 sm:text-[0.84rem]"
        >
          <CalendarIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
          <span>{countdown.addToCalendarLabel}</span>
        </button>
      </div>
    </motion.div>
  );
}
