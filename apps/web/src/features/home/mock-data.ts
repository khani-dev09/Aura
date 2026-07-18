import { useEffect, useState } from 'react';
import type { HomeData, MemoryPreview } from '@features/home/types';
import { galleryMemories } from '@features/gallery/mock-data';

/**
 * MOCK DATA — for UI verification only. Real images/ids come from the
 * media pipeline (Architecture V3.2 §5) once the Memory feature's real
 * data layer lands. Ids/cover images below are pulled from the shared
 * galleryMemories fixture so every Home card opens a real Memory Viewer
 * entry; the narrative copy (title/journal excerpt) stays Home-specific.
 */
function real(seedFragment: string) {
  const match = galleryMemories.find((m) => m.id.includes(seedFragment));
  if (!match) throw new Error(`No fixture memory matches seed "${seedFragment}"`);
  return match;
}

const cover = (seed: string) => `https://picsum.photos/seed/${seed}/900/1200`;

const mockRecentlyAdded: MemoryPreview[] = [
  { id: real('village-sunset').id, title: 'Village Sunset', coverImage: real('village-sunset').coverImage, date: '2026-07-12' },
  { id: real('late-code').id, title: 'Late Night Code', coverImage: real('late-code').coverImage, date: '2026-07-10' },
  { id: real('wed-baraat').id, title: "Brother's Wedding Prep", coverImage: real('wed-baraat').coverImage, date: '2026-07-08' },
  { id: real('portfolio-shoot').id, title: 'Portfolio Shoot', coverImage: real('portfolio-shoot').coverImage, date: '2026-07-05' },
];

const mockData: Omit<HomeData, 'status'> = {
  memoryCount: 1284,
  heroMemory: {
    id: real('wed-nikkah').id,
    title: "Brother's Wedding",
    coverImage: real('wed-mehndi').coverImage,
    date: '2026-07-14',
    location: 'Lahore',
    journalPreview:
      "Today felt like the whole family breathed the same breath at once. I keep thinking I should write more, but some days the photograph says enough on its own.",
  },
  continueJourney: [
    { id: real('wed-walima').id, title: "Brother's Wedding", coverImage: real('wed-walima').coverImage, date: '2026-07-13' },
    { id: real('village-days').id, title: 'Village Sunset', coverImage: real('village-days').coverImage, date: '2026-07-12' },
    { id: real('portfolio-shoot').id, title: 'Portfolio Journey', coverImage: cover('portfolio-2'), date: '2026-06-28' },
  ],
  onThisDay: {
    yearsAgo: 3,
    memories: [
      { id: real('graduation').id, title: 'University Graduation', coverImage: real('graduation').coverImage, date: '2023-07-14' },
      { id: real('friends-night').id, title: 'Late Night with Friends', coverImage: real('friends-night').coverImage, date: '2023-07-14' },
    ],
  },
  recentlyAdded: mockRecentlyAdded,
  favoriteMoment: {
    id: real('eid-morning').id,
    title: 'Eid Morning',
    coverImage: real('eid-morning').coverImage,
    date: '2026-07-01',
    journalPreview: 'The whole street smelled like sheer khurma before 8am.',
  },
  lifeChapters: [
    { id: 'lc1', title: 'University Years', coverImage: cover('university'), dateRange: '2021 — 2025', memoryCount: 412 },
    { id: 'lc2', title: 'Growing Up in the Village', coverImage: cover('village'), dateRange: '2005 — 2018', memoryCount: 268 },
  ],
  collections: [
    { id: 'col1', title: 'Portfolio Work', coverImage: cover('portfolio-collection'), memoryCount: 86 },
    { id: 'col2', title: 'Family Moments', coverImage: cover('family'), memoryCount: 312 },
    { id: 'col3', title: 'Travel', coverImage: cover('travel'), memoryCount: 97 },
  ],
};

const emptyData: Omit<HomeData, 'status'> = {
  memoryCount: 0,
  heroMemory: null,
  continueJourney: [],
  onThisDay: null,
  recentlyAdded: [],
  favoriteMoment: null,
  lifeChapters: [],
  collections: [],
};

/** `?demo=empty` in the URL previews the empty state during QA — dev convenience only. */
export function useHomeData(): HomeData {
  const [status, setStatus] = useState<HomeData['status']>('loading');

  useEffect(() => {
    const timer = window.setTimeout(() => setStatus('ready'), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const forceEmpty = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('demo') === 'empty';

  if (status === 'loading') return { status: 'loading', ...emptyData };
  return { status: forceEmpty ? 'empty' : 'ready', ...(forceEmpty ? emptyData : mockData) };
}
