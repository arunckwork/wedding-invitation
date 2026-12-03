import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';

export interface SmoothScrollOptions {
  duration?: number;
  offset?: number;
  easing?: (t: number) => number;
}

/**
 * Ease-in-out sine curve for gentle, unhurried programmatic scrolling.
 */
function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

/**
 * Initializes Lenis smooth scrolling for the single-page experience
 * and returns a helper to smoothly scroll to a target element.
 */
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;

    function raf(time: number): void {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToElement = useCallback(
    (target: HTMLElement | string | number, options?: SmoothScrollOptions) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          duration: options?.duration ?? 2.6,
          offset: options?.offset ?? 0,
          easing: options?.easing ?? easeInOutSine,
        });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
        return;
      }

      const element =
        typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    []
  );

  return { scrollToElement };
}

