import type { Product } from '../types';

export const CURRENCY_CODE = 'INR';
export const CURRENCY_LOCALE = 'en-IN';
export const USD_TO_INR_RATE = 83;
export const USD_LIKE_PRICE_CEILING = 250;
export const DEFAULT_PRICE_STEP = 500;

const roundToNearest = (value: number, unit: number) => Math.round(value / unit) * unit;

export const normalizePriceToInr = (value: number | null) => {
  if (value === null) {
    return null;
  }

  if (value > USD_LIKE_PRICE_CEILING) {
    return value;
  }

  return roundToNearest(value * USD_TO_INR_RATE, 10);
};

export const normalizeProductPricing = (product: Product): Product => ({
  ...product,
  price: normalizePriceToInr(product.price) ?? product.price,
  oldPrice: normalizePriceToInr(product.oldPrice),
});

export const getPriceStep = (maxPrice: number) => {
  if (maxPrice <= 2000) {
    return 100;
  }

  if (maxPrice <= 5000) {
    return 250;
  }

  return DEFAULT_PRICE_STEP;
};
