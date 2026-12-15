import React, { useEffect, useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface NumberStepperProps {
  id?: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  ariaLabel: string;
}

export const NumberStepper: React.FC<NumberStepperProps> = ({
  id,
  value,
  min,
  max,
  onChange,
  ariaLabel,
}) => {
  const [draft, setDraft] = useState<string>(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) {
      setDraft(String(value));
    }
  }, [value, focused]);

  const clamp = (n: number) => Math.max(min, Math.min(max, n));

  const step = (delta: number) => {
    const next = clamp(value + delta);
    setDraft(String(next));
    onChange(next);
  };

  const commitDraft = () => {
    const trimmed = draft.trim();
    if (trimmed === '') {
      setDraft(String(value));
      return;
    }
    const parsed = parseInt(trimmed, 10);
    if (Number.isNaN(parsed)) {
      setDraft(String(value));
      return;
    }
    const next = clamp(parsed);
    setDraft(String(next));
    if (next !== value) {
      onChange(next);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, '');
    setDraft(cleaned);
    if (cleaned !== '') {
      const parsed = parseInt(cleaned, 10);
      if (!Number.isNaN(parsed) && parsed >= min && parsed <= max) {
        onChange(parsed);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      commitDraft();
      e.currentTarget.blur();
    }
  };

  return (
    <div className="flex items-stretch h-10 sm:h-9 rounded-md border border-[#9e794c] bg-[#f8efe0] shadow-[inset_0_1px_3px_rgba(64,38,14,0.16)] overflow-hidden focus-within:border-[#8f241e] focus-within:ring-1 focus-within:ring-[#8f241e]/35 transition-colors">
      <button
        type="button"
        onClick={() => step(-1)}
        disabled={value <= min}
        aria-label={`Diminuir ${ariaLabel}`}
        className="w-9 sm:w-8 shrink-0 flex items-center justify-center bg-[#3c2312] hover:bg-[#523018] active:bg-[#663d1f] text-[#f2cb79] border-r border-[#8c6332] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation select-none"
      >
        <Minus className="w-3.5 h-3.5 stroke-[2.6]" />
      </button>

      <input
        id={id}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={ariaLabel}
        value={draft}
        onFocus={(e) => {
          setFocused(true);
          e.currentTarget.select();
        }}
        onBlur={() => {
          setFocused(false);
          commitDraft();
        }}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        className="min-w-0 flex-1 w-full bg-transparent text-center text-base sm:text-sm font-bold text-[#26150a] focus:outline-none px-1"
      />

      <button
        type="button"
        onClick={() => step(1)}
        disabled={value >= max}
        aria-label={`Aumentar ${ariaLabel}`}
        className="w-9 sm:w-8 shrink-0 flex items-center justify-center bg-[#3c2312] hover:bg-[#523018] active:bg-[#663d1f] text-[#f2cb79] border-l border-[#8c6332] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation select-none"
      >
        <Plus className="w-3.5 h-3.5 stroke-[2.6]" />
      </button>
    </div>
  );
};
