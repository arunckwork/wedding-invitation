import { motion } from 'framer-motion';
import { type FamilyParents } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';
import { Countdown } from '@/components/sections/Countdown';
import { VenueMap } from '@/components/sections/VenueMap';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Top-left ornate gold corner paisley/scrollwork flourish with trailing dots,
 * symmetrical along the 45-degree diagonal.
 * Border axis sits at x=24, y=24 in the 120x120 viewBox so lines align seamlessly.
 */
function CornerOrnament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g fill="currentColor">
        {/* Outer corner pointed leaf */}
        <path d="M12 12C19 10 25 14 27 21C20 23 14 19 12 12Z" />

        {/* Inner diagonal pointed leaf */}
        <path d="M77 77C68 75 60 68 57 59C66 61 75 68 77 77Z" />

        {/* Central heart-shaped double-curved paisley frame */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 24C33 16 45 17 51 26C56 34 54 44 49 52C41 55 32 54 26 49C17 43 16 32 24 24ZM27.5 27.5C21.5 33 22 41 28.5 46C33.5 50 40.5 51 46.5 48.5C51 42 52 34 48 28.5C43 21.5 34 21.5 27.5 27.5Z"
        />

        {/* Inner hollow teardrop gem inside the heart */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M33.5 33.5C38 31 44 33.5 45.5 39C46.5 43 44 46.5 40 46.5C35 46.5 31.5 41.5 33.5 33.5ZM37 37C36 40.5 38 43 40.5 43C42.5 43 43.5 41 42.5 38.5C41.5 36 39 35.5 37 37Z"
        />

        {/* Upper 3-petal palmette inside heart lobe */}
        <path d="M39.5 30C40.5 26.5 42.5 25 44 25.5C44 27.5 42 29.5 39.5 30Z" />
        <path d="M42.5 31C44.5 28 47 27.5 48 28.5C47 30.5 44.5 31.5 42.5 31Z" />
        <path d="M36.5 29.5C36 26.5 37.5 24.5 39 24.5C39.5 26.5 38 28.5 36.5 29.5Z" />

        {/* Left 3-petal palmette inside heart lobe */}
        <path d="M30 39.5C26.5 40.5 25 42.5 25.5 44C27.5 44 29.5 42 30 39.5Z" />
        <path d="M31 42.5C28 44.5 27.5 47 28.5 48C30.5 47 31.5 44.5 31 42.5Z" />
        <path d="M29.5 36.5C26.5 36 24.5 37.5 24.5 39C26.5 39.5 28.5 38 29.5 36.5Z" />

        {/* Two hollow outline leaves flanking the heart */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M54 11C60 15.5 61 23 56.5 28.5C50.5 24.5 49.5 16.5 54 11ZM54.5 16C52.5 19.5 53 23 55.5 25C57.5 22.5 57.5 18.5 54.5 16Z"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M11 54C15.5 60 23 61 28.5 56.5C24.5 50.5 16.5 49.5 11 54ZM16 54.5C19.5 52.5 23 53 25 55.5C22.5 57.5 18.5 57.5 16 54.5Z"
        />

        {/* Upper sweeping arabesque scroll along top edge */}
        <path d="M55 54C57 40 63 26 73.5 21.5C82 18 89 23.5 87.5 31C86 38 79 42 73 39.5C76.5 38.5 81 35.5 82 30C83 24.5 78.5 21 72 24.5C63.5 29 60 42 58 56Z" />
        {/* Upper inner spiral curl */}
        <path d="M62 47C65.5 41.5 72 41.5 75 45.5C77 49 75 53 70.5 53C68 53 67 51 68.5 49C69.5 50 71.5 49.5 71.5 47.5C71.5 45.5 68 44.5 65 47.5C63 49.5 62 53 62 55.5Z" />
        {/* Upper 3-petal fan inside scroll */}
        <path d="M75 33.5C75 30 77 28 78.5 28C78.5 30.5 77 32.5 75 33.5Z" />
        <path d="M77.5 34.5C78.5 31.5 80.5 30.5 81.5 31.5C80.5 33.5 79 34.5 77.5 34.5Z" />
        <path d="M72.5 33.5C71.5 30.5 72.5 28 74 27.5C74.5 29.5 74 31.5 72.5 33.5Z" />

        {/* Left sweeping arabesque scroll along left edge (symmetrical) */}
        <path d="M54 55C40 57 26 63 21.5 73.5C18 82 23.5 89 31 87.5C38 86 42 79 39.5 73C38.5 76.5 35.5 81 30 82C24.5 83 21 78.5 24.5 72C29 63.5 42 60 56 58Z" />
        {/* Left inner spiral curl */}
        <path d="M47 62C41.5 65.5 41.5 72 45.5 75C49 77 53 75 53 70.5C53 68 51 67 49 68.5C50 69.5 49.5 71.5 47.5 71.5C45.5 71.5 44.5 68 47.5 65C49.5 63 53 62 55.5 62Z" />
        {/* Left 3-petal fan inside scroll */}
        <path d="M33.5 75C30 75 28 77 28 78.5C30.5 78.5 32.5 77 33.5 75Z" />
        <path d="M34.5 77.5C31.5 78.5 30.5 80.5 31.5 81.5C33.5 80.5 34.5 79 34.5 77.5Z" />
        <path d="M33.5 72.5C30.5 71.5 28 72.5 27.5 74C29.5 74.5 31.5 74 33.5 72.5Z" />

        {/* Trailing dots along top border axis (y=24) */}
        <circle cx="96" cy="24" r="3" />
        <circle cx="108" cy="24" r="1.9" />

        {/* Trailing dots along left border axis (x=24) */}
        <circle cx="24" cy="96" r="3" />
        <circle cx="24" cy="108" r="1.9" />
      </g>
    </svg>
  );
}

/**
 * Symmetrical arabesque divider emblem with hollow center diamond,
 * flanking leaves, heart-scrolls, and large-to-small flanking dots.
 */
function BorderEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g fill="currentColor">
        {/* Hollow 4-point diamond star in the center */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M110 5L117 17L129 22L117 27L110 39L103 27L91 22L103 17L110 5ZM110 13L106 20L99 22L106 24L110 31L114 24L121 22L114 20L110 13Z"
        />

        {/* Left flanking leaf pair */}
        <path d="M98 18C93 13 88 12 85 14C88 17 93 19 98 18Z" />
        <path d="M98 26C93 31 88 32 85 30C88 27 93 25 98 26Z" />

        {/* Right flanking leaf pair */}
        <path d="M122 18C127 13 132 12 135 14C132 17 127 19 122 18Z" />
        <path d="M122 26C127 31 132 32 135 30C132 27 127 25 122 26Z" />

        {/* Left heart-scroll arabesque */}
        <path d="M89 19C86 12 79 9 71 12C64 15 60 21 51 22C60 23 64 29 71 32C79 35 86 32 89 25C86 24 83 25 82 28C80 30 75 31 71 28C67 25 63 23 59 22C63 21 67 19 71 16C75 13 80 14 82 16C83 19 86 20 89 19Z" />
        {/* Left outer tip barbs */}
        <path d="M53 22C49 20 47 18 46 15C48 18 51 20 55 21Z" />
        <path d="M53 22C49 24 47 26 46 29C48 26 51 24 55 23Z" />

        {/* Right heart-scroll arabesque */}
        <path d="M131 19C134 12 141 9 149 12C156 15 160 21 169 22C160 23 156 29 149 32C141 35 134 32 131 25C134 24 137 25 138 28C140 30 145 31 149 28C153 25 157 23 161 22C157 21 153 19 149 16C145 13 140 14 138 16C137 19 134 20 131 19Z" />
        {/* Right outer tip barbs */}
        <path d="M167 22C171 20 173 18 174 15C172 18 169 20 165 21Z" />
        <path d="M167 22C171 24 173 26 174 29C172 26 169 24 165 23Z" />

        {/* Flanking dots: large inner, small outer */}
        <circle cx="34" cy="22" r="3.1" />
        <circle cx="22" cy="22" r="1.9" />
        <circle cx="186" cy="22" r="3.1" />
        <circle cx="198" cy="22" r="1.9" />
      </g>
    </svg>
  );
}

