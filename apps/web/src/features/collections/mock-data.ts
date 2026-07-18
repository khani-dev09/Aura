import { galleryMemories } from '@features/gallery/mock-data';
import type { GalleryMemory } from '@features/gallery/types';

export interface SmartCollection {
  id: string;
  name: string;
  icon: 'heart' | 'plane' | 'users' | 'leaf';
  matches: (m: GalleryMemory) => boolean;
}

export const smartCollections: SmartCollection[] = [
  { id: 'favorites', name: 'Favorites', icon: 'heart', matches: (m) => !!m.isFavorite },
  { id: 'trips', name: 'Trips', icon: 'plane', matches: (m) => !!m.tags?.includes('travel') },
  { id: 'family', name: 'Family', icon: 'users', matches: (m) => !!m.tags?.includes('family') },
  { id: 'nature', name: 'Nature', icon: 'leaf', matches: (m) => !!m.tags?.includes('nature') },
];

export interface CustomCollection {
  id: string;
  name: string;
  tag: string;
}

export const initialCustomCollections: CustomCollection[] = [
  { id: 'col-university', name: 'University Years', tag: 'university' },
  { id: 'col-work', name: 'Work & Milestones', tag: 'work' },
  { id: 'col-village', name: 'The Village', tag: 'village' },
];

export function memoriesFor(matcher: (m: GalleryMemory) => boolean): GalleryMemory[] {
  return galleryMemories.filter(matcher).sort((a, b) => b.date.localeCompare(a.date));
}
