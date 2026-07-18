import { elevationDark, elevationLight, type ElevationKey } from '@design-tokens/elevation';

/** Returns the correct shadow token for the current resolved theme. */
export function getElevation(level: ElevationKey, theme: 'light' | 'dark'): string {
  return (theme === 'dark' ? elevationDark : elevationLight)[level];
}

/** Clamp helper for one-off fluid values outside the type scale. */
export function fluidValue(minRem: number, maxRem: number, minVw = 375, maxVw = 1440): string {
  const slope = (maxRem - minRem) / (maxVw - minVw);
  const intercept = minRem - slope * minVw;
  return `clamp(${minRem}rem, ${intercept.toFixed(4)}rem + ${(slope * 100).toFixed(4)}vw, ${maxRem}rem)`;
}
