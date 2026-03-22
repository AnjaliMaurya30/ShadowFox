export type ProductCategory = 'Candles' | 'Jewelry' | 'Organic Soaps' | 'Crochet' | 'Resin Art';

export type AvailabilityStatus = 'In Stock' | 'Low Stock' | 'Made to Order' | 'Sold Out';

export type SortOption = 'price-asc' | 'price-desc' | 'popular' | 'rating' | 'newest';

export type CustomizableFilter = 'all' | 'customizable' | 'non-customizable';

export type ProductSource = 'supabase' | 'fallback';

export type DeliveryOption = 'standard' | 'express' | 'studio-pickup';

export type PaymentMethod = 'card' | 'paypal' | 'cod';

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  price: number;
  oldPrice: number | null;
  rating: number;
  reviewsCount: number;
  badge: string | null;
  shortDescription: string;
  description: string;
  images: string[];
  availability: AvailabilityStatus;
  customizable: boolean;
  popularity: number;
  isNew: boolean;
  material: string;
  featured: boolean;
  bestSeller: boolean;
  createdAt: string;
  accent: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
  customizationText: string;
}

export interface FiltersState {
  search: string;
  categories: ProductCategory[];
  priceRange: [number, number];
  rating: number;
  availability: AvailabilityStatus[];
  customizable: CustomizableFilter;
  sortBy: SortOption;
}

export interface ProductFetchResult {
  products: Product[];
  source: ProductSource;
  error?: string;
}

export interface CheckoutShipping {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export interface CheckoutPreferences {
  deliveryOption: DeliveryOption;
  paymentMethod: PaymentMethod;
}

export interface PlacedOrder {
  orderNumber: string;
  createdAt: string;
  items: CartLine[];
  shipping: CheckoutShipping;
  preferences: CheckoutPreferences;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
}

export interface ActiveFilterChip {
  id: string;
  label: string;
  type: 'search' | 'category' | 'price' | 'rating' | 'availability' | 'customizable';
  value?: string;
}
