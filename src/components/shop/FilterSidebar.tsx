import { SlidersHorizontal, X } from 'lucide-react';
import { useFilters } from '../../context/FiltersContext';
import type { AvailabilityStatus, ProductCategory } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { getPriceStep } from '../../utils/pricing';
import {
  availabilityOptions,
  categoryOptions,
  DEFAULT_PRICE_RANGE,
} from '../../utils/productFilters';

type FilterSidebarProps = {
  maxPrice: number;
  onClose?: () => void;
};

const ratingOptions = [4.5, 4, 3.5];

const FilterSidebar = ({ maxPrice, onClose }: FilterSidebarProps) => {
  const {
    filters,
    toggleCategory,
    setPriceRange,
    setRating,
    toggleAvailability,
    setCustomizable,
    clearFilters,
  } = useFilters();

  const handleCategoryToggle = (category: ProductCategory) => {
    toggleCategory(category);
  };

  const handleAvailabilityToggle = (status: AvailabilityStatus) => {
    toggleAvailability(status);
  };

  const priceStep = getPriceStep(maxPrice);

  return (
    <aside className="soft-card h-fit p-5">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4.5 w-4.5 text-[var(--brand-deep)]" />
          <h2 className="text-lg text-stone-900">Filters</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400 transition hover:text-[var(--brand-deep)]"
          >
            Clear all
          </button>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(176,108,93,0.12)] text-[var(--brand-deep)]"
              aria-label="Close filters"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="space-y-8">
        <section>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-stone-400">Category</p>
          <div className="space-y-2">
            {categoryOptions.map((category) => (
              <label key={category} className="flex items-center gap-3 rounded-2xl px-1 py-1 text-sm text-stone-600">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                  className="h-4 w-4 rounded border-stone-300 text-[var(--brand)] focus:ring-[var(--brand)]"
                />
                <span>{category}</span>
              </label>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-400">Price range</p>
            <p className="text-xs text-stone-500">
              {formatCurrency(filters.priceRange[0])} to {formatCurrency(filters.priceRange[1])}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              min={0}
              max={maxPrice}
              step={priceStep}
              value={filters.priceRange[0]}
              onChange={(event) =>
                setPriceRange([Number(event.target.value), filters.priceRange[1]])
              }
              className="field-input"
              aria-label="Minimum price"
            />
            <input
              type="number"
              min={0}
              max={maxPrice}
              step={priceStep}
              value={filters.priceRange[1]}
              onChange={(event) =>
                setPriceRange([filters.priceRange[0], Number(event.target.value)])
              }
              className="field-input"
              aria-label="Maximum price"
            />
          </div>
          <input
            type="range"
            min={DEFAULT_PRICE_RANGE[0]}
            max={maxPrice}
            step={priceStep}
            value={filters.priceRange[1]}
            onChange={(event) => setPriceRange([filters.priceRange[0], Number(event.target.value)])}
            className="mt-4 h-2 w-full accent-[var(--brand)]"
            aria-label="Maximum price range"
          />
        </section>

        <section>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-stone-400">Rating</p>
          <div className="flex flex-wrap gap-2">
            {ratingOptions.map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => setRating(filters.rating === rating ? 0 : rating)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  filters.rating === rating
                    ? 'bg-[rgba(176,108,93,0.14)] text-[var(--brand-deep)]'
                    : 'bg-white text-stone-500 hover:bg-[rgba(176,108,93,0.08)]'
                }`}
              >
                {rating}+ stars
              </button>
            ))}
          </div>
        </section>

        <section>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-stone-400">Availability</p>
          <div className="space-y-2">
            {availabilityOptions.map((status) => (
              <label key={status} className="flex items-center gap-3 rounded-2xl px-1 py-1 text-sm text-stone-600">
                <input
                  type="checkbox"
                  checked={filters.availability.includes(status)}
                  onChange={() => handleAvailabilityToggle(status)}
                  className="h-4 w-4 rounded border-stone-300 text-[var(--brand)] focus:ring-[var(--brand)]"
                />
                <span>{status}</span>
              </label>
            ))}
          </div>
        </section>

        <section>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-stone-400">Customization</p>
          <div className="grid gap-2">
            {[
              { label: 'All products', value: 'all' as const },
              { label: 'Customizable', value: 'customizable' as const },
              { label: 'Non-customizable', value: 'non-customizable' as const },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setCustomizable(option.value)}
                className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                  filters.customizable === option.value
                    ? 'bg-[rgba(176,108,93,0.14)] text-[var(--brand-deep)]'
                    : 'bg-white text-stone-600 hover:bg-[rgba(176,108,93,0.08)]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
};

export default FilterSidebar;
