import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { cn } from '@lib/cn';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
  duration: number;
}

interface ToastContextValue {
  show: (message: string, options?: { variant?: ToastVariant; duration?: number }) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const variantIcon: Record<ToastVariant, typeof Info> = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: XCircle,
};

const variantColor: Record<ToastVariant, string> = {
  info: 'text-accent',
  success: 'text-success',
  warning: 'text-accent',
  error: 'text-danger',
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback<ToastContextValue['show']>((message, options) => {
    const id = crypto.randomUUID();
    const duration = options?.duration ?? 4000;
    setToasts((prev) => [...prev, { id, message, variant: options?.variant ?? 'info', duration }]);
    window.setTimeout(() => dismiss(id), duration);
  }, [dismiss]);

  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div
          className="fixed bottom-0 left-0 right-0 flex flex-col items-center gap-2 p-4 pb-safe pointer-events-none"
          style={{ zIndex: 'var(--z-toast)' }}
        >
          <AnimatePresence>
            {toasts.map((t) => {
              const Icon = variantIcon[t.variant];
              return (
                <motion.div
                  key={t.id}
                  role="status"
                  className="glass-elevated pointer-events-auto flex items-center gap-3 rounded-lg px-4 py-3 max-w-sm w-full"
                  style={{ boxShadow: 'var(--shadow-4)' }}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Icon className={cn('shrink-0', variantColor[t.variant])} size={18} />
                  <p className="text-caption text-text-primary flex-1">{t.message}</p>
                  <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="text-text-tertiary shrink-0">
                    <X size={14} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
