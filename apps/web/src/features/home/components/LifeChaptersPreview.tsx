import { motion } from 'framer-motion';
import type { LifeChapterPreview } from '@features/home/types';

export function LifeChaptersPreview({
  chapters,
  onSelect,
  onSeeAll,
}: {
  chapters: LifeChapterPreview[];
  onSelect: (id: string) => void;
  onSeeAll: () => void;
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-end justify-between px-1">
        <h3 className="text-section-title">Life Chapters</h3>
        <button onClick={onSeeAll} className="text-caption text-accent">
          See all
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory scrollbar-none">
        {chapters.map((chapter) => (
          <motion.button
            key={chapter.id}
            onClick={() => onSelect(chapter.id)}
            whileTap={{ scale: 0.97 }}
            className="relative shrink-0 snap-start rounded-xl overflow-hidden text-left"
            style={{ width: 200, height: 260, boxShadow: 'var(--shadow-3)' }}
          >
            <img src={chapter.coverImage} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.75) 100%)' }}
            />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-card-title text-white">{chapter.title}</p>
              <p className="text-metadata text-white/70 mt-0.5">
                {chapter.dateRange} · {chapter.memoryCount}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
