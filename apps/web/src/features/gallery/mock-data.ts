import type { GalleryMemory, MediaAspect, YearGroup } from '@features/gallery/types';

const img = (seed: string, aspect: MediaAspect) => {
  const size: Record<MediaAspect, string> = {
    square: '900/900',
    portrait: '900/1200',
    landscape: '1200/900',
  };
  return `https://picsum.photos/seed/${seed}/${size[aspect]}`;
};

/**
 * Hand-curated so the archive reads like a real life, not a data
 * generator — recurring series (a wedding, a village trip, university
 * years) with dates spread 2021–2026 for real Year/Month grouping.
 */
interface Seed {
  title: string;
  date: string;
  aspect: MediaAspect;
  seed: string;
  favorite?: boolean;
  video?: number;
  pano?: boolean;
  live?: boolean;
  burst?: number;
  tags?: string[];
  location?: string;
  camera?: string;
  journal?: string;
  mood?: GalleryMemory['mood'];
}

const seeds: Seed[] = [
  // 2026 — Brother's Wedding week
  { title: "Mehndi Night", date: '2026-07-14', aspect: 'landscape', seed: 'wed-mehndi', favorite: true,
    tags: ['family', 'wedding', 'celebration'], location: 'Lahore', camera: 'Sony A7 IV',
    mood: 'joyful', journal: 'The courtyard was lit gold by sunset, and for a moment everyone just stood still, laughing at nothing in particular. I kept thinking — remember this exact light.' },
  { title: "Baraat Preparations", date: '2026-07-13', aspect: 'portrait', seed: 'wed-baraat',
    tags: ['family', 'wedding'], location: 'Lahore', camera: 'iPhone 15 Pro' },
  { title: "Family Portrait", date: '2026-07-13', aspect: 'square', seed: 'wed-family', burst: 5,
    tags: ['family', 'wedding'], location: 'Lahore', camera: 'iPhone 15 Pro', mood: 'grateful' },
  { title: "Walima Dinner", date: '2026-07-15', aspect: 'landscape', seed: 'wed-walima', video: 48,
    tags: ['family', 'wedding', 'celebration'], location: 'Lahore', camera: 'Sony A7 IV' },
  { title: "Late Night Laughter", date: '2026-07-14', aspect: 'portrait', seed: 'wed-laughter', live: true,
    tags: ['friends', 'wedding'], location: 'Lahore', camera: 'iPhone 15 Pro', mood: 'joyful' },
  { title: "Nikkah Ceremony", date: '2026-07-12', aspect: 'landscape', seed: 'wed-nikkah', favorite: true,
    tags: ['family', 'wedding', 'milestone'], location: 'Lahore', camera: 'Sony A7 IV', mood: 'grateful',
    journal: "Watched my brother's hands shake signing the nikkahnama. Twenty-eight years of knowing him and I've never seen him that quiet." },

  // 2026 — everyday life
  { title: "Village Sunset", date: '2026-06-02', aspect: 'landscape', seed: 'village-sunset', favorite: true,
    tags: ['village', 'nature', 'family'], location: 'Chak 52, Punjab', camera: 'iPhone 15 Pro', mood: 'peaceful',
    journal: 'The wheat fields turned the color of the sky for about four minutes. Nobody else on the roof noticed until I pointed it out.' },
  { title: "Rooftop with Friends", date: '2026-05-18', aspect: 'square', seed: 'rooftop-friends',
    tags: ['friends', 'city'], location: 'Lahore', camera: 'iPhone 15 Pro', mood: 'joyful' },
  { title: "Late Night Code", date: '2026-05-02', aspect: 'portrait', seed: 'late-code',
    tags: ['work', 'milestone'], location: 'Home', camera: 'iPhone 13', mood: 'reflective',
    journal: 'Shipped the thing I said I would ship by March. Two months late but it works, and honestly that feels like the whole point.' },
  { title: "Eid Morning", date: '2026-03-20', aspect: 'landscape', seed: 'eid-morning', favorite: true,
    tags: ['family', 'tradition', 'celebration'], location: 'Lahore', camera: 'iPhone 15 Pro', mood: 'grateful' },
  { title: "Eid Prayers", date: '2026-03-20', aspect: 'portrait', seed: 'eid-prayers', burst: 3,
    tags: ['family', 'tradition'], location: 'Lahore', camera: 'iPhone 15 Pro' },
  { title: "Portfolio Shoot", date: '2026-02-11', aspect: 'square', seed: 'portfolio-shoot',
    tags: ['work', 'milestone'], location: 'Lahore', camera: 'Sony A7 IV' },
  { title: "Winter Fog, Lahore", date: '2026-01-08', aspect: 'landscape', seed: 'winter-fog', pano: true,
    tags: ['city', 'nature'], location: 'Lahore', camera: 'iPhone 15 Pro', mood: 'peaceful' },

  // 2025 — travel + university
  { title: "Trip to Murree", date: '2025-11-22', aspect: 'landscape', seed: 'murree-trip', video: 76,
    tags: ['travel', 'friends', 'mountains'], location: 'Murree', camera: 'iPhone 13', mood: 'excited' },
  { title: "Snowfall at Murree", date: '2025-11-23', aspect: 'portrait', seed: 'murree-snow', pano: true,
    tags: ['travel', 'nature', 'mountains'], location: 'Murree', camera: 'iPhone 13', mood: 'peaceful',
    journal: "First snow either of us had seen in three years. We stood there too long and both caught colds — worth it." },
  { title: "University Farewell", date: '2025-06-30', aspect: 'square', seed: 'uni-farewell', favorite: true,
    tags: ['university', 'friends', 'milestone'], location: 'LUMS, Lahore', camera: 'iPhone 13', mood: 'nostalgic',
    journal: 'Four years compressed into one afternoon of photos nobody wanted to stop taking. I already miss a place I have not left yet.' },
  { title: "Final Semester Late Nights", date: '2025-05-14', aspect: 'portrait', seed: 'uni-lastsem',
    tags: ['university', 'work'], location: 'LUMS, Lahore', camera: 'iPhone 13' },
  { title: "Cricket with Cousins", date: '2025-04-06', aspect: 'landscape', seed: 'cricket-cousins', video: 34,
    tags: ['family', 'friends'], location: 'Chak 52, Punjab', camera: 'iPhone 13', mood: 'joyful' },
  { title: "Iftar at Home", date: '2025-03-15', aspect: 'square', seed: 'iftar-home',
    tags: ['family', 'tradition'], location: 'Lahore', camera: 'iPhone 13' },

  // 2024 — university years
  { title: "University Graduation", date: '2024-07-16', aspect: 'landscape', seed: 'graduation', favorite: true,
    tags: ['university', 'milestone', 'family'], location: 'LUMS, Lahore', camera: 'Sony A7 IV', mood: 'grateful',
    journal: "Four years, one degree, and a hat that didn't fit. Ammi cried before I even crossed the stage." },
  { title: "Graduation with Friends", date: '2024-07-16', aspect: 'square', seed: 'grad-friends', burst: 4,
    tags: ['university', 'friends', 'milestone'], location: 'LUMS, Lahore', camera: 'iPhone 13' },
  { title: "First Internship Offer", date: '2024-03-02', aspect: 'portrait', seed: 'internship',
    tags: ['work', 'milestone'], location: 'Lahore', camera: 'iPhone 13', mood: 'excited' },
  { title: "Late Night with Friends", date: '2024-01-20', aspect: 'landscape', seed: 'friends-night', live: true,
    tags: ['friends', 'university'], location: 'Lahore', camera: 'iPhone 13' },

  // 2023
  { title: "Karachi Coastline", date: '2023-12-12', aspect: 'landscape', seed: 'karachi-coast', pano: true,
    tags: ['travel', 'nature'], location: 'Karachi', camera: 'iPhone 13', mood: 'peaceful' },
  { title: "Family Dinner", date: '2023-09-08', aspect: 'square', seed: 'family-dinner',
    tags: ['family'], location: 'Lahore', camera: 'iPhone 13' },
  { title: "Hostel Room, First Year", date: '2023-08-19', aspect: 'portrait', seed: 'hostel-room',
    tags: ['university', 'milestone'], location: 'LUMS, Lahore', camera: 'iPhone 13', mood: 'nostalgic' },
  { title: "Basant on the Roof", date: '2023-02-14', aspect: 'landscape', seed: 'basant-roof', video: 22,
    tags: ['tradition', 'friends'], location: 'Lahore', camera: 'iPhone 13' },

  // 2021–2022 — village life / childhood echoes
  { title: "Village Days", date: '2022-08-04', aspect: 'landscape', seed: 'village-days', favorite: true,
    tags: ['village', 'family', 'nature'], location: 'Chak 52, Punjab', camera: 'iPhone 11', mood: 'nostalgic' },
  { title: "Grandmother's Courtyard", date: '2022-06-11', aspect: 'square', seed: 'grandmother-courtyard',
    tags: ['village', 'family'], location: 'Chak 52, Punjab', camera: 'iPhone 11', mood: 'peaceful',
    journal: "Dadi still keeps the same charpai in the same corner. Some things in that courtyard have not moved in twenty years, and I hope they never do." },
  { title: "Wheat Harvest", date: '2021-05-02', aspect: 'landscape', seed: 'wheat-harvest',
    tags: ['village', 'nature'], location: 'Chak 52, Punjab', camera: 'iPhone 11' },
  { title: "School Farewell", date: '2021-03-27', aspect: 'portrait', seed: 'school-farewell', burst: 6,
    tags: ['milestone', 'friends'], location: 'Lahore', camera: 'iPhone 11', mood: 'nostalgic' },
];

