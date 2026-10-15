import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseRaceAnimationOptions {
  durationMs?: number;
  autoStart?: boolean;
}

export function useRaceAnimation(targetKm: number, options: UseRaceAnimationOptions = {}) {
  const { durationMs = 2400, autoStart = true } = options;
  const [displayedKm, setDisplayedKm] = useState(autoStart && targetKm > 0 ? 0 : targetKm);
  const [isRacing, setIsRacing] = useState(autoStart && targetKm > 0);
  const [isFinished, setIsFinished] = useState(!autoStart || targetKm <= 0);

  const animRef = useRef<number | null>(null);

  const stopAnimation = useCallback(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  const skipRace = useCallback(() => {
    stopAnimation();
    setDisplayedKm(targetKm);
    setIsRacing(false);
    setIsFinished(true);
  }, [stopAnimation, targetKm]);

  const startRace = useCallback(() => {
    stopAnimation();
    if (targetKm <= 0) {
      setDisplayedKm(0);
      setIsRacing(false);
      setIsFinished(true);
      return;
    }

    setDisplayedKm(0);
    setIsRacing(true);
    setIsFinished(false);

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * targetKm;

      setDisplayedKm(Number(current.toFixed(1)));

      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        setDisplayedKm(targetKm);
        setIsRacing(false);
        setIsFinished(true);
        animRef.current = null;
      }
    };

    animRef.current = requestAnimationFrame(step);
  }, [durationMs, stopAnimation, targetKm]);

  useEffect(() => {
    if (!autoStart || targetKm <= 0) return;

    let startTime: number | null = null;
    let frameId: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * targetKm;

      setDisplayedKm(Number(current.toFixed(1)));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayedKm(targetKm);
        setIsRacing(false);
        setIsFinished(true);
      }
    };

    frameId = requestAnimationFrame(step);

    return () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [autoStart, durationMs, targetKm]);

  const progressPct = targetKm > 0 ? Math.min(1, displayedKm / targetKm) : 1;

  return {
    displayedKm,
    progressPct,
    isRacing,
    isFinished,
    startRace,
    skipRace,
  };
}
