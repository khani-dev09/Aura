import type { ReactNode } from 'react';
import { Search, Clock, Layers, Heart, BarChart3, BookOpen, Sparkles } from 'lucide-react';

interface QuickAction {
  key: string;
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

export function QuickActions({ onAction }: { onAction: (key: string) => void }) {
  const actions: QuickAction[] = [
    { key: 'search', label: 'Search', icon: <Search size={18} />, onClick: () => onAction('search') },
    { key: 'timeline', label: 'Timeline', icon: <Clock size={18} />, onClick: () => onAction('timeline') },
    { key: 'collections', label: 'Collections', icon: <Layers size={18} />, onClick: () => onAction('collections') },
    { key: 'favorites', label: 'Favorites', icon: <Heart size={18} />, onClick: () => onAction('favorites') },
    { key: 'statistics', label: 'Statistics', icon: <BarChart3 size={18} />, onClick: () => onAction('statistics') },
    { key: 'journal', label: 'Journal', icon: <BookOpen size={18} />, onClick: () => onAction('journal') },
    { key: 'surprise', label: 'Surprise Me', icon: <Sparkles size={18} />, onClick: () => onAction('surprise') },
  ];

  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-section-title px-1">Quick Actions</h3>
      <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-none">
        {actions.map((action) => (
          <button
            key={action.key}
            onClick={action.onClick}
            className="glass-surface shrink-0 flex flex-col items-center justify-center gap-2 rounded-lg w-20 h-20 transition-transform duration-fast ease-standard active:scale-95"
          >
            <span className="text-accent">{action.icon}</span>
            <span className="text-metadata text-center leading-tight">{action.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
