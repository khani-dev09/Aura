import { forwardRef, type InputHTMLAttributes } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@lib/cn';

export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
}

/** Chapter 5: "searching should feel instant." Debounce, if needed, lives in the caller (feature-level concern). */
export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ value, onChange, onClear, className, placeholder = 'Search memories', ...props }, ref) => {
    return (
      <div className={cn('glass-surface rounded-full flex items-center gap-2 px-4 py-2.5', className)}>
        <Search size={18} className="text-text-tertiary shrink-0" />
        <input
          ref={ref}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="bg-transparent outline-none text-body flex-1 placeholder:text-text-tertiary"
          {...props}
        />
        {value && (
          <button
            type="button"
            onClick={() => (onClear ? onClear() : onChange(''))}
            aria-label="Clear search"
            className="text-text-tertiary shrink-0"
          >
            <X size={16} />
          </button>
        )}
      </div>
    );
  },
);
SearchBar.displayName = 'SearchBar';

export interface FilterChipProps {
  label: string;
  active?: boolean;
  onClick: () => void;
  onRemove?: () => void;
}

export function FilterChip({ label, active = false, onClick, onRemove }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-caption transition-colors duration-fast ease-standard border',
        active ? 'bg-accent text-background border-accent' : 'bg-background-elevated text-text-primary border-border',
      )}
    >
      {label}
      {active && onRemove && (
        <span
          role="button"
          tabIndex={-1}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          <X size={12} />
        </span>
      )}
    </button>
  );
}
