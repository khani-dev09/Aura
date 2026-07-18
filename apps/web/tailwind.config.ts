import type { Config } from 'tailwindcss';

/**
 * Tailwind is a utility layer over AURA's own tokens only — every default
 * Tailwind scale is disabled. Colors read CSS variables as R G B channels
 * so opacity modifiers (bg-background/50) work naturally.
 */
function withOpacity(variable: string) {
  return `rgb(var(${variable}) / <alpha-value>)`;
}

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      background: withOpacity('--color-background'),
      'background-elevated': withOpacity('--color-background-elevated'),
      surface: withOpacity('--color-surface-glass'),
      border: withOpacity('--color-border'),
      overlay: withOpacity('--color-overlay'),
      'text-primary': withOpacity('--color-text-primary'),
      'text-secondary': withOpacity('--color-text-secondary'),
      'text-tertiary': withOpacity('--color-text-tertiary'),
      accent: withOpacity('--color-accent'),
      danger: withOpacity('--color-danger'),
      success: withOpacity('--color-success'),
    },
    spacing: {
      0: '0px',
      1: 'var(--space-1)',
      2: 'var(--space-2)',
      3: 'var(--space-3)',
      4: 'var(--space-4)',
      5: 'var(--space-5)',
      6: 'var(--space-6)',
      8: 'var(--space-8)',
      10: 'var(--space-10)',
      12: 'var(--space-12)',
      14: 'var(--space-14)',
      16: 'var(--space-16)',
      20: 'var(--space-20)',
      24: 'var(--space-24)',
      32: 'var(--space-32)',
    },
    borderRadius: {
      none: '0px',
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      xl: 'var(--radius-xl)',
      '2xl': 'var(--radius-2xl)',
      full: 'var(--radius-full)',
    },
    boxShadow: {
      none: 'none',
      1: 'var(--shadow-1)',
      2: 'var(--shadow-2)',
      3: 'var(--shadow-3)',
      4: 'var(--shadow-4)',
      5: 'var(--shadow-5)',
      glow: 'var(--glow-accent)',
    },
    fontFamily: {
      base: 'var(--font-base)',
    },
    fontSize: {
      'display-title': 'var(--text-display-title)',
      'page-title': 'var(--text-page-title)',
      'section-title': 'var(--text-section-title)',
      'card-title': 'var(--text-card-title)',
      body: 'var(--text-body)',
      caption: 'var(--text-caption)',
      metadata: 'var(--text-metadata)',
      journal: 'var(--text-journal)',
    },
    transitionDuration: {
      fast: '150ms',
      base: '250ms',
      moderate: '350ms',
      slow: '500ms',
      cinematic: '700ms',
    },
    transitionTimingFunction: {
      standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
      enter: 'cubic-bezier(0.16, 1, 0.3, 1)',
      exit: 'cubic-bezier(0.4, 0, 1, 1)',
    },
    extend: {
      backdropBlur: {
        surface: 'var(--glass-blur-surface)',
        elevated: 'var(--glass-blur-elevated)',
        modal: 'var(--glass-blur-modal)',
        nav: 'var(--glass-blur-nav)',
        overlay: 'var(--glass-blur-overlay)',
      },
    },
  },
  plugins: [],
} satisfies Config;
