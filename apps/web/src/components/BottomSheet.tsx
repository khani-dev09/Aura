import { type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useFocusTrap } from '@lib/use-focus-trap';
import { cn } from '@lib/cn';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
}

/** Chapter 5 Modal System: Bottom Sheet. Drag down or swipe past threshold to dismiss. */
export function BottomSheet({ open, onClose, title, children, className }: BottomSheetProps) {
  const containerRef = useFocusTrap(open);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 flex items-end justify-center" style={{ zIndex: 'var(--z-dialog)' }}>
          <motion.div
            className="absolute inset-0 bg-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            className={cn('glass-modal relative w-full max-w-lg rounded-t-2xl pb-safe px-6 pt-3', className)}
            style={{ boxShadow: 'var(--shadow-5)' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 500) onClose();
            }}
          >
            <div className="w-10 h-1.5 rounded-full bg-border mx-auto mb-4" aria-hidden />
            {title && <h2 className="text-section-title mb-4">{title}</h2>}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
