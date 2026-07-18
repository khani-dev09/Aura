import type { ReactNode } from 'react';
import { Button } from '@components/Button';
import { cn } from '@lib/cn';

export interface FloatingActionButtonProps {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}

/** Chapter 5: Floating Action Button. Fixed, safe-area aware, sits above the nav dock. */
export function FloatingActionButton({ icon, label, onClick, className }: FloatingActionButtonProps) {
  return (
    <Button
      variant="fab"
      size="lg"
      aria-label={label}
      onClick={onClick}
      className={cn('fixed', className)}
      style={{
        zIndex: 'var(--z-nav)',
        bottom: 'calc(6rem + var(--safe-bottom))',
        right: 'calc(1.5rem + var(--safe-right))',
      } as React.CSSProperties}
    >
      {icon}
    </Button>
  );
}
