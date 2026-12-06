import { useEffect, useState } from 'react';
import { formatArgentinaTime } from '../domain/clock';

const CLOCK_REFRESH_MS = 30_000;

export function useArgentinaClock(refreshMs: number = CLOCK_REFRESH_MS): string {
  const [time, setTime] = useState<string>(() => formatArgentinaTime(new Date()));

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(formatArgentinaTime(new Date()));
    }, refreshMs);

    return () => {
      clearInterval(intervalId);
    };
  }, [refreshMs]);

  return time;
}
