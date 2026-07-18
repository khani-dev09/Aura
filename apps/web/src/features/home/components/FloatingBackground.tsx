import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@lib/use-accessibility-preferences';

/**
 * Chapter 1: "a soft moving light in the background... never static, but
 * never distracting." Three large, heavily blurred accent-colored blobs
 * drifting slowly. Fixed + negative z-index so it sits behind all routes
 * without affecting layout. Reduced-motion freezes the blobs in place.
 */
export function FloatingBackground() {
  const reducedMotion = usePrefersReducedMotion();

  const blobs = [
    { size: 420, top: '-10%', left: '-15%', duration: 26 },
    { size: 360, top: '20%', left: '70%', duration: 32 },
    { size: 300, top: '65%', left: '10%', duration: 22 },
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-[0.12]"
          style={{
            width: blob.size,
            height: blob.size,
            top: blob.top,
            left: blob.left,
            background: 'radial-gradient(circle, rgb(var(--color-accent)) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [0, 30, -20, 0],
                  y: [0, -20, 25, 0],
                }
          }
          transition={{ duration: blob.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
