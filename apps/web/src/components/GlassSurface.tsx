import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@lib/cn';
import { usePrefersReducedTransparency } from '@lib/use-accessibility-preferences';

type GlassLevel = 'surface' | 'elevated' | 'modal' | 'nav' | 'static';

export interface GlassSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  /** Live blur is reserved for focused surfaces; use `static` inside scrolling grids (Architecture V3.2 §3). */
  level?: GlassLevel;
  noise?: boolean;
  as?: 'div' | 'section' | 'article';
}

const levelClass: Record<GlassLevel, string> = {
  surface: 'glass-surface',
  elevated: 'glass-elevated',
  modal: 'glass-modal',
  nav: 'glass-nav',
  static: 'glass-static',
};

export const GlassSurface = forwardRef<HTMLDivElement, GlassSurfaceProps>(
  ({ level = 'surface', noise = false, as: Tag = 'div', className, children, ...props }, ref) => {
    const reducedTransparency = usePrefersReducedTransparency();
    const resolvedLevel = reducedTransparency ? 'static' : level;

    return (
      <Tag
        ref={ref}
        className={cn('relative', levelClass[resolvedLevel], noise && 'glass-noise', className)}
        {...props}
      >
        {children}
      </Tag>
    );
  },
);
GlassSurface.displayName = 'GlassSurface';
