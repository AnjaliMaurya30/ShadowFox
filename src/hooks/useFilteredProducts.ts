import { useDeferredValue } from 'react';
import type { FiltersState, Product } from '../types';
import { applyProductFilters, getActiveFilterChips } from '../utils/productFilters';

export const useFilteredProducts = (products: Product[], filters: FiltersState) => {
  const deferredSearch = useDeferredValue(filters.search);
  const preparedFilters: FiltersState = {
    ...filters,
    search: deferredSearch,
  };

  return {
    filteredProducts: applyProductFilters(products, preparedFilters),
    activeFilterChips: getActiveFilterChips(filters),
  };
};
