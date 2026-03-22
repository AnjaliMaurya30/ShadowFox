import type {
  ActiveFilterChip,
  AvailabilityStatus,
  FiltersState,
  Product,
  ProductCategory,
  SortOption,
} from '../types';
import { formatCurrency } from './formatters';
import { getPriceStep } from './pricing';

export const categoryOptions: ProductCategory[] = [
  'Candles',
  'Jewelry',
  'Organic Soaps',
  'Crochet',
  'Resin Art',
];

export const availabilityOptions: AvailabilityStatus[] = [
  'In Stock',
  'Low Stock',
  'Made to Order',
  'Sold Out',
];

export const sortOptions: Array<{ label: string; value: SortOption }> = [
  { label: 'Most popular', value: 'popular' },
  { label: 'Best rated', value: 'rating' },
  { label: 'New arrivals', value: 'newest' },
  { label: 'Price low to high', value: 'price-asc' },
  { label: 'Price high to low', value: 'price-desc' },
];

export const DEFAULT_PRICE_RANGE: [number, number] = [0, 15000];

export const defaultFilters: FiltersState = {
  search: '',
  categories: [],
  priceRange: DEFAULT_PRICE_RANGE,
  rating: 0,
  availability: [],
  customizable: 'all',
  sortBy: 'popular',
};

export const getProductPriceBounds = (products: Product[]): [number, number] => {
  if (!products.length) {
    return DEFAULT_PRICE_RANGE;
  }

  const maxPrice = Math.max(...products.map((product) => product.oldPrice ?? product.price));
  const step = getPriceStep(maxPrice);

  return [0, Math.max(DEFAULT_PRICE_RANGE[1], Math.ceil(maxPrice / step) * step)];
};

export const applyProductFilters = (products: Product[], filters: FiltersState) => {
  const term = filters.search.trim().toLowerCase();
  const [minPrice, maxPrice] = filters.priceRange;

  const filtered = products.filter((product) => {
    const matchesSearch =
      term.length === 0 ||
      [product.title, product.category, product.shortDescription, product.description, product.material]
        .join(' ')
        .toLowerCase()
        .includes(term);

    const matchesCategory =
      filters.categories.length === 0 || filters.categories.includes(product.category);

    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    const matchesRating = filters.rating === 0 || product.rating >= filters.rating;
    const matchesAvailability =
      filters.availability.length === 0 || filters.availability.includes(product.availability);
    const matchesCustomization =
      filters.customizable === 'all' ||
      (filters.customizable === 'customizable' && product.customizable) ||
      (filters.customizable === 'non-customizable' && !product.customizable);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesRating &&
      matchesAvailability &&
      matchesCustomization
    );
  });

  return [...filtered].sort((first, second) => {
    switch (filters.sortBy) {
      case 'price-asc':
        return first.price - second.price;
      case 'price-desc':
        return second.price - first.price;
      case 'rating':
        return second.rating - first.rating || second.reviewsCount - first.reviewsCount;
      case 'newest':
        return new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime();
      case 'popular':
      default:
        return second.popularity - first.popularity || second.rating - first.rating;
    }
  });
};

export const getActiveFilterChips = (filters: FiltersState): ActiveFilterChip[] => {
  const chips: ActiveFilterChip[] = [];

  if (filters.search.trim()) {
    chips.push({
      id: 'search',
      label: `Search: ${filters.search.trim()}`,
      type: 'search',
    });
  }

  if (filters.priceRange[0] !== DEFAULT_PRICE_RANGE[0] || filters.priceRange[1] !== DEFAULT_PRICE_RANGE[1]) {
    chips.push({
      id: 'price',
      label: `Price: ${formatCurrency(filters.priceRange[0])}-${formatCurrency(filters.priceRange[1])}`,
      type: 'price',
    });
  }

  if (filters.rating > 0) {
    chips.push({
      id: 'rating',
      label: `${filters.rating}+ stars`,
      type: 'rating',
    });
  }

  if (filters.customizable !== 'all') {
    chips.push({
      id: 'customizable',
      label: filters.customizable === 'customizable' ? 'Customizable' : 'Non-customizable',
      type: 'customizable',
      value: filters.customizable,
    });
  }

  filters.categories.forEach((category) => {
    chips.push({
      id: `category-${category}`,
      label: category,
      type: 'category',
      value: category,
    });
  });

  filters.availability.forEach((availability) => {
    chips.push({
      id: `availability-${availability}`,
      label: availability,
      type: 'availability',
      value: availability,
    });
  });

  return chips;
};
