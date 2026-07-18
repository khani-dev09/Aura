import { useEffect, useState } from 'react';
import { useMediaQuery } from '@lib/use-media-query';

const MOTION_OVERRIDE_KEY = 'aura:reduce-motion-override';

function readOverride() {
  return typeof window !== 'undefined' && window.localStorage.getItem(MOTION_OVERRIDE_KEY) === 'true';
}

/** Chapter 6: motion must respect the OS reduced-motion preference, or an explicit in-app override. */
export function usePrefersReducedMotion(): boolean {
  const systemPref = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [override, setOverride] = useState(readOverride);

  useEffect(() => {
    const handler = () => setOverride(readOverride());
    window.addEventListener('aura:motion-pref-change', handler);
    return () => window.removeEventListener('aura:motion-pref-change', handler);
  }, []);

  return systemPref || override;
}

export function setReducedMotionOverride(value: boolean) {
  window.localStorage.setItem(MOTION_OVERRIDE_KEY, String(value));
  window.dispatchEvent(new Event('aura:motion-pref-change'));
}

/**
 * Architecture V3.2 §7: glass/blur can be as much an accessibility
 * concern as motion. Components should fall back to a solid surface
 * (see .glass-static / --surface-*-alpha overrides in themes.css) when
 * this is true, rather than only handling it at the CSS layer.
 */
export function usePrefersReducedTransparency(): boolean {
  return useMediaQuery('(prefers-reduced-transparency: reduce)');
}
