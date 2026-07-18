/**
 * FIXTURE DATA — realistic sample memories spanning years, for Timeline
 * and Gallery UI verification. Replaced by the real Memory schema/query
 * layer in Phase 6/7 (Architecture V3.2 §6); shape is kept close to that
 * schema on purpose so swapping the source later is mechanical.
 */

export type MediaType = 'photo' | 'video' | 'panorama' | 'live' | 'burst';

export interface MemoryFixture {
  id: string;
  title: string;
  date: string; // ISO
  coverImage: string;
  location?: string;
  journalExcerpt?: string;
  mediaType: MediaType;
  isFavorite: boolean;
}

const img = (seed: string, w = 900, h = 1200) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

/** [title, day, mediaType?, favorite?, location?] within a fixed month/year. */
type Entry = [string, number, MediaType?, boolean?, string?];

function build(year: number, month: number, entries: Entry[]): MemoryFixture[] {
  return entries.map(([title, day, mediaType = 'photo', isFavorite = false, location], i) => {
    const seed = `${year}-${month}-${day}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    return {
      id: `m-${year}-${month}-${day}-${i}`,
      title,
      date: new Date(year, month - 1, day, 10 + i).toISOString(),
      coverImage: img(seed, mediaType === 'panorama' ? 1600 : 900, mediaType === 'panorama' ? 700 : 1200),
      location,
      mediaType,
      isFavorite,
      journalExcerpt: undefined,
    };
  });
}

export const memories: MemoryFixture[] = [
  ...build(2026, 7, [
    ["Brother's Wedding — Mehndi Night", 14, 'photo', true, 'Lahore'],
    ['Wedding Prep, Chaos and Laughter', 13, 'burst'],
    ['Village Sunset', 12, 'panorama', true, 'Sheikhupura'],
    ['Late Night Code Before the Wedding', 10, 'photo'],
    ['Eid Morning Prayers', 8, 'photo', false, 'Lahore'],
    ['Rooftop with Friends', 2, 'live'],
  ]),
  ...build(2026, 6, [
    ['Portfolio Shoot — Golden Hour', 20, 'photo', true],
    ['Client Call, First Big Project', 18, 'photo'],
    ['Rain Over the Fields', 9, 'video', false, 'Sheikhupura'],
    ['Cousins Visiting for the Weekend', 3, 'burst'],
  ]),
  ...build(2026, 3, [
    ['New Apartment, First Night', 22, 'photo'],
    ['Coffee with Ahmed', 14, 'photo'],
    ['Rickshaw Ride Through Old Lahore', 5, 'panorama', true, 'Lahore'],
  ]),
  ...build(2025, 12, [
    ['New Year, Rooftop Countdown', 31, 'video', true],
    ['Winter Fog Over the Village', 20, 'panorama', false, 'Sheikhupura'],
    ['Family Dinner', 12, 'photo'],
  ]),
  ...build(2025, 9, [
    ['First Day at the New Job', 15, 'photo', true, 'Lahore'],
    ['Farewell Lunch with University Friends', 1, 'burst'],
  ]),
  ...build(2024, 7, [
    ['University Graduation', 16, 'photo', true, 'Lahore'],
    ['Late Night with Friends Before Graduation', 16, 'video'],
    ['Final Semester Project Demo', 3, 'photo'],
  ]),
  ...build(2023, 11, [
    ['Trip to Murree — Snowfall', 18, 'panorama', true, 'Murree'],
    ['Hot Chai on the Mountain', 18, 'photo'],
    ['Drive Back Through the Clouds', 19, 'video'],
  ]),
  ...build(2022, 7, [
    ['Internship Offer Letter', 22, 'photo', true],
    ['Village Days, Summer Break', 5, 'burst', false, 'Sheikhupura'],
  ]),
  ...build(2021, 7, [
    ['Family Dinner', 14, 'photo'],
    ['Learning Web Development, First Website', 2, 'photo'],
  ]),
  ...build(2019, 8, [
    ['Move to Lahore for University', 25, 'photo', true, 'Lahore'],
    ['Last Village Sunset Before Leaving', 24, 'panorama', false, 'Sheikhupura'],
  ]),
];

export function groupByYearThenMonth(items: MemoryFixture[]) {
  const byYear = new Map<number, Map<number, MemoryFixture[]>>();
  for (const memory of items) {
    const d = new Date(memory.date);
    const year = d.getFullYear();
    const month = d.getMonth();
    if (!byYear.has(year)) byYear.set(year, new Map());
    const byMonth = byYear.get(year)!;
    if (!byMonth.has(month)) byMonth.set(month, []);
    byMonth.get(month)!.push(memory);
  }
  return [...byYear.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, months]) => ({
      year,
      months: [...months.entries()]
        .sort((a, b) => b[0] - a[0])
        .map(([month, monthMemories]) => ({
          month,
          memories: monthMemories.sort((a, b) => +new Date(b.date) - +new Date(a.date)),
        })),
      memoryCount: [...months.values()].reduce((sum, m) => sum + m.length, 0),
      videoCount: [...months.values()].flat().filter((m) => m.mediaType === 'video').length,
    }));
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
