import { motion } from 'framer-motion';
import type { OnThisDayGroup } from '@features/home/types';

export interface OnThisDaySectionProps {
  group: OnThisDayGroup;
  onSelect: (memoryId: string) => void;
}

/** Chapter 3: "Three years ago today… present memories in a cinematic card layout." */
export function OnThisDaySection({ group, onSelect }: OnThisDaySectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-section-title px-1">
        {group.yearsAgo} {group.yearsAgo === 1 ? 'year' : 'years'} ago today&hellip;
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory scrollbar-none">
        {group.memories.map((memory, i) => (
          <motion.button
            key={memory.id}
            onClick={() => onSelect(memory.id)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
            whileTap={{ scale: 0.97 }}
            className="relative shrink-0 snap-start rounded-xl overflow-hidden text-left"
            style={{ width: 260, height: 320, boxShadow: 'var(--shadow-3)' }}
          >
            <img src={memory.coverImage} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.7) 100%)' }}
            />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-card-title text-white">{memory.title}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
