import type { ChangeEvent } from 'react';

export interface SliderMark {
  value: number;
  label: string;
}

export interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
  marks?: SliderMark[];
  unitSuffix?: string;
  label?: string;
  className?: string;
}

export function Slider({
  value,
  min,
  max,
  step = 1,
  onChange,
  marks = [],
  unitSuffix = '',
  label,
  className = '',
}: SliderProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(Number(e.target.value));
  };

  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className={`w-full flex flex-col gap-2 ${className}`}>
      {label && (
        <div className="flex items-center justify-between text-xs font-semibold text-text-muted">
          <span>{label}</span>
          <span className="text-base font-extrabold text-primary">
            {value} {unitSuffix}
          </span>
        </div>
      )}

      <div className="relative py-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          className="w-full h-3 appearance-none rounded-full bg-surface-high border border-border cursor-pointer accent-primary"
          style={{
            background: `linear-gradient(to right, var(--theme-primary) ${percentage}%, var(--theme-surface-high) ${percentage}%)`,
          }}
        />

        {marks.length > 0 && (
          <div className="mt-3 flex justify-between px-1">
            {marks.map((mark) => {
              const isSelected = value === mark.value;
              return (
                <button
                  key={mark.value}
                  type="button"
                  onClick={() => onChange(mark.value)}
                  className={`text-[11px] font-medium transition-colors cursor-pointer ${
                    isSelected ? 'text-primary font-bold' : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  {mark.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
