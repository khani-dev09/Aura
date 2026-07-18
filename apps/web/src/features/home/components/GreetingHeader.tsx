import { motion } from 'framer-motion';
import { motionPresets } from '@design-tokens/motion';

function getGreeting(hour: number): string {
  if (hour < 5) return 'Still up?';
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  if (hour < 21) return 'Good Evening';
  return 'Good Night';
}

export interface GreetingHeaderProps {
  name?: string;
  memoryCount: number;
  onProfileClick: () => void;
}

/** Chapter 3 Hero Greeting: personal greeting instead of a logo, date/day/memory count beneath. */
export function GreetingHeader({ name, memoryCount, onProfileClick }: GreetingHeaderProps) {
  const now = new Date();
  const greeting = getGreeting(now.getHours());
  const dateLabel = now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <motion.div {...motionPresets.riseIn} className="flex items-start justify-between pt-4 pb-2">
      <div className="flex flex-col gap-1">
        <h1 className="text-display-title">
          {greeting}
          {name ? `, ${name}` : ''}.
        </h1>
        <p className="text-caption text-text-secondary">
          {dateLabel} · {memoryCount.toLocaleString()} memories
        </p>
      </div>
      <button
        onClick={onProfileClick}
        aria-label="Open profile"
        className="glass-elevated w-11 h-11 rounded-full flex items-center justify-center shrink-0 mt-1 transition-transform duration-fast ease-standard active:scale-95"
        style={{ boxShadow: 'var(--shadow-2)' }}
      >
        <span className="text-card-title font-medium">{(name ?? 'A').charAt(0)}</span>
      </button>
    </motion.div>
  );
}
