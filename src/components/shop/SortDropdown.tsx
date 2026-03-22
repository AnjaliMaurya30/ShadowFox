import type { SortOption } from '../../types';
import { sortOptions } from '../../utils/productFilters';

type SortDropdownProps = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

const SortDropdown = ({ value, onChange }: SortDropdownProps) => (
  <label className="inline-flex items-center gap-3 rounded-full border border-[rgba(125,75,66,0.12)] bg-white/80 px-4 py-3 text-sm text-stone-600 shadow-[0_16px_30px_-28px_rgba(80,56,38,0.55)]">
    <span className="font-semibold text-stone-900">Sort</span>
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as SortOption)}
      className="bg-transparent pr-2 text-sm font-medium text-stone-600 outline-none"
      aria-label="Sort products"
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
);

export default SortDropdown;
