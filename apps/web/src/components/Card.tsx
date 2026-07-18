import { forwardRef, type HTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@lib/cn';
import { usePrefersReducedTransparency } from '@lib/use-accessibility-preferences';

export interface CardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> {
  elevation?: 1 | 2 | 3 | 4 | 5;
  interactive?: boolean;
  glassLevel?: 'surface' | 'elevated' | 'static';
}

const glassClass: Record<'surface' | 'elevated' | 'static', string> = {
  surface: 'glass-surface',
  elevated: 'glass-elevated',
  static: 'glass-static',
};

/** Chapter 2 Card System: glass, depth, soft reflection, rounded corners, generous padding. Never a flat rectangle. */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ elevation = 2, interactive = false, glassLevel = 'surface', className, style, children, ...props }, ref) => {
    const reducedTransparency = usePrefersReducedTransparency();
    const resolvedGlass = reducedTransparency ? 'static' : glassLevel;
    const classes = cn('relative rounded-xl p-6', glassClass[resolvedGlass], className);
    const combinedStyle = { boxShadow: `var(--shadow-${elevation})`, ...style };

    if (interactive) {
      return (
        <motion.div
          ref={ref}
          className={cn(classes, 'cursor-pointer')}
          style={combinedStyle}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          {...props}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div ref={ref} className={classes} style={combinedStyle} {...props}>
        {children}
      </div>
    );
  },
);
Card.displayName = 'Card';
