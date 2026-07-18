import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { motionPresets } from '@design-tokens/motion';
import { usePrefersReducedMotion } from '@lib/use-accessibility-preferences';

/** Wraps each routed page. Use inside an AnimatePresence with `mode="wait"` at the router boundary. */
export function PageTransition({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={motionPresets.riseIn.initial}
      animate={motionPresets.riseIn.animate}
      exit={motionPresets.riseIn.exit}
      transition={motionPresets.riseIn.transition}
    >
      {children}
    </motion.div>
  );
}
