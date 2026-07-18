import { useMemo, useRef, useState } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { Clock } from 'lucide-react';
import { galleryMemories } from '@features/gallery/mock-data';
import { groupByYearMonth } from '@features/gallery/mock-data';
import { YearSection } from '@features/timeline/components/YearSection';
import { EmptyState } from '@components/EmptyState';
import { Skeleton } from '@components/Loader';
import { useToast } from '@components/Toast';

export function TimelineScreen() {
  const toast = useToast();
  const [loading] = useState(false);
  const years = useMemo(() => groupByYearMonth(galleryMemories), []);
  const parentRef = useRef<HTMLDivElement>(null);

  /** Architecture V3.2 §3/§4: dynamic measurement since each year's height varies with month/memory count. */
  const virtualizer = useWindowVirtualizer({
    count: years.length,
    estimateSize: () => 900,
    overscan: 2,
    scrollMargin: parentRef.current?.offsetTop ?? 0,
  });

  function openMemory(id: string) {
    toast.show(`Opens memory "${id}" in the Memory Viewer — lands in a later phase.`);
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-8 pt-4">
        <Skeleton className="w-full h-56 rounded-2xl" />
        <div className="grid grid-cols-4 gap-1">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square" />
          ))}
        </div>
      </div>
    );
  }

  if (years.length === 0) {
    return (
      <EmptyState
        icon={<Clock size={32} />}
        title="Your timeline starts here"
        description="Once you add memories, they'll be organized beautifully by year and month."
      />
    );
  }

  return (
    <div ref={parentRef} className="pt-2">
      <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {virtualizer.getVirtualItems().map((virtualRow) => (
          <div
            key={virtualRow.key}
            ref={virtualizer.measureElement}
            data-index={virtualRow.index}
            className="absolute left-0 right-0 pb-10"
            style={{ transform: `translateY(${virtualRow.start - virtualizer.options.scrollMargin}px)` }}
          >
            <YearSection year={years[virtualRow.index]} onSelect={openMemory} />
          </div>
        ))}
      </div>
    </div>
  );
}
