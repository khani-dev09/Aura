import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@lib/cn';

/**
 * Chapter 2: "every button should feel physical" — tiny scale, tiny shadow,
 * tiny glow, smooth return. Covers Primary/Secondary/Ghost/Text/Icon/FAB
 * from Chapter 5's Button System; Loading/Disabled are states, not variants.
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-base font-medium transition-colors duration-fast ease-standard disabled:opacity-40 disabled:pointer-events-none select-none',
  {
    variants: {
      variant: {
        primary: 'bg-accent text-background shadow-2 hover:shadow-3',
        secondary: 'bg-background-elevated text-text-primary border border-border hover:border-accent/40',
        ghost: 'bg-transparent text-text-primary hover:bg-background-elevated',
        text: 'bg-transparent text-accent hover:opacity-80 px-0',
        icon: 'bg-background-elevated text-text-primary rounded-full aspect-square p-0 justify-center',
        fab: 'bg-accent text-background rounded-full shadow-4 hover:shadow-5',
        destructive: 'bg-danger text-background shadow-2 hover:shadow-3',
        success: 'bg-success text-background shadow-2 hover:shadow-3',
      },
      size: {
        sm: 'text-caption px-3 py-1.5 rounded-md',
        md: 'text-body px-5 py-2.5 rounded-lg',
        lg: 'text-card-title px-6 py-3.5 rounded-xl',
      },
    },
    compoundVariants: [
      { variant: 'icon', size: 'sm', class: 'w-8 h-8' },
      { variant: 'icon', size: 'md', class: 'w-11 h-11' },
      { variant: 'icon', size: 'lg', class: 'w-14 h-14' },
      { variant: 'fab', size: 'lg', class: 'w-16 h-16' },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, disabled, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || isLoading}
        {...(props as HTMLMotionProps<'button'>)}
      >
        {isLoading && <Loader2 className="animate-spin" size={16} strokeWidth={2} />}
        {children}
      </motion.button>
    );
  },
);
Button.displayName = 'Button';
