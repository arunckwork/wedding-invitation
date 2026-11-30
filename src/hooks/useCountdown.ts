import { useCallback, useEffect, useState } from 'react';

export type CountdownStatus = 'counting' | 'today' | 'past';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: CountdownStatus;
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = MS_PER_SECOND * 60;
const MS_PER_HOUR = MS_PER_MINUTE * 60;
const MS_PER_DAY = MS_PER_HOUR * 24;

function getCalendarDateInTimeZone(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  }
}

function computeCountdown(targetIso: string, timeZone: string): CountdownState {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'past' };
  }

  const now = new Date();
  const nowMs = now.getTime();
  const targetDateStr = getCalendarDateInTimeZone(new Date(targetMs), timeZone);
  const currentDateStr = getCalendarDateInTimeZone(now, timeZone);

  if (currentDateStr === targetDateStr) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'today' };
  }

  if (currentDateStr > targetDateStr || nowMs >= targetMs) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'past' };
  }

  const remainingMs = Math.max(0, targetMs - nowMs);
  const days = Math.floor(remainingMs / MS_PER_DAY);
  const hours = Math.floor((remainingMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((remainingMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((remainingMs % MS_PER_MINUTE) / MS_PER_SECOND);

  return { days, hours, minutes, seconds, status: 'counting' };
}

/**
 * Timezone-aware countdown hook that ticks every second while the document
 * is visible and pauses automatically when the tab is hidden.
 */
export function useCountdown(targetIso: string, timeZone: string): CountdownState {
  const [state, setState] = useState<CountdownState>(() =>
    computeCountdown(targetIso, timeZone)
  );

  const sync = useCallback(() => {
    setState(computeCountdown(targetIso, timeZone));
  }, [targetIso, timeZone]);

  useEffect(() => {
    sync();

    let intervalId: number | null = null;

    const stopTimer = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const startTimer = () => {
      if (intervalId !== null || document.hidden) return;
      intervalId = window.setInterval(() => {
        setState((prev) => {
          const next = computeCountdown(targetIso, timeZone);
          if (
            prev.days === next.days &&
            prev.hours === next.hours &&
            prev.minutes === next.minutes &&
            prev.seconds === next.seconds &&
            prev.status === next.status
          ) {
            return prev;
          }
          return next;
        });
      }, 1000);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopTimer();
      } else {
        sync();
        startTimer();
      }
    };

    if (!document.hidden) {
      startTimer();
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopTimer();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [targetIso, timeZone, sync]);

  return state;
}
