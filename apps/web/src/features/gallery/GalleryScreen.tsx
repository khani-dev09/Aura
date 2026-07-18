import { useMemo, useRef, useState } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';
import { galleryMemories } from '@features/gallery/mock-data';
import { buildEditorialRows } from '@features/gallery/editorial-layout';
import { GalleryTile } from '@features/gallery/components/GalleryTile';
import { SelectionToolbar } from '@features/gallery/components/SelectionToolbar';
import { EmptyState } from '@components/EmptyState';
import { Skeleton } from '@components/Loader';
import { useToast } from '@components/Toast';

const ROW_GAP = 4;

export function GalleryScreen() {
  const toast = useToast();
  const [loading] = useState(false);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const rows = useMemo(() => buildEditorialRows(galleryMemories), []);
  const parentRef = useRef<HTMLDivElement>(null);

  /** Architecture V3.2 §3: virtualize so archive size never affects scroll performance.
      Window-based since the app scrolls at the page level (matches Home / scroll restoration). */
  const virtualizer = useWindowVirtualizer({
    count: rows.length,
    estimateSize: (i) => rows[i].heightPx + ROW_GAP,
    overscan: 6,
    scrollMargin: parentRef.current?.offsetTop ?? 0,
  });

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function enterSelectionMode(id: string) {
    setSelectionMode(true);
    setSelected(new Set([id]));
  }

  function handleTap(id: string) {
    if (selectionMode) {
      toggleSelect(id);
    } else {
      toast.show('Opens Memory Viewer — shared-element transition lands with that feature.');
    }
  }

  function exitSelection() {
    setSelectionMode(false);
    setSelected(new Set());
  }

  if (loading) {
    return (
      <div className="grid grid-cols-3 gap-1 pt-4">
        {Array.from({ length: 15 }).map((_, i) => (
          <Skeleton key={i} className="aspect-square" />
        ))}
      </div>
    );
  }

  if (galleryMemories.length === 0) {
    return (
      <EmptyState
        icon={<ImageIcon size={32} />}
        title="No photos yet"
        description="Photos and videos you add will appear here in a beautiful, editorial layout."
      />
    );
  }

  return (
    <LayoutGroup>
      <div className="flex flex-col -mx-4">
        <AnimatePresence>
          {selectionMode && (
            <SelectionToolbar
              count={selected.size}
              onCancel={exitSelection}
              onAction={(action) => {
                toast.show(`${action[0].toUpperCase()}${action.slice(1)} — wired once the data layer lands.`);
                exitSelection();
              }}
            />
          )}
        </AnimatePresence>

        <div ref={parentRef} className="px-4 pt-2">
          <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
            {virtualizer.getVirtualItems().map((virtualRow) => {
              const row = rows[virtualRow.index];
              return (
                <motion.div
                  key={virtualRow.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 right-0 flex gap-1"
                  style={{
                    transform: `translateY(${virtualRow.start - virtualizer.options.scrollMargin}px)`,
                    height: row.heightPx,
                  }}
                >
                  {row.memories.map((memory, i) => (
                    <GalleryTile
                      key={memory.id}
                      memory={memory}
                      selectionMode={selectionMode}
                      selected={selected.has(memory.id)}
                      onTap={() => handleTap(memory.id)}
                      onLongPress={() => (selectionMode ? toggleSelect(memory.id) : enterSelectionMode(memory.id))}
                      style={{ flexGrow: row.weights[i], flexBasis: 0 }}
                    />
                  ))}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </LayoutGroup>
  );
}
