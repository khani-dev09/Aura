/**
 * Fixture-shaped types for Timeline + Gallery. Mirrors the eventual
 * Memory/media_asset schema (Architecture V3.2 §6) closely enough that
 * swapping in real Dexie/Supabase queries later shouldn't require
 * touching these components — only the data source.
 */
export type MediaAspect = 'square' | 'portrait' | 'landscape';

export interface GalleryMemory {
  id: string;
  title: string;
  date: string; // ISO
  coverImage: string;
  aspect: MediaAspect;
  isFavorite?: boolean;
  isVideo?: boolean;
  videoDurationSec?: number;
  isPanorama?: boolean;
  isLivePhoto?: boolean;
  isBurst?: boolean;
  burstCount?: number;
  tags?: string[];
  location?: string;
  camera?: string;
  journalText?: string;
  mood?: 'joyful' | 'peaceful' | 'nostalgic' | 'grateful' | 'excited' | 'reflective';
}

export interface MonthGroup {
  key: string; // e.g. "2026-07"
  year: number;
  month: number; // 0-11
  label: string; // "July"
  memories: GalleryMemory[];
}

export interface YearGroup {
  year: number;
  months: MonthGroup[];
  memoryCount: number;
  coverImage: string;
}
