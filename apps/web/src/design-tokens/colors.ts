/**
 * AURA Color System
 * Warm, quiet, premium — never clinical, never neon.
 * Primitives are raw values; semantic tokens are what components consume.
 */

export const primitives = {
  // Warm neutrals — light mode base (soft linen, not stark white)
  linen: {
    50: '#FBF8F3',
    100: '#F7F2EA',
    200: '#EFE7DA',
    300: '#E2D6C3',
    400: '#C9B99E',
  },
  // Warm near-blacks — dark mode base, layered rather than flat gray
  charcoal: {
    900: '#0A0A0D',
    850: '#111114',
    800: '#17171B',
    750: '#1E1E23',
    700: '#26262C',
    600: '#34343B',
  },
  // Text ink, warm not pure black/white
  ink: {
    light: '#2B2621',
    lightSecondary: '#6B6259',
    lightTertiary: '#9C9186',
    dark: '#F5F1EA',
    darkSecondary: '#B8B2A8',
    darkTertiary: '#7C766C',
  },
  // Accent family — Chapter 2's "possible accent palette." Warm Gold is
  // the default dominant accent; the rest exist for future theming but
  // only one should ever be active at a time.
  gold: { base: '#C89B4A', light: '#B8863B', dark: '#D9A75C' },
  violet: { base: '#8A7FC7', light: '#7A6EB8', dark: '#A79BE0' },
  blue: { base: '#5B84C4', light: '#4A70B0', dark: '#7FA0DA' },
  cyan: { base: '#4FA8B0', light: '#3E939B', dark: '#6DC2CA' },
  emerald: { base: '#5FA582', light: '#4C8F6F', dark: '#7BC29D' },
  // Muted semantic states — never saturated/alarming
  rust: { base: '#B8654A', light: '#A2543B', dark: '#CC7D62' },
} as const;

export type AccentName = 'gold' | 'violet' | 'blue' | 'cyan' | 'emerald';

export const accentTokens: Record<AccentName, { base: string; light: string; dark: string }> = {
  gold: primitives.gold,
  violet: primitives.violet,
  blue: primitives.blue,
  cyan: primitives.cyan,
  emerald: primitives.emerald,
};

/** Default dominant accent per Chapter 2: "only one accent color should dominate at a time." */
export const defaultAccent: AccentName = 'gold';

/**
 * Semantic surface + text tokens, per theme.
 * These map directly to CSS custom properties in styles/tokens.css.
 */
export const lightTheme = {
  background: primitives.linen[100],
  backgroundElevated: primitives.linen[50],
  surfaceGlass: 'rgba(255, 255, 255, 0.55)',
  surfaceGlassElevated: 'rgba(255, 255, 255, 0.72)',
  surfaceModal: 'rgba(255, 255, 255, 0.86)',
  surfaceNav: 'rgba(255, 255, 255, 0.65)',
  surfaceOverlay: 'rgba(43, 38, 33, 0.4)',
  border: 'rgba(43, 38, 33, 0.08)',
  borderStrong: 'rgba(43, 38, 33, 0.14)',
  textPrimary: primitives.ink.light,
  textSecondary: primitives.ink.lightSecondary,
  textTertiary: primitives.ink.lightTertiary,
  accent: primitives.gold.light,
  danger: primitives.rust.light,
  success: primitives.emerald.light,
} as const;

export const darkTheme = {
  background: primitives.charcoal[900],
  backgroundElevated: primitives.charcoal[850],
  surfaceGlass: 'rgba(30, 30, 35, 0.55)',
  surfaceGlassElevated: 'rgba(38, 38, 44, 0.65)',
  surfaceModal: 'rgba(23, 23, 27, 0.88)',
  surfaceNav: 'rgba(17, 17, 20, 0.7)',
  surfaceOverlay: 'rgba(0, 0, 0, 0.55)',
  border: 'rgba(245, 241, 234, 0.08)',
  borderStrong: 'rgba(245, 241, 234, 0.14)',
  textPrimary: primitives.ink.dark,
  textSecondary: primitives.ink.darkSecondary,
  textTertiary: primitives.ink.darkTertiary,
  accent: primitives.gold.dark,
  danger: primitives.rust.dark,
  success: primitives.emerald.dark,
} as const;

export type ThemeTokens = typeof lightTheme;
