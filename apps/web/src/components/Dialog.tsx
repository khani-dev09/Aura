import { type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@components/Button';
import { useFocusTrap } from '@lib/use-focus-trap';
import { usePrefersReducedMotion } from '@lib/use-accessibility-preferences';
import { cn } from '@lib/cn';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: ReactNode;
  /** Rendered right-aligned in the footer, e.g. Cancel + Confirm buttons. */
  footer?: ReactNode;
  size?: 'sm' | 'md';
}

/** Chapter 5: "every modal should blur the background. Never use browser default dialogs." */
export function Dialog({ open, onClose, title, description, children, footer, size = 'sm' }: DialogProps) {
  const containerRef = useFocusTrap(open);
  const reducedMotion = usePrefersReducedMotion();

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 flex items-center justify-center p-4" style={{ zIndex: 'var(--z-dialog)' }}>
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
            aria-labelledby="dialog-title"
            className={cn('glass-modal relative rounded-xl p-6 w-full', size === 'sm' ? 'max-w-sm' : 'max-w-lg')}
            style={{ boxShadow: 'var(--shadow-5)' }}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={(e) => e.key === 'Escape' && onClose()}
          >
            <h2 id="dialog-title" className="text-section-title mb-2">
              {title}
            </h2>
            {description && <p className="text-body text-text-secondary mb-4">{description}</p>}
            {children}
            {footer && <div className="flex justify-end gap-3 mt-6">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  variant?: 'default' | 'destructive';
  isLoading?: boolean;
}

/** Covers Chapter 5's Confirmation Dialog and Delete Confirmation. */
export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  variant = 'default',
  isLoading,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant={variant === 'destructive' ? 'destructive' : 'primary'} onClick={onConfirm} isLoading={isLoading}>
            {confirmLabel}
          </Button>
        </>
      }
    />
  );
}
