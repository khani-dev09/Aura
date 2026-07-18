/**
 * AURA Glass System — Chapter 2.
 * Six surface levels (Background, Glass Surface, Elevated Glass, Modal
 * Surface, Navigation Surface, Overlay Surface), each with distinct
 * blur/transparency so depth is felt subconsciously, never announced.
 *
 * Performance note (Architecture V3.2 §3): live backdrop-filter is
 * reserved for the small number of focused surfaces below (nav, modal,
 * viewer, active card). Scrolling grids use pre-rendered blurred
 * snapshots instead — see components/GlassSurface for the static variant.
 */
export interface GlassLevel {
  blur: string;
  saturation: string;
  borderOpacity: number;
}

export const glassLevels: Record<'surface' | 'elevated' | 'modal' | 'nav' | 'overlay', GlassLevel> = {
  surface: { blur: '16px', saturation: '140%', borderOpacity: 0.08 },
  elevated: { blur: '24px', saturation: '150%', borderOpacity: 0.1 },
  modal: { blur: '32px', saturation: '160%', borderOpacity: 0.12 },
  nav: { blur: '28px', saturation: '150%', borderOpacity: 0.1 },
  overlay: { blur: '40px', saturation: '120%', borderOpacity: 0 },
};

/** Optional subtle noise texture (Chapter 2: "slight noise texture (optional)") to keep glass from feeling fake/flat. */
export const noiseOpacity = { light: 0.02, dark: 0.035 } as const;
