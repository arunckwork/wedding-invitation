import { motion } from 'framer-motion';

interface Sparkle {
  id: number;
  left: string;
  size: number;
  tone: 'gold' | 'ivory';
  delay: number;
  duration: number;
  drift: number;
  rotateEnd: number;
}

const SPARKLES: Sparkle[] = [
  { id: 1, left: '4%', size: 9, tone: 'gold', delay: 0.2, duration: 17, drift: 12, rotateEnd: 220 },
  { id: 2, left: '8%', size: 10, tone: 'ivory', delay: 0, duration: 16, drift: 14, rotateEnd: 240 },
  { id: 3, left: '13%', size: 7, tone: 'gold', delay: 5.8, duration: 20, drift: -10, rotateEnd: -250 },
  { id: 4, left: '19%', size: 8, tone: 'gold', delay: 3.2, duration: 19, drift: -12, rotateEnd: -210 },
  { id: 5, left: '24%', size: 11, tone: 'ivory', delay: 8.4, duration: 18, drift: 15, rotateEnd: 280 },
  { id: 6, left: '28%', size: 11, tone: 'gold', delay: 1.1, duration: 15, drift: 10, rotateEnd: 300 },
  { id: 7, left: '34%', size: 6, tone: 'ivory', delay: 4.1, duration: 23, drift: -9, rotateEnd: -190 },
  { id: 8, left: '39%', size: 9, tone: 'ivory', delay: 6.4, duration: 21, drift: -16, rotateEnd: 180 },
  { id: 9, left: '44%', size: 8, tone: 'gold', delay: 9.2, duration: 16, drift: 11, rotateEnd: 260 },
  { id: 10, left: '48%', size: 11, tone: 'gold', delay: 0.4, duration: 17, drift: 12, rotateEnd: -270 },
  { id: 11, left: '53%', size: 9, tone: 'ivory', delay: 2.9, duration: 19, drift: -13, rotateEnd: 230 },
  { id: 12, left: '58%', size: 7, tone: 'ivory', delay: 4.8, duration: 20, drift: -10, rotateEnd: 220 },
  { id: 13, left: '63%', size: 10, tone: 'gold', delay: 7.1, duration: 15, drift: 14, rotateEnd: -290 },
  { id: 14, left: '67%', size: 10, tone: 'gold', delay: 2.3, duration: 18, drift: 15, rotateEnd: -240 },
  { id: 15, left: '72%', size: 8, tone: 'ivory', delay: 10.2, duration: 21, drift: -11, rotateEnd: 200 },
  { id: 16, left: '78%', size: 12, tone: 'ivory', delay: 7.5, duration: 22, drift: -14, rotateEnd: 260 },
  { id: 17, left: '82%', size: 7, tone: 'gold', delay: 3.7, duration: 14, drift: 9, rotateEnd: -220 },
  { id: 18, left: '86%', size: 9, tone: 'gold', delay: 1.6, duration: 16, drift: 11, rotateEnd: -200 },
  { id: 19, left: '90%', size: 10, tone: 'ivory', delay: 8.9, duration: 20, drift: -12, rotateEnd: 250 },
  { id: 20, left: '94%', size: 11, tone: 'gold', delay: 5.1, duration: 19, drift: -13, rotateEnd: 290 },
  { id: 21, left: '97%', size: 8, tone: 'ivory', delay: 1.9, duration: 17, drift: -8, rotateEnd: -230 },
  { id: 22, left: '16%', size: 9, tone: 'ivory', delay: 10.8, duration: 22, drift: 13, rotateEnd: 210 },
];

/**
 * Ambient four-pointed star sparkles slowly falling from the top with graceful rotation.
 */
export function SparkleField() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {SPARKLES.map((sparkle) => (
        <motion.svg
          key={sparkle.id}
          viewBox="0 0 24 24"
          width={sparkle.size}
          height={sparkle.size}
          style={{ top: '-24px', left: sparkle.left }}
          className="absolute will-change-transform"
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, sparkle.drift, -sparkle.drift * 0.5, 0],
            rotate: [0, sparkle.rotateEnd],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            y: {
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: Infinity,
              ease: 'linear',
            },
            x: {
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            rotate: {
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: Infinity,
              ease: 'linear',
            },
            opacity: {
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: Infinity,
              times: [0, 0.1, 0.88, 1],
              ease: 'easeInOut',
            },
          }}
        >
          <path
            d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
            fill={sparkle.tone === 'gold' ? '#B99252' : '#CFC7C0'}
          />
        </motion.svg>
      ))}
    </div>
  );
}
