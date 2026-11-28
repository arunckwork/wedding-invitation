import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, type Variants } from 'framer-motion';

export const EXPLODE_DEFAULTS = {
  // Overlap in px between adjacent tiles to eliminate subpixel seams
  tileOverlapPx: 0.5,
  // Minimum travel distance in px for exploded tiles
  minDistance: 80,
  // Maximum travel distance in px for exploded tiles
  maxDistance: 320,
  // Maximum rotation in degrees (+ or -) for exploded tiles
  maxRotation: 220,
  // Final scale of each tile at the end of its flight
  endScale: 0.15,
  // Ending blur radius in px as tiles travel outward
  endBlurPx: 4,
  // Maximum stagger delay in seconds based on distance from center
  maxStaggerSec: 0.14,
  // Total duration in seconds for the tile flight and fade-away
  flightDurationSec: 1.5,
  // Gold tint filter applied to the exploded line-art tiles
  goldTintFilter: 'sepia(1) saturate(2.6) hue-rotate(8deg) brightness(1.38)',
  // Warm gold drop-shadow glow on flying tiles
  goldGlowFilter: 'drop-shadow(0 0 8px rgba(230,190,110,0.65))',
} as const;

export type ExplodePhase = 'idle' | 'awaken' | 'tremble' | 'explode';

export interface ExplodingImageProps {
  src: string;
  cols: number;
  rows: number;
  trigger: boolean;
  direction: 'up' | 'down';
  onComplete?: () => void;
  /** Optional choreography phase before explosion; defaults to idle -> explode on trigger */
  phase?: ExplodePhase;
  /** Optional className applied to the resting/animating image */
  className?: string;
  /** Vertically mirror the image (e.g. for bottom symmetrical wreath) */
  flipped?: boolean;
  /** Optional alt text (defaults to empty decorative) */
  alt?: string;
}

interface TileCustom {
  id: string;
  row: number;
  col: number;
  origRow: number;
  tx: number;
  ty: number;
  rotate: number;
  delay: number;
  duration: number;
}

/** Deterministic PRNG (Mulberry32) so fragment values never re-randomize on re-render */
function createSeededRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const EASE_OUT_SOFT = [0.16, 1, 0.3, 1] as const;

const imagePhaseVariants: Variants = {
  idle: (flipped: boolean) => ({
    opacity: 0.22,
    scale: 1,
    scaleY: flipped ? -1 : 1,
    y: 0,
    x: 0,
    rotate: 0,
    filter: 'blur(0px) brightness(1) drop-shadow(0 0 0px rgba(230,190,110,0))',
  }),
  awaken: (custom: { flipped: boolean; direction: 'up' | 'down' }) => ({
    opacity: [0.35, 1],
    scale: [1, 1.1],
    scaleY: custom.flipped ? -1 : 1,
    y: custom.direction === 'up' ? -10 : 10,
    x: 0,
    rotate: 0,
    filter: [
      'blur(6px) brightness(1) drop-shadow(0 0 0px rgba(230,190,110,0))',
      'blur(1px) brightness(1.35) drop-shadow(0 0 12px rgba(230,190,110,0.6))',
    ],
    transition: {
      duration: 0.65,
      scale: { type: 'spring', stiffness: 260, damping: 14, mass: 0.8 },
      opacity: { duration: 0.55, ease: 'easeOut' },
      y: { duration: 0.65, ease: EASE_OUT_SOFT },
      filter: { duration: 0.6, ease: 'easeOut' },
    },
  }),
  tremble: (custom: { flipped: boolean; direction: 'up' | 'down' }) => ({
    opacity: 1,
    scale: 1.1,
    scaleY: custom.flipped ? -1 : 1,
    y: custom.direction === 'up' ? [-10, -9, -11, -9.5, -10.5, -10] : [10, 11, 9, 10.5, 9.5, 10],
    x: [0, -1, 1, -1, 1, 0],
    rotate: [0, -0.4, 0.4, -0.35, 0.35, 0],
    filter: [
      'blur(1px) brightness(1.35) drop-shadow(0 0 12px rgba(230,190,110,0.6))',
      'blur(0.5px) brightness(1.85) drop-shadow(0 0 18px rgba(243,215,148,0.85))',
      'blur(1px) brightness(1.45) drop-shadow(0 0 14px rgba(230,190,110,0.7))',
    ],
    transition: {
      duration: 0.2,
      ease: 'linear',
    },
  }),
};

const tileVariants: Variants = {
  initial: {
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    opacity: 1,
    filter: `blur(0px) ${EXPLODE_DEFAULTS.goldTintFilter} ${EXPLODE_DEFAULTS.goldGlowFilter}`,
  },
  explode: (custom: TileCustom) => ({
    x: custom.tx,
    y: custom.ty,
    rotate: custom.rotate,
    scale: EXPLODE_DEFAULTS.endScale,
    opacity: [1, 1, 0],
    filter: `blur(${EXPLODE_DEFAULTS.endBlurPx}px) ${EXPLODE_DEFAULTS.goldTintFilter} drop-shadow(0 0 4px rgba(230,190,110,0))`,
    transition: {
      duration: custom.duration,
      delay: custom.delay,
      ease: EASE_OUT_SOFT,
      opacity: {
        duration: custom.duration,
        delay: custom.delay,
        times: [0, 0.42, 1],
        ease: 'easeOut',
      },
    },
  }),
};

/**
 * Reusable image component that shatters into a grid of gold-tinted tiles
 * rendered in a fixed full-viewport portal so fragments escape card bounds.
 */
