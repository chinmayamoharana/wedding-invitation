import { useState, useEffect } from 'react';
import { calculateTimeRemaining, TimeRemaining } from '../utils/dateHelpers';

export const useCountdown = (targetDateISO: string): TimeRemaining => {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(targetDateISO)
  );

  useEffect(() => {
    // Initial update
    setTimeRemaining(calculateTimeRemaining(targetDateISO));

    const timer = setInterval(() => {
      const remaining = calculateTimeRemaining(targetDateISO);
      setTimeRemaining(remaining);
      if (remaining.isPast) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDateISO]);

  return timeRemaining;
};
