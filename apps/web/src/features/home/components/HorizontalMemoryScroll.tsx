import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { MemoryPreview } from '@features/home/types';

export function MemoryTile({ memory, onClick, wide = false }: { memory: MemoryPreview; onClick: () => void; wide?: boolean }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      className="relative shrink-0 rounded-lg overflow-hidden text-left"
      style={{ width: wide ? 220 : 148, height: wide ? 150 : 190, boxShadow: 'var(--shadow-2)' }}
    >
      <img src={memory.coverImage} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.65) 100%)' }}
      />
      <div className="absolute inset-x-0 bottom-0 p-3">
        <p className="text-card-title text-white truncate">{memory.title}</p>
      </div>
    </motion.button>
  );
}

export interface HorizontalMemoryScrollProps {
  title: string;
  subtitle?: string;
  memories: MemoryPreview[];
  onSelect: (memory: MemoryPreview) => void;
  action?: ReactNode;
  wide?: boolean;
}

export function HorizontalMemoryScroll({ title, subtitle, memories, onSelect, action, wide }: HorizontalMemoryScrollProps) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-end justify-between px-1">
        <div>
          <h3 className="text-section-title">{title}</h3>
          {subtitle && <p className="text-caption">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory scrollbar-none">
        {memories.map((memory) => (
          <div key={memory.id} className="snap-start">
            <MemoryTile memory={memory} onClick={() => onSelect(memory)} wide={wide} />
          </div>
        ))}
      </div>
    </section>
  );
}