export function ExplodingImage({
  src,
  cols,
  rows,
  trigger,
  direction,
  onComplete,
  phase = 'idle',
  className = '',
  flipped = false,
  alt = '',
}: ExplodingImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [rect, setRect] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const [isExploding, setIsExploding] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const completedRef = useRef(false);

  const measureRect = () => {
    if (!imgRef.current) return null;
    const r = imgRef.current.getBoundingClientRect();
    return {
      left: r.left,
      top: r.top,
      width: r.width,
      height: r.height,
    };
  };

  // Recompute bounding rect on resize before the animation starts
  useEffect(() => {
    if (trigger) return;
    const update = () => {
      const measured = measureRect();
      if (measured && measured.width > 0 && measured.height > 0) {
        setRect(measured);
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [trigger]);

  // Capture exact rect at the moment explosion triggers
  useEffect(() => {
    if (trigger && !isExploding && !isFinished) {
      const measured = measureRect();
      if (measured && measured.width > 0 && measured.height > 0) {
        setRect(measured);
      }
      setIsExploding(true);
    }
  }, [trigger, isExploding, isFinished]);

  // Generate all per-tile random values once via seeded PRNG
  const tiles = useMemo<TileCustom[]>(() => {
    const seed = direction === 'up' ? 104729 : 224737;
    const rand = createSeededRandom(seed + cols * 31 + rows * 17);
    const list: TileCustom[] = [];
    const centerCol = (cols - 1) / 2;
    const centerRow = (rows - 1) / 2;
    const maxCenterDist = Math.hypot(centerCol, centerRow) || 1;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dxCenter = c - centerCol;
        const dyCenter = r - centerRow;
        const distNorm = Math.hypot(dxCenter, dyCenter) / maxCenterDist;

        // Radial angle from art center, biased away from card center (up or down)
        const baseAngle = Math.atan2(dyCenter, dxCenter);
        const biasY = direction === 'up' ? -1.15 : 1.15;
        const biasedVx = Math.cos(baseAngle) * 0.85 + (rand() - 0.5) * 0.55;
        const biasedVy = Math.sin(baseAngle) * 0.7 + biasY + (rand() - 0.5) * 0.45;
        const finalAngle = Math.atan2(biasedVy, biasedVx) + (rand() - 0.5) * 0.45;

        const distance =
          EXPLODE_DEFAULTS.minDistance +
          rand() * (EXPLODE_DEFAULTS.maxDistance - EXPLODE_DEFAULTS.minDistance);

        // Slight upward breeze float rather than heavy gravity
        const breezeLift = -14 - rand() * 24;
        const tx = Math.cos(finalAngle) * distance;
        const ty = Math.sin(finalAngle) * distance + breezeLift;

        const rotate = (rand() * 2 - 1) * EXPLODE_DEFAULTS.maxRotation;
        const delay = distNorm * EXPLODE_DEFAULTS.maxStaggerSec + rand() * 0.025;

        list.push({
          id: `${direction}-${r}-${c}`,
          row: r,
          col: c,
          origRow: flipped ? rows - 1 - r : r,
          tx,
          ty,
          rotate,
          delay,
          duration: EXPLODE_DEFAULTS.flightDurationSec,
        });
      }
    }
    return list;
  }, [cols, rows, direction, flipped]);

  // Trigger onComplete once all tiles finish their flight + fade
  useEffect(() => {
    if (!isExploding || completedRef.current) return;
    const maxTimeMs =
      (EXPLODE_DEFAULTS.flightDurationSec + EXPLODE_DEFAULTS.maxStaggerSec + 0.05) * 1000;
    const timer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        setIsFinished(true);
        onComplete?.();
      }
    }, maxTimeMs);
    return () => window.clearTimeout(timer);
  }, [isExploding, onComplete]);

  const activePhase = isExploding ? 'explode' : phase;
  const tileW = rect ? rect.width / cols : 0;
  const tileH = rect ? rect.height / rows : 0;

  return (
    <>
      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        aria-hidden={alt === '' ? 'true' : undefined}
        className={className}
        style={{
          visibility: isExploding ? 'hidden' : 'visible',
          willChange: activePhase !== 'idle' ? 'transform, opacity, filter' : undefined,
        }}
        custom={
          activePhase === 'idle'
            ? flipped
            : { flipped, direction }
        }
        variants={imagePhaseVariants}
        initial={false}
        animate={activePhase === 'explode' ? undefined : activePhase}
      />

      {isExploding &&
        !isFinished &&
        rect &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          >
            <div
              style={{
                position: 'fixed',
                left: rect.left,
                top: rect.top,
                width: rect.width,
                height: rect.height,
              }}
            >
              {tiles.map((tile) => (
                <motion.div
                  key={tile.id}
                  custom={tile}
                  variants={tileVariants}
                  initial="initial"
                  animate="explode"
                  style={{
                    position: 'absolute',
                    left: tile.col * tileW,
                    top: tile.row * tileH,
                    width: tileW + EXPLODE_DEFAULTS.tileOverlapPx,
                    height: tileH + EXPLODE_DEFAULTS.tileOverlapPx,
                    willChange: 'transform, opacity, filter',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      transform: flipped ? 'scaleY(-1)' : undefined,
                      backgroundImage: `url("${src}")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: `${rect.width}px ${rect.height}px`,
                      backgroundPosition: `-${tile.col * tileW}px -${tile.origRow * tileH}px`,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

