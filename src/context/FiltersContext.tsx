import type { PropsWithChildren } from 'react';
import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type {
  AvailabilityStatus,
  CustomizableFilter,
  FiltersState,
  ProductCategory,
  SortOption,
} from '../types';
import { defaultFilters } from '../utils/productFilters';

type FiltersContextValue = {
  filters: FiltersState;
  setSearch: (search: string) => void;
  toggleCategory: (category: ProductCategory) => void;
  setCategories: (categories: ProductCategory[]) => void;
  setPriceRange: (range: [number, number]) => void;
  setRating: (rating: number) => void;
  toggleAvailability: (status: AvailabilityStatus) => void;
  setCustomizable: (value: CustomizableFilter) => void;
  setSortBy: (sortBy: SortOption) => void;
  clearFilters: () => void;
};

const FiltersContext = createContext<FiltersContextValue | undefined>(undefined);

export const FiltersProvider = ({ children }: PropsWithChildren) => {
  const [filters, setFilters] = useLocalStorage<FiltersState>('hh-active-filters', defaultFilters);

  const setSearch = (search: string) => {
    setFilters((current) => ({ ...current, search }));
  };

  const toggleCategory = (category: ProductCategory) => {
    setFilters((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category],
    }));
  };

  const setCategories = (categories: ProductCategory[]) => {
    setFilters((current) => ({
      ...current,
      categories,
    }));
  };

  const setPriceRange = (range: [number, number]) => {
    const nextRange: [number, number] = [Math.min(range[0], range[1]), Math.max(range[0], range[1])];
    setFilters((current) => ({ ...current, priceRange: nextRange }));
  };

  const setRating = (rating: number) => {
    setFilters((current) => ({ ...current, rating }));
  };

  const toggleAvailability = (status: AvailabilityStatus) => {
    setFilters((current) => ({
      ...current,
      availability: current.availability.includes(status)
        ? current.availability.filter((item) => item !== status)
        : [...current.availability, status],
    }));
  };

  const setCustomizable = (value: CustomizableFilter) => {
    setFilters((current) => ({ ...current, customizable: value }));
  };

  const setSortBy = (sortBy: SortOption) => {
    setFilters((current) => ({ ...current, sortBy }));
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <FiltersContext.Provider
      value={{
        filters,
        setSearch,
        toggleCategory,
        setCategories,
        setPriceRange,
        setRating,
        toggleAvailability,
        setCustomizable,
        setSortBy,
        clearFilters,
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
};

export const useFilters = () => {
  const context = useContext(FiltersContext);

  if (!context) {
    throw new Error('useFilters must be used inside FiltersProvider.');
  }

  return context;
};
