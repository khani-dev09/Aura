import { useRef, useState, type ReactNode, type TouchEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

const THRESHOLD = 72;

/**
 * UI-only pull-to-refresh: tracks a downward touch drag from the top of
 * the scroll container and shows the familiar spinner-reveal affordance.
 * `onRefresh` is a no-op placeholder until real data fetching (Phase 6/7)
 * exists — the gesture and animation are the production-ready part.
 */
export function PullToRefresh({ children, onRefresh }: { children: ReactNode; onRefresh?: () => Promise<void> | void }) {
  const [pull, setPull] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const startY = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  function handleTouchStart(e: TouchEvent) {
    if (containerRef.current && containerRef.current.scrollTop <= 0) {
      startY.current = e.touches[0].clientY;
    }
  }

  function handleTouchMove(e: TouchEvent) {
    if (startY.current === null || refreshing) return;
    const delta = e.touches[0].clientY - startY.current;
    if (delta > 0) setPull(Math.min(delta * 0.5, 100));
  }

  async function handleTouchEnd() {
    if (pull > THRESHOLD) {
      setRefreshing(true);
      await onRefresh?.();
      setRefreshing(false);
    }
    setPull(0);
    startY.current = null;
  }

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative"
    >
      <AnimatePresence>
        {(pull > 0 || refreshing) && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: Math.min(pull, THRESHOLD) - 20 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-2 left-1/2 -translate-x-1/2 glass-elevated rounded-full p-2 z-10"
          >
            <RefreshCw
              size={16}
              className={refreshing ? 'animate-spin text-accent' : 'text-text-tertiary'}
              style={!refreshing ? { transform: `rotate(${pull * 3}deg)` } : undefined}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div animate={{ y: refreshing ? THRESHOLD * 0.6 : 0 }} transition={{ duration: 0.25 }}>
        {children}
      </motion.div>
    </div>
  );
}
