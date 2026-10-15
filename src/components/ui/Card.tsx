import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'surface' | 'surfaceHigh' | 'outlined';
  clickable?: boolean;
}

export function Card({
  variant = 'surface',
  clickable = false,
  className = '',
  children,
  ...props
}: CardProps) {
  const baseStyles = 'rounded-theme transition-all';

  const variantStyles = {
    surface: 'bg-surface border border-border/80 shadow-lg',
    surfaceHigh: 'bg-surface-high border border-border shadow-md',
    outlined: 'bg-transparent border border-border/60',
  }[variant];

  const interactiveStyles = clickable
    ? 'hover:border-primary/50 hover:shadow-primary/10 cursor-pointer active:scale-[0.99]'
    : '';

  return (
    <div className={`${baseStyles} ${variantStyles} ${interactiveStyles} ${className}`} {...props}>
      {children}
    </div>
  );
}
