import type { ReactNode } from 'react';

export interface StatDisplayProps {
  label: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  badge?: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
}

export function StatDisplay({
  label,
  value,
  unit,
  subtitle,
  badge,
  variant = 'primary',
  className = '',
}: StatDisplayProps) {
  const textColor = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    accent: 'text-accent',
  }[variant];

  return (
    <div className={`flex flex-col items-center justify-center text-center ${className}`}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-bold tracking-wider text-text-muted uppercase">{label}</span>
        {badge}
      </div>

      <div className="flex items-baseline justify-center gap-1.5">
        <span className={`text-4xl md:text-5xl font-black tracking-tight ${textColor}`}>
          {value}
        </span>
        {unit && <span className="text-lg md:text-xl font-extrabold text-text-muted">{unit}</span>}
      </div>

      {subtitle && <span className="mt-1 text-xs font-semibold text-text-muted">{subtitle}</span>}
    </div>
  );
}
