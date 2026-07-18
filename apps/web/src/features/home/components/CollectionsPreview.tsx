import { motion } from 'framer-motion';
import type { CollectionPreview } from '@features/home/types';

export function CollectionsPreview({
  collections,
  onSelect,
  onSeeAll,
}: {
  collections: CollectionPreview[];
  onSelect: (id: string) => void;
  onSeeAll: () => void;
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-end justify-between px-1">
        <h3 className="text-section-title">Collections</h3>
        <button onClick={onSeeAll} className="text-caption text-accent">
          See all
        </button>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {collections.map((collection) => (
          <motion.button
            key={collection.id}
            onClick={() => onSelect(collection.id)}
            whileTap={{ scale: 0.96 }}
            className="relative rounded-lg overflow-hidden aspect-[3/4] text-left"
            style={{ boxShadow: 'var(--shadow-2)' }}
          >
            <img src={collection.coverImage} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.7) 100%)' }}
            />
            <div className="absolute inset-x-0 bottom-0 p-2.5">
              <p className="text-caption text-white truncate">{collection.title}</p>
              <p className="text-metadata text-white/60">{collection.memoryCount}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
