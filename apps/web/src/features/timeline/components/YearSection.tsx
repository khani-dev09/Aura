import { motion } from 'framer-motion';
import type { YearGroup } from '@features/gallery/types';
import { MonthSection } from '@features/timeline/components/MonthSection';

export interface YearSectionProps {
  year: YearGroup;
  onSelect: (id: string) => void;
}

/** Chapter 3 Timeline Year View: generous space, cover photograph, memory count. Never a file browser. */
export function YearSection({ year, onSelect }: YearSectionProps) {
  return (
    <section className="flex flex-col gap-5">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-2xl overflow-hidden"
        style={{ height: 220, boxShadow: 'var(--shadow-4)' }}
      >
        <img src={year.coverImage} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.75) 100%)' }}
        />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h2 className="text-display-title text-white">{year.year}</h2>
          <p className="text-caption text-white/75 mt-1">{year.memoryCount} memories</p>
        </div>
      </motion.div>

      <div className="flex flex-col gap-8">
        {year.months.map((month) => (
          <MonthSection key={month.key} month={month} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}
