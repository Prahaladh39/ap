'use client';

import { useEffect, useState } from 'react';
import { useInView } from './useInView';

interface UseCounterOptions {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

export function useCounter({ end, duration = 2000, suffix = '', prefix = '' }: UseCounterOptions) {
  const [count, setCount] = useState(0);
  const { ref, isInView } = useInView({ threshold: 0.3, once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return { ref, count, display: `${prefix}${count}${suffix}` };
}
