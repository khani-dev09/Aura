import { motion } from 'framer-motion';
import type { MonthGroup } from '@features/gallery/types';
import { GalleryTile } from '@features/gallery/components/GalleryTile';

export interface MonthSectionProps {
  month: MonthGroup;
  onSelect: (id: string) => void;
}

/** Chapter 3 Timeline: "beautiful sticky month headers." */
export function MonthSection({ month, onSelect }: MonthSectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <div className="sticky top-14 z-10 -mx-4 px-4 py-2 glass-nav">
        <div className="flex items-baseline justify-between">
          <h3 className="text-card-title">{month.label}</h3>
          <span className="text-metadata">{month.memories.length} memories</span>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-1 px-0">
        {month.memories.map((memory, i) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.04 }}
          >
            <GalleryTile
              memory={memory}
              selectionMode={false}
              selected={false}
              onTap={() => onSelect(memory.id)}
              onLongPress={() => onSelect(memory.id)}
              className="aspect-square"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
