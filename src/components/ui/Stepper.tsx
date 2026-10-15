export interface StepperProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (val: number) => void;
  label?: string;
  unit?: string;
  className?: string;
}

export function Stepper({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  label,
  unit = '',
  className = '',
}: StepperProps) {
  const handleDecrement = () => {
    if (value - step >= min) {
      onChange(value - step);
    }
  };

  const handleIncrement = () => {
    if (value + step <= max) {
      onChange(value + step);
    }
  };

  return (
    <div className={`flex items-center justify-between rounded-theme border border-border bg-surface p-2.5 ${className}`}>
      {label && <span className="text-xs font-semibold text-text-muted">{label}</span>}

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          className="flex h-8 w-8 items-center justify-center rounded-theme border border-border bg-surface-high text-lg font-bold text-text-main transition-all hover:bg-surface active:scale-90 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          -
        </button>

        <span className="min-w-[3rem] text-center text-lg font-black text-primary">
          {value} {unit && <span className="text-xs font-medium text-text-muted">{unit}</span>}
        </span>

        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          className="flex h-8 w-8 items-center justify-center rounded-theme border border-border bg-surface-high text-lg font-bold text-text-main transition-all hover:bg-surface active:scale-90 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          +
        </button>
      </div>
    </div>
  );
}
