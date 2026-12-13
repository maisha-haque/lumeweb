"use client";

import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (nextValue: number) => void;
  size?: "md" | "sm";
  disabled?: boolean;
}

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  size = "md",
  disabled = false,
}: QuantityStepperProps) {
  const safeMax = Math.max(min, max);
  const btnSize = size === "sm" ? "size-9" : "size-10";
  const padding = size === "sm" ? "p-1 gap-4" : "px-2 py-1.5 gap-5";
  const textSize =
    size === "sm"
      ? "text-[15px] font-medium"
      : "text-[18px] font-semibold tracking-[-0.09px]";

  const handleDecrement = () => {
    if (disabled || value <= min) return;
    onChange(Math.max(min, value - 1));
  };

  const handleIncrement = () => {
    if (disabled || value >= safeMax) return;
    onChange(Math.min(safeMax, value + 1));
  };

  return (
    <div
      className={`inline-flex items-center rounded-full border border-border bg-surface ${padding}`}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={disabled || value <= min}
        aria-label="Decrease quantity"
        className={`flex ${btnSize} items-center justify-center rounded-full bg-canvas text-primary transition-colors hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer`}
      >
        <Minus className="size-4" />
      </button>

      <span
        aria-live="polite"
        className={`min-w-[16px] text-center leading-[1.2] text-primary ${textSize}`}
      >
        {value}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={disabled || value >= safeMax}
        aria-label="Increase quantity"
        className={`flex ${btnSize} items-center justify-center rounded-full bg-canvas text-primary transition-colors hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer`}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
