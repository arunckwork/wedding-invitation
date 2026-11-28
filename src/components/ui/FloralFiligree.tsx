import { cn } from '@/lib/utils';

interface FloralFiligreeProps {
  position: 'top' | 'bottom';
  className?: string;
}

/**
 * Delicate botanical line-art wreath framing the top and bottom of the invitation card.
 */
export function FloralFiligree({ position, className }: FloralFiligreeProps) {
  const isBottom = position === 'bottom';

  return (
    <svg
      viewBox="0 0 420 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn(
        'pointer-events-none w-full select-none text-[var(--color-gold)] opacity-[0.22]',
        isBottom && 'scale-y-[-1]',
        className
      )}
    >
      {/* Center subtle blossom */}
      <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M210 10 C196 22, 192 40, 210 52 C228 40, 224 22, 210 10 Z" />
        <path d="M210 18 C184 14, 174 36, 196 48" />
        <path d="M210 18 C236 14, 246 36, 224 48" />
      </g>

      {/* Left floral & leafy arch */}
      <g stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round">
        {/* Main curving stem */}
        <path d="M188 18 C140 20, 82 48, 42 128" />
        <path d="M168 24 C126 36, 94 64, 72 112" strokeWidth="0.7" />

        {/* Left hibiscus-style flower */}
        <path d="M150 28 C132 10, 114 26, 130 44 C112 46, 116 68, 138 58 C148 72, 168 62, 160 44 C174 36, 166 16, 150 28 Z" />
        <path d="M144 42 C136 32, 128 32, 122 36" strokeWidth="0.7" />
        <path d="M144 42 C138 50, 134 56, 134 62" strokeWidth="0.7" />

        {/* Detailed veined leaves (left) */}
        <path d="M116 42 C96 46, 86 68, 96 86 C112 76, 122 58, 116 42 Z" fill="currentColor" fillOpacity="0.16" />
        <path d="M114 46 L98 82 M108 56 L100 54 M104 66 L94 64 M110 64 L114 60" strokeWidth="0.65" />

        <path d="M96 48 C78 44, 62 56, 58 72 C74 74, 90 64, 96 48 Z" fill="currentColor" fillOpacity="0.14" />
        <path d="M92 50 L62 70" strokeWidth="0.65" />

        {/* Outer small leaves along the stem */}
        <path d="M72 78 C58 76, 48 86, 46 98 C58 98, 68 90, 72 78 Z" fill="currentColor" fillOpacity="0.15" />
        <path d="M58 96 C46 98, 38 108, 38 120 C48 118, 56 108, 58 96 Z" fill="currentColor" fillOpacity="0.15" />
        <path d="M84 62 C78 48, 66 40, 52 40 C58 52, 70 60, 84 62 Z" fill="currentColor" fillOpacity="0.12" />
        <path d="M128 16 C114 6, 98 6, 86 14 C98 22, 114 22, 128 16 Z" fill="currentColor" fillOpacity="0.14" />
      </g>

      {/* Right floral & leafy arch (mirrored) */}
      <g
        transform="translate(420, 0) scale(-1, 1)"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M188 18 C140 20, 82 48, 42 128" />
        <path d="M168 24 C126 36, 94 64, 72 112" strokeWidth="0.7" />

        <path d="M150 28 C132 10, 114 26, 130 44 C112 46, 116 68, 138 58 C148 72, 168 62, 160 44 C174 36, 166 16, 150 28 Z" />
        <path d="M144 42 C136 32, 128 32, 122 36" strokeWidth="0.7" />
        <path d="M144 42 C138 50, 134 56, 134 62" strokeWidth="0.7" />

        <path d="M116 42 C96 46, 86 68, 96 86 C112 76, 122 58, 116 42 Z" fill="currentColor" fillOpacity="0.16" />
        <path d="M114 46 L98 82 M108 56 L100 54 M104 66 L94 64 M110 64 L114 60" strokeWidth="0.65" />

        <path d="M96 48 C78 44, 62 56, 58 72 C74 74, 90 64, 96 48 Z" fill="currentColor" fillOpacity="0.14" />
        <path d="M92 50 L62 70" strokeWidth="0.65" />

        <path d="M72 78 C58 76, 48 86, 46 98 C58 98, 68 90, 72 78 Z" fill="currentColor" fillOpacity="0.15" />
        <path d="M58 96 C46 98, 38 108, 38 120 C48 118, 56 108, 58 96 Z" fill="currentColor" fillOpacity="0.15" />
        <path d="M84 62 C78 48, 66 40, 52 40 C58 52, 70 60, 84 62 Z" fill="currentColor" fillOpacity="0.12" />
        <path d="M128 16 C114 6, 98 6, 86 14 C98 22, 114 22, 128 16 Z" fill="currentColor" fillOpacity="0.14" />
      </g>
    </svg>
  );
}

