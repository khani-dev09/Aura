/**
 * AURA Typography System
 * One family throughout (Chapter 2: "never mix multiple font families").
 * General Sans — warm, humanist geometric sans, quiet enough to disappear
 * behind the photographs while still feeling premium at display sizes.
 * Font files are self-hosted; drop woff2 files into public/fonts (see
 * styles/fonts.css) — falls back to the system stack until then.
 */

export const fontFamily = {
  base: '"General Sans", -apple-system, "SF Pro Display", "Segoe UI", system-ui, sans-serif',
} as const;

export interface TypeStyle {
  fontSize: string; // fluid clamp()
  lineHeight: number;
  fontWeight: number;
  letterSpacing: string;
}

/**
 * Chapter 2 hierarchy: Display Title, Page Title, Section Title, Card Title,
 * Body, Caption, Metadata, Journal Text. Hierarchy comes from scale and
 * spacing, not weight (Rule: "never rely only on bold text").
 */
export const typeScale: Record<
  'displayTitle' | 'pageTitle' | 'sectionTitle' | 'cardTitle' | 'body' | 'caption' | 'metadata' | 'journalText',
  TypeStyle
> = {
  displayTitle: {
    fontSize: 'clamp(2.25rem, 1.9rem + 1.5vw, 3.5rem)',
    lineHeight: 1.08,
    fontWeight: 600,
    letterSpacing: '-0.02em',
  },
  pageTitle: {
    fontSize: 'clamp(1.75rem, 1.55rem + 0.8vw, 2.5rem)',
    lineHeight: 1.15,
    fontWeight: 600,
    letterSpacing: '-0.015em',
  },
  sectionTitle: {
    fontSize: 'clamp(1.25rem, 1.15rem + 0.4vw, 1.625rem)',
    lineHeight: 1.25,
    fontWeight: 600,
    letterSpacing: '-0.01em',
  },
  cardTitle: {
    fontSize: '1.0625rem',
    lineHeight: 1.35,
    fontWeight: 500,
    letterSpacing: '-0.005em',
  },
  body: {
    fontSize: '0.9375rem',
    lineHeight: 1.55,
    fontWeight: 400,
    letterSpacing: '0em',
  },
  caption: {
    fontSize: '0.8125rem',
    lineHeight: 1.45,
    fontWeight: 400,
    letterSpacing: '0.005em',
  },
  metadata: {
    fontSize: '0.75rem',
    lineHeight: 1.4,
    fontWeight: 500,
    letterSpacing: '0.02em',
  },
  journalText: {
    fontSize: '1.0625rem',
    lineHeight: 1.75,
    fontWeight: 400,
    letterSpacing: '0em',
  },
};
