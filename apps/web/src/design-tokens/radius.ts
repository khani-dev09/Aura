/** AURA Radius System — Chapter 2. Never use sharp corners. */
export const radius = {
  sm: '12px',
  md: '16px',
  lg: '20px',
  xl: '24px',
  '2xl': '32px',
  full: '9999px',
} as const;

export type RadiusKey = keyof typeof radius;
