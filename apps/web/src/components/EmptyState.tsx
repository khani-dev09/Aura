import { type ReactNode } from 'react';
import { Button } from '@components/Button';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center text-center gap-3 py-16 px-6">
      {icon && <div className="text-text-tertiary mb-2">{icon}</div>}
      <p className="text-section-title">{title}</p>
      {description && <p className="text-body text-text-secondary max-w-xs">{description}</p>}
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
