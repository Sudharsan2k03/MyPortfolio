import { useEffect, useState } from 'react';

/**
 * Detects user motion preference, low-power hardware, and pointer capability.
 */
export function useDeviceCapabilities() {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isLowPower] = useState(() => {
    if (typeof navigator === 'undefined') return false;
    const cores = navigator.hardwareConcurrency;
    return typeof cores === 'number' && cores < 4;
  });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return {
    reducedMotion,
    isLowPower,
    allow3D: !reducedMotion && !isLowPower,
  };
}
