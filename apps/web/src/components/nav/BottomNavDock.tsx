import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@lib/cn';

export interface NavDockItem {
  key: string;
  label: string;
  icon: ReactNode;
  active: boolean;
  onClick: () => void;
}

export interface BottomNavDockProps {
  items: NavDockItem[];
}

/** Chapter 5: "Bottom Navigation Dock / Floating Glass Dock. Navigation should always remain minimal." */
export function BottomNavDock({ items }: BottomNavDockProps) {
  return (
    <nav
      className="fixed left-1/2 -translate-x-1/2 glass-nav rounded-full flex items-center gap-1 px-2 py-2"
      style={{
        bottom: 'calc(1rem + var(--safe-bottom))',
        zIndex: 'var(--z-nav)',
        boxShadow: 'var(--shadow-4)',
      }}
      aria-label="Primary"
    >
      {items.map((item) => (
        <button
          key={item.key}
          onClick={item.onClick}
          aria-current={item.active ? 'page' : undefined}
          className={cn(
            'relative flex flex-col items-center justify-center w-14 h-12 rounded-full transition-colors duration-fast ease-standard',
            item.active ? 'text-accent' : 'text-text-tertiary',
          )}
        >
          {item.active && (
            <motion.span
              layoutId="nav-active-glow"
              className="absolute inset-0 rounded-full shadow-glow bg-accent/10"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          )}
          <span className="relative z-10">{item.icon}</span>
          <span className="relative z-10 text-[10px] mt-0.5">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
