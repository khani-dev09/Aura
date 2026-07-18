/**
 * Preview-shaped types for the Home screen only. These are intentionally
 * lighter than the eventual Memory/Collection/LifeChapter schema (Zod,
 * Architecture V3.2 §6) — Home only ever needs enough to render a card.
 */
export interface MemoryPreview {
  id: string;
  title: string;
  coverImage: string;
  date: string; // ISO
  location?: string;
  journalPreview?: string;
}

export interface LifeChapterPreview {
  id: string;
  title: string;
  coverImage: string;
  dateRange: string;
  memoryCount: number;
}

export interface CollectionPreview {
  id: string;
  title: string;
  coverImage: string;
  memoryCount: number;
}

export interface OnThisDayGroup {
  yearsAgo: number;
  memories: MemoryPreview[];
}

export type HomeStatus = 'loading' | 'empty' | 'ready';

export interface HomeData {
  status: HomeStatus;
  memoryCount: number;
  heroMemory: MemoryPreview | null;
  continueJourney: MemoryPreview[];
  onThisDay: OnThisDayGroup | null;
  recentlyAdded: MemoryPreview[];
  favoriteMoment: MemoryPreview | null;
  lifeChapters: LifeChapterPreview[];
  collections: CollectionPreview[];
}
