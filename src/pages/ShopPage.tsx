import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import ProductSkeleton from '../components/product/ProductSkeleton';
import FilterSidebar from '../components/shop/FilterSidebar';
import SearchBar from '../components/shop/SearchBar';
import SortDropdown from '../components/shop/SortDropdown';
import EmptyState from '../components/ui/EmptyState';
import { useFilters } from '../context/FiltersContext';
import { useProducts } from '../context/ProductsContext';
import { useFilteredProducts } from '../hooks/useFilteredProducts';
import type { AvailabilityStatus, ProductCategory } from '../types';
import { categoryOptions, getProductPriceBounds } from '../utils/productFilters';

const ShopPage = () => {
  const { products, loading, source, error } = useProducts();
  const {
    filters,
    setSearch,
    setCategories,
    setRating,
    setCustomizable,
    setSortBy,
    toggleCategory,
    toggleAvailability,
    clearFilters,
  } = useFilters();
  const { filteredProducts, activeFilterChips } = useFilteredProducts(products, filters);
  const [searchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const querySearch = searchParams.get('search');
    const queryCategory = searchParams.get('category');

    if (querySearch !== null) {
      setSearch(querySearch);
    }

    if (queryCategory && categoryOptions.includes(queryCategory as ProductCategory)) {
      setCategories([queryCategory as ProductCategory]);
    }
  }, [searchParams]);

  const [, maxPrice] = getProductPriceBounds(products);

  const handleRemoveChip = (chip: (typeof activeFilterChips)[number]) => {
    switch (chip.type) {
      case 'search':
        setSearch('');
        break;
      case 'price':
        clearFilters();
        break;
      case 'rating':
        setRating(0);
        break;
      case 'customizable':
        setCustomizable('all');
        break;
      case 'category':
        if (chip.value) {
          toggleCategory(chip.value as ProductCategory);
        }
        break;
      case 'availability':
        if (chip.value) {
          toggleAvailability(chip.value as AvailabilityStatus);
        }
        break;
      default:
        break;
    }
  };

  return (
    <section className="container-shell">
      <div className="mb-8 space-y-4">
        <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Shop handmade</p>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <h1 className="text-5xl text-stone-900 sm:text-6xl">Discover your next artisan favorite.</h1>
            <p className="max-w-3xl text-sm leading-7 text-stone-600 sm:text-base">
              Enhanced discovery is the focus here: strong search, layered filters, active filter
              chips, sorting options, clear product counts, and graceful empty states.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="button-secondary lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
            <SortDropdown value={filters.sortBy} onChange={setSortBy} />
          </div>
        </div>
      </div>

      {source === 'fallback' ? (
        <div className="mb-6 rounded-[26px] border border-[rgba(176,108,93,0.18)] bg-[rgba(255,255,255,0.75)] px-5 py-4 text-sm leading-7 text-stone-600 shadow-[0_18px_32px_-26px_rgba(80,56,38,0.4)]">
          Live Supabase products are unavailable, so the shop is using the local curated catalog.
          {error ? ` ${error}` : ''}
        </div>
      ) : null}

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchBar value={filters.search} onChange={setSearch} />
        <div className="flex items-center justify-between gap-3 text-sm text-stone-500">
          <p>
            {loading ? 'Curating products...' : `${filteredProducts.length} of ${products.length} products`}
          </p>
          {activeFilterChips.length > 0 ? (
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-semibold text-[var(--brand-deep)]"
            >
              Clear all
            </button>
          ) : null}
        </div>
      </div>

      {activeFilterChips.length > 0 ? (
        <div className="mb-6 flex flex-wrap gap-2">
          {activeFilterChips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => handleRemoveChip(chip)}
              className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-medium text-stone-700 shadow-[0_16px_24px_-26px_rgba(80,56,38,0.5)]"
            >
              {chip.label}
              <X className="h-4 w-4 text-stone-400" />
            </button>
          ))}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
        <div className="hidden lg:block">
          <FilterSidebar maxPrice={maxPrice} />
        </div>

        <div className="space-y-6">
          {loading && products.length === 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 9 }).map((_, index) => (
                <ProductSkeleton key={index} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              icon={SlidersHorizontal}
              title="No products match these filters"
              description="Try broadening the price range, clearing a few filters, or searching with a shorter term."
              action={
                <button type="button" onClick={clearFilters} className="button-primary">
                  Reset filters
                </button>
              }
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-[60] bg-black/35 p-4 backdrop-blur-sm lg:hidden">
          <div className="ml-auto h-full max-w-sm">
            <FilterSidebar maxPrice={maxPrice} onClose={() => setMobileFiltersOpen(false)} />
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default ShopPage;
