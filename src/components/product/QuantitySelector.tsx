import { Minus, Plus } from 'lucide-react';

type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
};

const QuantitySelector = ({
  value,
  onChange,
  min = 1,
  max = 10,
}: QuantitySelectorProps) => (
  <div className="inline-flex items-center rounded-full border border-[rgba(125,75,66,0.12)] bg-white/85 p-1 shadow-[0_16px_30px_-28px_rgba(80,56,38,0.55)]">
    <button
      type="button"
      onClick={() => onChange(Math.max(min, value - 1))}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-600 transition hover:bg-[rgba(176,108,93,0.12)]"
      aria-label="Decrease quantity"
    >
      <Minus className="h-4 w-4" />
    </button>
    <span className="min-w-12 text-center text-sm font-semibold text-stone-900">{value}</span>
    <button
      type="button"
      onClick={() => onChange(Math.min(max, value + 1))}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-600 transition hover:bg-[rgba(176,108,93,0.12)]"
      aria-label="Increase quantity"
    >
      <Plus className="h-4 w-4" />
    </button>
  </div>
);

export default QuantitySelector;
