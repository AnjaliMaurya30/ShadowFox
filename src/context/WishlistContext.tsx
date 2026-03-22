import type { PropsWithChildren } from 'react';
import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

type WishlistContextValue = {
  wishlistIds: string[];
  wishlistCount: number;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
};

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export const WishlistProvider = ({ children }: PropsWithChildren) => {
  const [wishlistIds, setWishlistIds] = useLocalStorage<string[]>('hh-wishlist-items', []);

  const toggleWishlist = (productId: string) => {
    setWishlistIds((currentItems) =>
      currentItems.includes(productId)
        ? currentItems.filter((id) => id !== productId)
        : [productId, ...currentItems],
    );
  };

  const removeFromWishlist = (productId: string) => {
    setWishlistIds((currentItems) => currentItems.filter((id) => id !== productId));
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistCount: wishlistIds.length,
        toggleWishlist,
        removeFromWishlist,
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error('useWishlist must be used inside WishlistProvider.');
  }

  return context;
};
