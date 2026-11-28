import { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, type Variants } from 'framer-motion';

export interface DustOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
  direction: 'up' | 'down';
}

export interface GoldDustProps {
  active: boolean;
  origins: DustOriginRect[];
  count?: number;
  goldColor?: string;
  silverColor?: string;
  durationSec?: number;
}

interface DustParticle {
  id: number;
  startX: number;
  startY: number;
  tx: number;
  ty: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  rotateEnd: number;
}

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

const dustVariants: Variants = {
  initial: {
    x: 0,
    y: 0,
    scale: 0,
    rotate: 0,
    opacity: 0,
  },
  burst: (p: DustParticle) => ({
    x: p.tx,
    y: p.ty,
    scale: [0, 1.25, 0.7, 1.1, 0],
    rotate: p.rotateEnd,
    opacity: [0, 0.95, 0.85, 0],
    transition: {
      duration: p.duration,
      delay: p.delay,
      ease: [0.16, 1, 0.3, 1],
      scale: {
        duration: p.duration,
        delay: p.delay,
        times: [0, 0.18, 0.45, 0.72, 1],
        ease: 'easeInOut',
      },
      opacity: {
        duration: p.duration,
        delay: p.delay,
        times: [0, 0.15, 0.65, 1],
        ease: 'easeOut',
      },
    },
  }),
};

/**
 * Spawns 4-point sparkle stars (matching SparkleField's gold & silver-white style)
 * from the botanical line-art areas, floating outward, twinkling, and fading.
 */
export function GoldDust({
  active,
  origins,
  count = 48,
  goldColor = '#E6BE6E',
  silverColor = '#CFC7C0',
  durationSec = 1.45,
}: GoldDustProps) {
  const particles = useMemo<DustParticle[]>(() => {
    if (!active || origins.length === 0) return [];
    const rand = createSeededRandom(88421 + count);
    const list: DustParticle[] = [];

    for (let i = 0; i < count; i++) {
      const origin = origins[i % origins.length];
      const startX = origin.left + (0.12 + rand() * 0.76) * origin.width;
      const startY = origin.top + (0.15 + rand() * 0.7) * origin.height;

      const cx = origin.left + origin.width / 2;
      const cy = origin.top + origin.height / 2;
      const baseAngle = Math.atan2(startY - cy, startX - cx);
      const biasY = origin.direction === 'up' ? -0.9 : 0.9;
      const vx = Math.cos(baseAngle) + (rand() - 0.5) * 0.7;
      const vy = Math.sin(baseAngle) * 0.65 + biasY + (rand() - 0.5) * 0.5;
      const finalAngle = Math.atan2(vy, vx);

      const dist = 70 + rand() * 230;
      const breezeLift = -18 - rand() * 28;

      list.push({
        id: i,
        startX,
        startY,
        tx: Math.cos(finalAngle) * dist,
        ty: Math.sin(finalAngle) * dist + breezeLift,
        size: 6 + rand() * 7,
        color: rand() > 0.35 ? goldColor : silverColor,
        delay: rand() * 0.22,
        duration: durationSec * (0.82 + rand() * 0.32),
        rotateEnd: (rand() > 0.5 ? 1 : -1) * (120 + rand() * 180),
      });
    }
    return list;
  }, [active, origins, count, goldColor, silverColor, durationSec]);

  if (!active || particles.length === 0 || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {particles.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 24 24"
          width={p.size}
          height={p.size}
          custom={p}
          variants={dustVariants}
          initial="initial"
          animate="burst"
          style={{
            position: 'fixed',
            left: p.startX,
            top: p.startY,
            willChange: 'transform, opacity',
          }}
        >
          <path
            d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
            fill={p.color}
          />
        </motion.svg>
      ))}
    </div>,
    document.body
  );
}

