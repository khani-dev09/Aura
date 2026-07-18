import { motion } from 'framer-motion';
import { X, Heart, Share2, Trash2 } from 'lucide-react';
import { Button } from '@components/Button';

export interface SelectionToolbarProps {
  count: number;
  onCancel: () => void;
  onAction: (action: 'favorite' | 'share' | 'delete') => void;
}

/** Multi-select preparation: wired to a callback, actual mutations land with the real data layer. */
export function SelectionToolbar({ count, onCancel, onAction }: SelectionToolbarProps) {
  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -60, opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 pt-safe glass-nav flex items-center gap-3 px-4 py-3 -mx-4"
      style={{ zIndex: 'var(--z-nav)' }}
    >
      <button onClick={onCancel} aria-label="Cancel selection" className="text-text-primary">
        <X size={20} />
      </button>
      <span className="text-card-title flex-1">{count} selected</span>
      <Button variant="icon" size="sm" aria-label="Favorite" onClick={() => onAction('favorite')}>
        <Heart size={16} />
      </Button>
      <Button variant="icon" size="sm" aria-label="Share" onClick={() => onAction('share')}>
        <Share2 size={16} />
      </Button>
      <Button variant="icon" size="sm" aria-label="Delete" onClick={() => onAction('delete')}>
        <Trash2 size={16} />
      </Button>
    </motion.div>
  );
}
