import { Search, X } from 'lucide-react';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

const SearchBar = ({
  value,
  onChange,
  placeholder = 'Search handmade pieces, materials, and gifting ideas',
}: SearchBarProps) => (
  <label className="soft-card flex w-full items-center gap-3 px-4 py-3">
    <Search className="h-4 w-4 text-stone-400" />
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="w-full bg-transparent text-sm text-stone-700 outline-none placeholder:text-stone-400 sm:text-base"
      aria-label="Search products"
    />
    {value ? (
      <button
        type="button"
        onClick={() => onChange('')}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(176,108,93,0.1)] text-[var(--brand-deep)] transition hover:bg-[rgba(176,108,93,0.16)]"
        aria-label="Clear search"
      >
        <X className="h-4 w-4" />
      </button>
    ) : null}
  </label>
);

export default SearchBar;
