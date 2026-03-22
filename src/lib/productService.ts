import { fallbackProducts } from '../data/fallbackProducts';
import type { AvailabilityStatus, Product, ProductCategory, ProductFetchResult } from '../types';
import { getCategoryAccent, normalizeCategory } from '../utils/artisanImages';
import { getProductImageGallery } from '../utils/productImages';
import { normalizePriceToInr, normalizeProductPricing } from '../utils/pricing';
import { supabase, isSupabaseConfigured } from './supabase';

type SupabaseProductRow = {
  id?: string | number | null;
  title?: string | null;
  category?: string | null;
  price?: number | string | null;
  oldPrice?: number | string | null;
  old_price?: number | string | null;
  rating?: number | string | null;
  reviewsCount?: number | string | null;
  reviews_count?: number | string | null;
  badge?: string | null;
  shortDescription?: string | null;
  short_description?: string | null;
  description?: string | null;
  images?: string[] | string | null;
  availability?: string | null;
  customizable?: boolean | null;
  popularity?: number | string | null;
  isNew?: boolean | null;
  is_new?: boolean | null;
  material?: string | null;
  featured?: boolean | null;
  bestSeller?: boolean | null;
  best_seller?: boolean | null;
  createdAt?: string | null;
  created_at?: string | null;
};

const parseNumber = (value: number | string | null | undefined, fallback = 0) => {
  if (typeof value === 'number') {
    return value;
  }

  if (typeof value === 'string') {
    const parsedValue = Number(value);
    return Number.isNaN(parsedValue) ? fallback : parsedValue;
  }

  return fallback;
};

const parseBoolean = (value: boolean | null | undefined, fallback = false) =>
  typeof value === 'boolean' ? value : fallback;

const normalizeAvailability = (value?: string | null): AvailabilityStatus => {
  const lowered = value?.trim().toLowerCase();

  switch (lowered) {
    case 'in stock':
      return 'In Stock';
    case 'low stock':
      return 'Low Stock';
    case 'made to order':
      return 'Made to Order';
    case 'sold out':
      return 'Sold Out';
    default:
      return 'In Stock';
  }
};

const createId = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const buildShortDescription = (description: string) =>
  description.length > 90 ? `${description.slice(0, 87).trimEnd()}...` : description;

const parseImages = (
  value: SupabaseProductRow['images'],
  title: string,
  category: ProductCategory,
) => {
  let images: string[] = [];

  if (Array.isArray(value)) {
    images = value.filter((image): image is string => typeof image === 'string' && image.length > 0);
  }

  if (images.length === 0 && typeof value === 'string' && value.trim().length > 0) {
    try {
      const parsedImages = JSON.parse(value) as unknown;
      if (Array.isArray(parsedImages) && parsedImages.every((image) => typeof image === 'string')) {
        images = parsedImages;
      }
    } catch {
      const splitImages = value
        .split(',')
        .map((image) => image.trim())
        .filter(Boolean);
      if (splitImages.length > 0) {
        images = splitImages;
      }
    }
  }

  return getProductImageGallery(title, category, images);
};

const normalizeSupabaseProduct = (row: SupabaseProductRow, index: number): Product => {
  const category = normalizeCategory(row.category ?? 'Candles');
  const title = row.title?.trim() || `Studio Piece ${index + 1}`;
  const description =
    row.description?.trim() ||
    'A handcrafted boutique piece, carefully finished in a small batch and styled for thoughtful gifting.';
  const createdAt =
    row.created_at ??
    row.createdAt ??
    new Date(Date.now() - index * 1000 * 60 * 60 * 24 * 5).toISOString();

  return {
    id: String(row.id ?? createId(title)),
    title,
    category,
    price: normalizePriceToInr(parseNumber(row.price, 24)) ?? 24,
    oldPrice:
      row.old_price === null || row.oldPrice === null
        ? null
        : normalizePriceToInr(parseNumber(row.old_price ?? row.oldPrice, 0)) || null,
    rating: parseNumber(row.rating, 4.7),
    reviewsCount: parseNumber(row.reviews_count ?? row.reviewsCount, 32),
    badge: row.badge?.trim() || null,
    shortDescription:
      row.short_description?.trim() || row.shortDescription?.trim() || buildShortDescription(description),
    description,
    images: parseImages(row.images, title, category),
    availability: normalizeAvailability(row.availability),
    customizable: parseBoolean(row.customizable, false),
    popularity: parseNumber(row.popularity, Math.round(parseNumber(row.rating, 4.7) * 20)),
    isNew:
      parseBoolean(row.is_new ?? row.isNew, false) ||
      Date.now() - new Date(createdAt).getTime() < 1000 * 60 * 60 * 24 * 60,
    material: row.material?.trim() || `${category} artisan materials`,
    featured: parseBoolean(row.featured, false),
    bestSeller: parseBoolean(row.best_seller ?? row.bestSeller, parseNumber(row.rating, 4.7) >= 4.8),
    createdAt,
    accent: getCategoryAccent(category),
  };
};

export const fetchProducts = async (): Promise<ProductFetchResult> => {
  if (!isSupabaseConfigured || !supabase) {
    return {
      products: fallbackProducts.map(normalizeProductPricing),
      source: 'fallback',
      error: 'Supabase environment variables are not configured.',
    };
  }

  try {
    const { data, error } = await supabase.from('products').select('*').order('created_at', {
      ascending: false,
      nullsFirst: false,
    });

    if (error) {
      throw error;
    }

    if (!data || data.length === 0) {
      return {
        products: fallbackProducts.map(normalizeProductPricing),
        source: 'fallback',
        error: 'Supabase returned an empty products table.',
      };
    }

    const products = (data as SupabaseProductRow[]).map(normalizeSupabaseProduct);

    return {
      products,
      source: 'supabase',
    };
  } catch (error) {
    return {
      products: fallbackProducts.map(normalizeProductPricing),
      source: 'fallback',
      error: error instanceof Error ? error.message : 'Unable to load the live Supabase catalog.',
    };
  }
};