function ParentsBlock({ parents }: { parents: FamilyParents }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="font-serif text-[0.8rem] tracking-[0.06em] text-[var(--color-text-secondary)] sm:text-[0.9rem]">
        {parents.prefix}
      </span>
      <span className="mt-1 font-serif text-[1.05rem] font-normal leading-snug text-[var(--color-text-primary)] sm:text-[1.25rem]">
        {parents.father}
      </span>
      <span className="mt-0.5 font-serif text-[1.05rem] font-normal leading-snug text-[var(--color-text-primary)] sm:text-[1.25rem]">
        {parents.mother}
      </span>
    </div>
  );
}

interface DateLockupProps {
  dayOfWeek: string;
  day: string;
  month: string;
  year: string;
  className?: string;
}

/**
 * Displays the day-of-week, day number, month, and year in the signature gold lockup.
 */
function DateLockup({ dayOfWeek, day, month, year, className = '' }: DateLockupProps) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="flex items-center justify-center gap-4 sm:gap-5">
        <span className="font-serif text-[0.78rem] uppercase tracking-[0.18em] text-[var(--color-text-primary)] sm:text-[0.9rem]">
          {dayOfWeek}
        </span>
        <span
          aria-hidden="true"
          className="h-5 w-px bg-[var(--color-gold)] opacity-55"
        />
        <span className="font-display text-[1.9rem] font-normal leading-none text-[var(--color-gold)] sm:text-[2.25rem]">
          {day}
        </span>
        <span
          aria-hidden="true"
          className="h-5 w-px bg-[var(--color-gold)] opacity-55"
        />
        <span className="font-serif text-[0.78rem] uppercase tracking-[0.18em] text-[var(--color-text-primary)] sm:text-[0.9rem]">
          {month}
        </span>
      </div>
      <span className="mt-3 font-serif text-[1.05rem] tracking-[0.14em] text-[var(--color-gold-soft)] sm:text-[1.15rem]">
        {year}
      </span>
    </div>
  );
}