const fallbackCameras = ['iPhone 15 Pro', 'iPhone 13', 'Sony A7 IV', 'iPhone 11'];
const fallbackLocations = ['Lahore', 'Karachi', 'Chak 52, Punjab', 'Islamabad'];

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function hashIndex(seed: string, mod: number) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h % mod;
}

export const galleryMemories: GalleryMemory[] = seeds.map((s, i) => ({
  id: `mem-${i}-${s.seed}`,
  title: s.title,
  date: s.date,
  coverImage: img(s.seed, s.aspect),
  aspect: s.aspect,
  isFavorite: s.favorite,
  isVideo: !!s.video,
  videoDurationSec: s.video,
  isPanorama: s.pano,
  isLivePhoto: s.live,
  isBurst: !!s.burst,
  burstCount: s.burst,
  tags: s.tags ?? ['memory'],
  location: s.location ?? fallbackLocations[hashIndex(s.seed, fallbackLocations.length)],
  camera: s.camera ?? fallbackCameras[hashIndex(s.seed + 'c', fallbackCameras.length)],
  journalText: s.journal,
  mood: s.mood,
}));

/** Chapter 3: Year -> Month grouping used by both Timeline and (optionally) Gallery filters. */
export function groupByYearMonth(memories: GalleryMemory[]): YearGroup[] {
  const byYear = new Map<number, Map<number, GalleryMemory[]>>();

  for (const memory of [...memories].sort((a, b) => b.date.localeCompare(a.date))) {
    const d = new Date(memory.date);
    const year = d.getFullYear();
    const month = d.getMonth();
    if (!byYear.has(year)) byYear.set(year, new Map());
    const months = byYear.get(year)!;
    if (!months.has(month)) months.set(month, []);
    months.get(month)!.push(memory);
  }

  return Array.from(byYear.entries())
    .sort(([a], [b]) => b - a)
    .map(([year, months]) => {
      const monthGroups = Array.from(months.entries())
        .sort(([a], [b]) => b - a)
        .map(([month, mems]) => ({
          key: `${year}-${String(month + 1).padStart(2, '0')}`,
          year,
          month,
          label: monthNames[month],
          memories: mems,
        }));
      const allMemories = monthGroups.flatMap((m) => m.memories);
      return {
        year,
        months: monthGroups,
        memoryCount: allMemories.length,
        coverImage: allMemories[0]?.coverImage ?? '',
      };
    });
}
