import type { ProductCategory } from '../types';

const buildUnsplashUrl = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1600`;

const categoryImagePools: Record<ProductCategory, string[]> = {
  Candles: [
    buildUnsplashUrl('1619695663382-ba3916f2d79f'),
    buildUnsplashUrl('1576020878377-226633b8d3e7'),
    buildUnsplashUrl('1762102866829-427130c23d12'),
    buildUnsplashUrl('1596433809571-baab6e05bb9b'),
    buildUnsplashUrl('1670581710613-56de687c84e5'),
  ],
  Jewelry: [
    buildUnsplashUrl('1634576950927-6a8ed02ea38e'),
    buildUnsplashUrl('1515168746408-0f924dbb5c39'),
    buildUnsplashUrl('1743127187686-e6145b08658b'),
    buildUnsplashUrl('1741959964973-039f6298b345'),
  ],
  'Organic Soaps': [
    buildUnsplashUrl('1623332250511-59cbadcc2528'),
    buildUnsplashUrl('1629261323437-d3369319847a'),
    buildUnsplashUrl('1634906345513-3fef37b28ae6'),
    buildUnsplashUrl('1542038335240-86aea625b913'),
    buildUnsplashUrl('1650543679355-0fcf8a621d1a'),
  ],
  Crochet: [
    buildUnsplashUrl('1759544632264-a31a9ff1e60b'),
    buildUnsplashUrl('1753370241593-9cc8c17d7434'),
    buildUnsplashUrl('1641934742087-5a5f5da339d6'),
    buildUnsplashUrl('1728393287642-13bee7126ae8'),
    buildUnsplashUrl('1711097258176-c1a4bb511aa7'),
    buildUnsplashUrl('1684721689327-9ff62a215161'),
  ],
  'Resin Art': [
    buildUnsplashUrl('1516792372828-086d00d722f1'),
    buildUnsplashUrl('1755200642814-44d27abc264e'),
    buildUnsplashUrl('1754391429741-a3c36e302132'),
    buildUnsplashUrl('1655276767948-14014744e65b'),
  ],
};

const productPrimaryImages: Record<string, string> = {
  'Amber Glow Soy Candle': buildUnsplashUrl('1619695663382-ba3916f2d79f'),
  'Moonlit Cedar Jar Candle': buildUnsplashUrl('1576020878377-226633b8d3e7'),
  'Rose Clay Ritual Candle': buildUnsplashUrl('1596433809571-baab6e05bb9b'),
  'Citrus Bloom Travel Candle': buildUnsplashUrl('1670581710613-56de687c84e5'),
  'Pearl Meadow Necklace': buildUnsplashUrl('1634576950927-6a8ed02ea38e'),
  'Gilded Fern Earrings': buildUnsplashUrl('1515168746408-0f924dbb5c39'),
  'Sunrise Resin Ring': buildUnsplashUrl('1743127187686-e6145b08658b'),
  'Moonstone Thread Bracelet': buildUnsplashUrl('1741959964973-039f6298b345'),
  'Lavender Oat Bar': buildUnsplashUrl('1623332250511-59cbadcc2528'),
  'Citrus Mint Detox Soap': buildUnsplashUrl('1629261323437-d3369319847a'),
  'Rosehip Milk Bath Bar': buildUnsplashUrl('1650543679355-0fcf8a621d1a'),
  'Charcoal Cedar Scrub': buildUnsplashUrl('1542038335240-86aea625b913'),
  'Willow Stitch Tote': buildUnsplashUrl('1759544632264-a31a9ff1e60b'),
  'Meadow Bloom Coasters': buildUnsplashUrl('1728393287642-13bee7126ae8'),
  'Honeycomb Baby Booties': buildUnsplashUrl('1641934742087-5a5f5da339d6'),
  'Cloudline Throw Blanket': buildUnsplashUrl('1711097258176-c1a4bb511aa7'),
  'Tidal Bloom Tray': buildUnsplashUrl('1516792372828-086d00d722f1'),
  'Botanical Keepsake Frame': buildUnsplashUrl('1755200642814-44d27abc264e'),
  'Aurora Wave Coasters': buildUnsplashUrl('1754391429741-a3c36e302132'),
  'Petal Echo Wall Charm': buildUnsplashUrl('1655276767948-14014744e65b'),
};

const hashString = (value: string) => {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
};

export const getOnlineProductImages = (title: string, category: ProductCategory) => {
  const pool = categoryImagePools[category];
  const primaryImage = productPrimaryImages[title];

  if (primaryImage) {
    return [primaryImage];
  }

  if (pool.length < 2) {
    return pool;
  }

  const startIndex = hashString(`${category}:${title}`) % pool.length;

  return Array.from({ length: pool.length }, (_, offset) => pool[(startIndex + offset) % pool.length]);
};
