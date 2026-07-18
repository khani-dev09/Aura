import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Image as ImageIcon } from 'lucide-react';
import { smartCollections, initialCustomCollections } from '@features/collections/mock-data';
import { galleryMemories } from '@features/gallery/mock-data';
import { buildEditorialRows } from '@features/gallery/editorial-layout';
import { GalleryTile } from '@features/gallery/components/GalleryTile';
import { EmptyState } from '@components/EmptyState';

export function CollectionDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const smart = smartCollections.find((c) => c.id === id);
  const custom = initialCustomCollections.find((c) => c.id === id);
  const name = smart?.name ?? custom?.name ?? 'Collection';

  const memories = useMemo(() => {
    if (smart) return galleryMemories.filter(smart.matches).sort((a, b) => b.date.localeCompare(a.date));
    if (custom) return galleryMemories.filter((m) => m.tags?.includes(custom.tag)).sort((a, b) => b.date.localeCompare(a.date));
    return [];
  }, [smart, custom]);

  const rows = useMemo(() => buildEditorialRows(memories), [memories]);

  return (
    <div className="flex flex-col gap-4 pt-4 pb-24 -mx-4">
      <header className="px-4 flex items-center gap-3">
        <button onClick={() => navigate(-1)} aria-label="Back" className="w-9 h-9 rounded-full bg-background-elevated flex items-center justify-center">
          <ChevronLeft size={18} />
        </button>
        <div>
          <h1 className="text-page-title">{name}</h1>
          <p className="text-caption">{memories.length} memories</p>
        </div>
      </header>

      {memories.length === 0 ? (
        <div className="px-4">
          <EmptyState icon={<ImageIcon size={32} />} title="Nothing here yet" description="Memories that match this collection will appear here." />
        </div>
      ) : (
        <div className="flex flex-col gap-1 px-4">
          {rows.map((row, ri) => (
            <div key={ri} className="flex gap-1" style={{ height: row.heightPx }}>
              {row.memories.map((memory, i) => (
                <GalleryTile
                  key={memory.id}
                  memory={memory}
                  selectionMode={false}
                  selected={false}
                  onTap={() => navigate(`/memory/${memory.id}`)}
                  onLongPress={() => navigate(`/memory/${memory.id}`)}
                  style={{ flexGrow: row.weights[i], flexBasis: 0 }}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
