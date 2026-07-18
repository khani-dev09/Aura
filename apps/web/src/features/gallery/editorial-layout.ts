import type { GalleryMemory } from '@features/gallery/types';

export interface GalleryRow {
  memories: GalleryMemory[];
  weights: number[];
  heightPx: number;
}

/** Repeating rhythm inspired by Apple Photos' "Featured" layout — width varies, height stays constant per row. */
const PATTERNS: { weights: number[]; heightPx: number }[] = [
  { weights: [1, 1, 1], heightPx: 168 },
  { weights: [2, 1], heightPx: 208 },
  { weights: [1, 1, 1, 1], heightPx: 140 },
  { weights: [1, 2], heightPx: 208 },
  { weights: [1, 1], heightPx: 240 },
];

/** Groups a flat memory list into editorial rows with a deterministic, non-repetitive-feeling rhythm. */
export function buildEditorialRows(memories: GalleryMemory[]): GalleryRow[] {
  const rows: GalleryRow[] = [];
  let i = 0;
  let patternIndex = 0;

  while (i < memories.length) {
    const pattern = PATTERNS[patternIndex % PATTERNS.length];
    const slice = memories.slice(i, i + pattern.weights.length);
    if (slice.length === 0) break;
    rows.push({
      memories: slice,
      weights: pattern.weights.slice(0, slice.length),
      heightPx: pattern.heightPx,
    });
    i += slice.length;
    patternIndex += 1;
  }

  return rows;
}
