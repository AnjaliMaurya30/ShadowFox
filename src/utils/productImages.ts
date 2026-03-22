import type { ProductCategory } from '../types';
import { getOnlineProductImages } from '../data/onlineProductImages';
import { createProductImages, normalizeCategory } from './artisanImages';

const localGalleryCache = new Map<string, string[]>();

const hashString = (value: string) => {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
};

const getNormalizedCategory = (category: ProductCategory | string) =>
  typeof category === 'string' ? normalizeCategory(category) : category;

const getLocalGallery = (title: string, category: ProductCategory) => {
  const cacheKey = `${category}:${title}`;
  const cachedGallery = localGalleryCache.get(cacheKey);

  if (cachedGallery) {
    return cachedGallery;
  }

  const generatedGallery = createProductImages(title, category);
  localGalleryCache.set(cacheKey, generatedGallery);

  return generatedGallery;
};

const getUniqueImages = (images: string[]) => {
  const seen = new Set<string>();

  return images.filter((image) => {
    if (!image || seen.has(image)) {
      return false;
    }

    seen.add(image);
    return true;
  });
};

export const getProductImageGallery = (
  title: string,
  category: ProductCategory | string,
  preferredImages: string[] = [],
) => {
  const normalizedCategory = getNormalizedCategory(category);
  const localGallery = getLocalGallery(title, normalizedCategory);
  const remoteGallery = getOnlineProductImages(title, normalizedCategory);

  return getUniqueImages([...preferredImages, ...remoteGallery, ...localGallery]);
};

export const getProductFallbackImage = (
  title: string,
  category: ProductCategory | string,
  imageIndex = 0,
) => {
  const normalizedCategory = getNormalizedCategory(category);
  const localGallery = getLocalGallery(title, normalizedCategory);
  const safeIndex = Math.abs(imageIndex) % localGallery.length;

  return localGallery[safeIndex];
};

export const getPrimaryProductImage = (title: string, category: ProductCategory | string) => {
  const gallery = getProductImageGallery(title, category);
  const startIndex = hashString(`${getNormalizedCategory(category)}:${title}:primary`) % gallery.length;

  return gallery[startIndex];
};
