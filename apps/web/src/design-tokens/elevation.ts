/**
 * AURA Elevation System — Chapter 2: "avoid heavy black shadows, use
 * multiple soft layered shadows, objects should appear to float naturally."
 * Each level stacks 2-3 soft shadows rather than one hard one.
 */
export const elevationLight = {
  0: 'none',
  1: '0 1px 2px rgba(43,38,33,0.04), 0 2px 6px rgba(43,38,33,0.03)',
  2: '0 2px 4px rgba(43,38,33,0.05), 0 6px 16px rgba(43,38,33,0.05)',
  3: '0 4px 10px rgba(43,38,33,0.06), 0 12px 28px rgba(43,38,33,0.07)',
  4: '0 8px 20px rgba(43,38,33,0.07), 0 20px 48px rgba(43,38,33,0.09)',
  5: '0 12px 32px rgba(43,38,33,0.09), 0 32px 72px rgba(43,38,33,0.12)',
} as const;

export const elevationDark = {
  0: 'none',
  1: '0 1px 2px rgba(0,0,0,0.25), 0 2px 6px rgba(0,0,0,0.2)',
  2: '0 2px 4px rgba(0,0,0,0.3), 0 6px 16px rgba(0,0,0,0.28)',
  3: '0 4px 10px rgba(0,0,0,0.35), 0 12px 28px rgba(0,0,0,0.32)',
  4: '0 8px 20px rgba(0,0,0,0.4), 0 20px 48px rgba(0,0,0,0.38)',
  5: '0 12px 32px rgba(0,0,0,0.45), 0 32px 72px rgba(0,0,0,0.42)',
} as const;

/** Accent glow for active nav / focused interactive states (Chapter 3: "active tab should glow subtly"). */
export const glow = {
  light: '0 0 0 1px rgba(200,155,74,0.25), 0 4px 16px rgba(200,155,74,0.25)',
  dark: '0 0 0 1px rgba(217,167,92,0.3), 0 4px 20px rgba(217,167,92,0.35)',
} as const;

export type ElevationKey = keyof typeof elevationLight;