/**
 * Ceremony Info section framed with an ornate gold border over deep velvet crimson.
 */
export function CeremonyInfo() {
  const { config, language } = useLanguage();
  const { couple, date, ceremony, reception } = config;
  const isMalayalam = language === 'ml';

  return (
    <section
      id="ceremony-info"
      aria-label={ceremony.ariaLabel}
      className="relative flex min-h-svh w-full items-center justify-center py-12 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.0, ease: EASE_OUT }}
        className="relative -mx-3 w-[calc(100%+1.5rem)] max-w-[740px] overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,#4c060a_0%,#380407_55%,#270406_100%)] p-0 sm:mx-auto sm:w-full sm:rounded-[6px] sm:p-7 sm:shadow-[0_24px_64px_rgba(0,0,0,0.6),0_0_80px_rgba(92,6,11,0.28)]"
      >
        {/* Ornate Gold Frame Overlay (unclipped perimeter segments) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative px-7 py-14 sm:px-14 sm:py-16"
        >
          {/* Four symmetrical corner flourishes */}
          <CornerOrnament className="absolute left-0 top-0 h-[70px] w-[70px] text-[var(--color-gold)] sm:h-[90px] sm:w-[90px]" />
          <CornerOrnament className="absolute right-0 top-0 h-[70px] w-[70px] -scale-x-100 text-[var(--color-gold)] sm:h-[90px] sm:w-[90px]" />
          <CornerOrnament className="absolute bottom-0 left-0 h-[70px] w-[70px] -scale-y-100 text-[var(--color-gold)] sm:h-[90px] sm:w-[90px]" />
          <CornerOrnament className="absolute bottom-0 right-0 h-[70px] w-[70px] -scale-x-100 -scale-y-100 text-[var(--color-gold)] sm:h-[90px] sm:w-[90px]" />

          {/* Top border line with center ornament (aligned to y=24 of 120px corner = 14px / 18px) */}
          <div className="absolute left-[70px] right-[70px] top-[14px] flex -translate-y-1/2 items-center gap-1.5 sm:left-[90px] sm:right-[90px] sm:top-[18px] sm:gap-2">
            <span className="h-[1.5px] flex-1 bg-[rgba(230,198,124,0.65)]" />
            <BorderEmblem className="h-7 w-32 shrink-0 text-[var(--color-gold)] sm:h-8 sm:w-40" />
            <span className="h-[1.5px] flex-1 bg-[rgba(230,198,124,0.65)]" />
          </div>

          {/* Bottom border line with center ornament (aligned to bottom 14px / 18px) */}
          <div className="absolute bottom-[14px] left-[70px] right-[70px] flex translate-y-1/2 items-center gap-1.5 sm:bottom-[18px] sm:left-[90px] sm:right-[90px] sm:gap-2">
            <span className="h-[1.5px] flex-1 bg-[rgba(230,198,124,0.65)]" />
            <BorderEmblem className="h-7 w-32 shrink-0 -scale-y-100 text-[var(--color-gold)] sm:h-8 sm:w-40" />
            <span className="h-[1.5px] flex-1 bg-[rgba(230,198,124,0.65)]" />
          </div>

          {/* Left vertical border line with lower-third ornament (aligned to x=24 = 14px / 18px) */}
          <div className="absolute bottom-[70px] left-[14px] top-[70px] flex -translate-x-1/2 flex-col items-center sm:bottom-[90px] sm:left-[18px] sm:top-[90px]">
            <span className="w-[1.5px] flex-[3] bg-[rgba(230,198,124,0.65)]" />
            <div className="my-1.5 flex h-32 w-7 items-center justify-center sm:my-2 sm:h-36 sm:w-8">
              <BorderEmblem className="h-7 w-32 shrink-0 -rotate-90 text-[var(--color-gold)] sm:h-8 sm:w-36" />
            </div>
            <span className="w-[1.5px] flex-1 bg-[rgba(230,198,124,0.65)]" />
          </div>

          {/* Right vertical border line with lower-third ornament (aligned to right 14px / 18px) */}
          <div className="absolute bottom-[70px] right-[14px] top-[70px] flex translate-x-1/2 flex-col items-center sm:bottom-[90px] sm:right-[18px] sm:top-[90px]">
            <span className="w-[1.5px] flex-[3] bg-[rgba(230,198,124,0.65)]" />
            <div className="my-1.5 flex h-32 w-7 items-center justify-center sm:my-2 sm:h-36 sm:w-8">
              <BorderEmblem className="h-7 w-32 shrink-0 rotate-90 text-[var(--color-gold)] sm:h-8 sm:w-36" />
            </div>
            <span className="w-[1.5px] flex-1 bg-[rgba(230,198,124,0.65)]" />
          </div>

          {/* Inner Content */}
          <div className="pointer-events-auto relative z-10 flex flex-col items-center text-center">
            {/* Section Title */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE_OUT }}
              className="mt-2 font-display text-[1.15rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)] sm:mt-3 sm:text-[1.4rem]"
            >
              {ceremony.heading}
            </motion.h2>

            {/* Parents Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT }}
              className="mt-10 grid w-full max-w-[540px] grid-cols-2 gap-4 sm:mt-12 sm:gap-12"
            >
              <ParentsBlock parents={ceremony.groomParents} />
              <ParentsBlock parents={ceremony.brideParents} />
            </motion.div>

            {/* Announcement */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT }}
              className="mt-10 flex flex-col items-center sm:mt-12"
            >
              <p className="font-serif text-[0.78rem] uppercase tracking-[0.18em] text-[var(--color-text-secondary)] sm:text-[0.9rem]">
                {ceremony.announcementLineOne}
              </p>
              <p className="mt-1 font-serif text-[0.78rem] uppercase tracking-[0.18em] text-[var(--color-text-secondary)] sm:text-[0.9rem]">
                {ceremony.announcementLineTwo}
              </p>
            </motion.div>

            {/* Couple Names */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.4, ease: EASE_OUT }}
              className="my-10 flex flex-col items-center sm:my-12"
            >
              <h3
                className={`flex flex-col items-center font-display font-normal leading-tight text-[var(--color-gold)] ${
                  isMalayalam
                    ? 'text-[1.85rem] sm:text-[2.45rem]'
                    : 'text-[2.35rem] tracking-[0.02em] sm:text-[3.15rem]'
                }`}
              >
                <span>{couple.partnerOneFull}</span>
                <span className="my-2 font-serif text-[1.25rem] font-normal text-[var(--color-gold-soft)] sm:my-3 sm:text-[1.5rem]">
                  &amp;
                </span>
                <span>{couple.partnerTwoFull}</span>
              </h3>
            </motion.div>

            {/* Venue & Time */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE_OUT }}
              className="flex flex-col items-center"
            >
              <p className="font-serif text-[1rem] text-[var(--color-text-primary)] sm:text-[1.15rem]">
                {ceremony.eventLabel}
              </p>
              <p className="mt-0.5 font-serif text-[1rem] text-[var(--color-text-primary)] sm:text-[1.15rem]">
                {ceremony.venue}
              </p>
              <p className="mt-3 font-serif text-[0.78rem] uppercase tracking-[0.22em] text-[var(--color-text-secondary)] sm:text-[0.85rem]">
                {ceremony.timePrefix}
              </p>
              <p className="mt-1.5 font-display text-[1.5rem] font-normal tracking-[0.06em] text-[var(--color-gold)] sm:text-[1.8rem]">
                {ceremony.time}
              </p>
            </motion.div>

            {/* Date Lockup */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.6, ease: EASE_OUT }}
              className="mt-7 sm:mt-8"
            >
              <DateLockup
                dayOfWeek={date.dayOfWeek}
                day={date.day}
                month={date.month}
                year={date.year}
              />
            </motion.div>

            {/* Reception Info */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE_OUT }}
              className="mt-10 flex flex-col items-center sm:mt-12"
            >
              <h3 className="font-display text-[1.05rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)] sm:text-[1.25rem]">
                {reception.heading}
              </h3>

              <p className="mt-5 font-serif text-[0.78rem] uppercase tracking-[0.18em] text-[var(--color-gold-soft)] sm:mt-6 sm:text-[0.9rem]">
                {reception.introLine}
              </p>

              <p className="mt-1.5 font-serif text-[1rem] text-[var(--color-text-primary)] sm:text-[1.15rem]">
                {reception.venue}
              </p>

              <DateLockup
                dayOfWeek={reception.date.dayOfWeek}
                day={reception.date.day}
                month={reception.date.month}
                year={reception.date.year}
                className="mt-6 sm:mt-7"
              />

              <div className="mt-6 flex items-center justify-center gap-10 sm:mt-7 sm:gap-14">
                <div className="flex flex-col items-center">
                  <span className="font-serif text-[0.72rem] uppercase tracking-[0.22em] text-[var(--color-text-secondary)] sm:text-[0.8rem]">
                    {reception.fromLabel}
                  </span>
                  <span className="mt-1 font-display text-[1.25rem] font-normal tracking-[0.06em] text-[var(--color-gold)] sm:text-[1.45rem]">
                    {reception.timeFrom}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="font-serif text-[0.72rem] uppercase tracking-[0.22em] text-[var(--color-text-secondary)] sm:text-[0.8rem]">
                    {reception.toLabel}
                  </span>
                  <span className="mt-1 font-display text-[1.25rem] font-normal tracking-[0.06em] text-[var(--color-gold)] sm:text-[1.45rem]">
                    {reception.timeTo}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Countdown & Add to Calendar */}
            <Countdown />

            {/* Reception Venue Map & Directions */}
            <VenueMap />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
