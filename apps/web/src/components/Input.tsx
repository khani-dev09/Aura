import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { cn } from '@lib/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, id, className, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label htmlFor={inputId} className="text-metadata">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'glass-surface rounded-md px-4 py-2.5 text-body text-text-primary placeholder:text-text-tertiary',
            'outline-none transition-shadow duration-fast ease-standard',
            'focus:shadow-glow',
            error && 'border-danger',
            className,
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          {...props}
        />
        {hint && !error && (
          <span id={`${inputId}-hint`} className="text-caption">
            {hint}
          </span>
        )}
        {error && (
          <span id={`${inputId}-error`} className="text-caption text-danger">
            {error}
          </span>
        )}
      </div>
    );
  },
);
Input.displayName = 'Input';
