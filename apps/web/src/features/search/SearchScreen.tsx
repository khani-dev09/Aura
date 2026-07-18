import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search as SearchIcon } from 'lucide-react';
import { galleryMemories } from '@features/gallery/mock-data';
import { SearchBar, FilterChip } from '@components/SearchBar';
import { GalleryTile } from '@features/gallery/components/GalleryTile';
import { EmptyState } from '@components/EmptyState';

const RECENT_KEY = 'aura:recent-searches';
const ALL_TAGS = Array.from(new Set(galleryMemories.flatMap((m) => m.tags ?? []))).sort();
const ALL_LOCATIONS = Array.from(new Set(galleryMemories.map((m) => m.location).filter(Boolean))) as string[];
const ALL_YEARS = Array.from(new Set(galleryMemories.map((m) => new Date(m.date).getFullYear()))).sort((a, b) => b - a);
const MEDIA_TYPES = ['Photo', 'Video', 'Panorama', 'Live Photo', 'Burst'] as const;

function readRecent(): string[] {
  try {
    return JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? '[]');
  } catch {
    return [];
  }
}

export function SearchScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [year, setYear] = useState<number | null>(null);
  const [tag, setTag] = useState<string | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<(typeof MEDIA_TYPES)[number] | null>(null);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [recent, setRecent] = useState<string[]>(() => readRecent());

  const hasFilters = !!(query || year || tag || location || mediaType || favoritesOnly);

  useEffect(() => {
    if (!query.trim()) return;
    const timer = window.setTimeout(() => {
      setRecent((prev) => {
        const next = [query.trim(), ...prev.filter((r) => r !== query.trim())].slice(0, 6);
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
        return next;
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [query]);

  const results = useMemo(() => {
    if (!hasFilters) return [];
    return galleryMemories.filter((m) => {
      if (query && !m.title.toLowerCase().includes(query.toLowerCase()) && !m.tags?.some((t) => t.includes(query.toLowerCase()))) return false;
      if (year && new Date(m.date).getFullYear() !== year) return false;
      if (tag && !m.tags?.includes(tag)) return false;
      if (location && m.location !== location) return false;
      if (favoritesOnly && !m.isFavorite) return false;
      if (mediaType === 'Photo' && (m.isVideo || m.isPanorama)) return false;
      if (mediaType === 'Video' && !m.isVideo) return false;
      if (mediaType === 'Panorama' && !m.isPanorama) return false;
      if (mediaType === 'Live Photo' && !m.isLivePhoto) return false;
      if (mediaType === 'Burst' && !m.isBurst) return false;
      return true;
    });
  }, [query, year, tag, location, mediaType, favoritesOnly, hasFilters]);

  return (
    <div className="flex flex-col gap-6 pt-4 pb-24">
      <SearchBar value={query} onChange={setQuery} placeholder="Search titles, tags, places" />

      <div className="flex flex-col gap-3">
        <FilterRow label="Year">
          {ALL_YEARS.map((y) => (
            <FilterChip key={y} label={String(y)} active={year === y} onClick={() => setYear(year === y ? null : y)} />
          ))}
        </FilterRow>
        <FilterRow label="Tags">
          {ALL_TAGS.map((t) => (
            <FilterChip key={t} label={t} active={tag === t} onClick={() => setTag(tag === t ? null : t)} />
          ))}
        </FilterRow>
        <FilterRow label="Location">
          {ALL_LOCATIONS.map((l) => (
            <FilterChip key={l} label={l} active={location === l} onClick={() => setLocation(location === l ? null : l)} />
          ))}
        </FilterRow>
        <FilterRow label="Media type">
          {MEDIA_TYPES.map((t) => (
            <FilterChip key={t} label={t} active={mediaType === t} onClick={() => setMediaType(mediaType === t ? null : t)} />
          ))}
          <FilterChip label="Favorites" active={favoritesOnly} onClick={() => setFavoritesOnly((v) => !v)} />
        </FilterRow>
      </div>

      <AnimatePresence mode="wait">
        {!hasFilters ? (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-6">
            {recent.length > 0 && (
              <div className="flex flex-col gap-2">
                <h3 className="text-metadata">Recent searches</h3>
                <div className="flex flex-wrap gap-2">
                  {recent.map((r) => (
                    <FilterChip key={r} label={r} onClick={() => setQuery(r)} />
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-col gap-2">
              <h3 className="text-metadata">Suggestions</h3>
              <div className="flex flex-wrap gap-2">
                {ALL_TAGS.slice(0, 8).map((t) => (
                  <FilterChip key={t} label={t} onClick={() => setTag(t)} />
                ))}
              </div>
            </div>
          </motion.div>
        ) : results.length === 0 ? (
          <motion.div key="no-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <EmptyState icon={<SearchIcon size={32} />} title="No matches" description="Try a different word, tag, or filter combination." />
          </motion.div>
        ) : (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
            <p className="text-caption">{results.length} results</p>
            <div className="grid grid-cols-3 gap-1">
              {results.map((m) => (
                <GalleryTile
                  key={m.id}
                  memory={m}
                  selectionMode={false}
                  selected={false}
                  onTap={() => navigate(`/memory/${m.id}`)}
                  onLongPress={() => navigate(`/memory/${m.id}`)}
                  className="aspect-square"
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="text-metadata">{label}</h3>
      <div className="flex gap-2 overflow-x-auto scrollbar-none -mx-4 px-4">{children}</div>
    </div>
  );
}
