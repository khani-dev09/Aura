import { motion } from 'framer-motion';
import { motionPresets } from '@design-tokens/motion';
import type { MemoryPreview } from '@features/home/types';

export interface HeroMemoryCardProps {
  memory: MemoryPreview;
  onOpen: () => void;
}

/** Chapter 3 Hero Memory: large premium card, ~40-50% of the initial viewport, glass overlay, journal preview. */
export function HeroMemoryCard({ memory, onOpen }: HeroMemoryCardProps) {
  const dateLabel = new Date(memory.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric' });

  return (
    <motion.button
      {...motionPresets.scaleIn}
      onClick={onOpen}
      className="relative w-full rounded-2xl overflow-hidden text-left block"
      style={{ height: '52vh', minHeight: 380, boxShadow: 'var(--shadow-5)' }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
    >
      <img
        src={memory.coverImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.75) 100%)' }}
      />
      <span className="absolute top-5 left-5 glass-elevated rounded-full px-3 py-1 text-metadata text-text-primary">
        Today&rsquo;s Highlight
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6 glass-modal rounded-t-2xl">
        <p className="text-metadata text-text-tertiary mb-1">
          {dateLabel}
          {memory.location ? ` · ${memory.location}` : ''}
        </p>
        <h2 className="text-page-title mb-2">{memory.title}</h2>
        {memory.journalPreview && (
          <p className="text-journal text-text-secondary line-clamp-2">{memory.journalPreview}</p>
        )}
      </div>
    </motion.button>
  );
}
