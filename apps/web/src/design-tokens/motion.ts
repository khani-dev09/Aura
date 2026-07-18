/**
 * AURA Motion System — Chapter 4: "motion is communication," calm,
 * never bouncy, nothing suddenly appears.
 */
export const duration = {
  fast: '150ms',
  base: '250ms',
  moderate: '350ms',
  slow: '500ms',
  cinematic: '700ms',
} as const;

/** Calm, decelerated easing — Apple-like settle, never a spring/bounce. */
export const easing = {
  standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  enter: 'cubic-bezier(0.16, 1, 0.3, 1)',
  exit: 'cubic-bezier(0.4, 0, 1, 1)',
} as const;

/**
 * Named presets covering Chapter 2's page-transition vocabulary
 * (Fade, Scale, Blur, Depth). Consumed directly by Framer Motion
 * `variants` in components.
 */
export const motionPresets = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.98 },
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
  blurIn: {
    initial: { opacity: 0, filter: 'blur(8px)' },
    animate: { opacity: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, filter: 'blur(8px)' },
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  riseIn: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
} as const;

export type MotionPresetName = keyof typeof motionPresets;
