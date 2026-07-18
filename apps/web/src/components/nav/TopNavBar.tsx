import type { ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@lib/cn';

export interface TopNavBarProps {
  title?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  transparent?: boolean;
}

/** Chapter 5: Top Navigation Bar. Glass, safe-area aware, minimal by default. */
export function TopNavBar({ title, leading, trailing, transparent = false }: TopNavBarProps) {
  return (
    <header
      className={cn('sticky top-0 pt-safe flex items-center gap-3 px-4 py-3', !transparent && 'glass-nav')}
      style={{ zIndex: 'var(--z-nav)' }}
    >
      {leading}
      {title && <h1 className="text-card-title flex-1 truncate">{title}</h1>}
      {!title && <div className="flex-1" />}
      {trailing}
    </header>
  );
}

export function BackButton({ onClick, label = 'Back' }: { onClick: () => void; label?: string }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="flex items-center justify-center w-9 h-9 rounded-full bg-background-elevated text-text-primary transition-transform duration-fast ease-standard active:scale-95"
    >
      <ChevronLeft size={18} />
    </button>
  );
}

export interface SectionTabsProps {
  tabs: { key: string; label: string }[];
  active: string;
  onChange: (key: string) => void;
}

/** Chapter 5: Section Tabs. */
export function SectionTabs({ tabs, active, onChange }: SectionTabsProps) {
  return (
    <div role="tablist" className="flex gap-1 border-b border-border">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          role="tab"
          aria-selected={active === tab.key}
          onClick={() => onChange(tab.key)}
          className={cn(
            'relative px-4 py-2.5 text-caption transition-colors duration-fast ease-standard',
            active === tab.key ? 'text-text-primary' : 'text-text-tertiary',
          )}
        >
          {tab.label}
          {active === tab.key && (
            <span className="absolute left-3 right-3 -bottom-px h-0.5 rounded-full bg-accent" />
          )}
        </button>
      ))}
    </div>
  );
}
