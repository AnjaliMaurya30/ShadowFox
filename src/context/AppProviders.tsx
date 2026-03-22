import type { PropsWithChildren } from 'react';
import { CartProvider } from './CartContext';
import { FiltersProvider } from './FiltersContext';
import { ProductsProvider } from './ProductsContext';
import { RecentlyViewedProvider } from './RecentlyViewedContext';
import { WishlistProvider } from './WishlistContext';

export const AppProviders = ({ children }: PropsWithChildren) => (
  <ProductsProvider>
    <RecentlyViewedProvider>
      <WishlistProvider>
        <CartProvider>
          <FiltersProvider>{children}</FiltersProvider>
        </CartProvider>
      </WishlistProvider>
    </RecentlyViewedProvider>
  </ProductsProvider>
);
