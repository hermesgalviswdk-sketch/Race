import type { HTMLAttributes, ReactNode } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'muted' | 'outline';
  size?: 'sm' | 'md';
}

export function Badge({
  variant = 'muted',
  size = 'sm',
  className = '',
  children,
  ...props
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-bold tracking-wide rounded-full uppercase select-none';

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
  }[size];

  const variantStyles = {
    primary: 'bg-primary/15 text-primary border border-primary/30',
    secondary: 'bg-secondary/15 text-secondary border border-secondary/30',
    accent: 'bg-accent/15 text-accent border border-accent/30',
    muted: 'bg-surface-high text-text-muted border border-border/50',
    outline: 'border border-border text-text-main',
  }[variant];

  return (
    <span className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`} {...props}>
      {children}
    </span>
  );
}
