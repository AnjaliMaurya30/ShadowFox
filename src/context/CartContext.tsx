import type { PropsWithChildren } from 'react';
import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CartLine } from '../types';

type CartContextValue = {
  items: CartLine[];
  cartCount: number;
  appliedCoupon: string;
  addToCart: (productId: string, quantity?: number, customizationText?: string) => void;
  updateQuantity: (productId: string, customizationText: string, quantity: number) => void;
  removeFromCart: (productId: string, customizationText: string) => void;
  clearCart: () => void;
  setAppliedCoupon: (code: string) => void;
  clearCoupon: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: PropsWithChildren) => {
  const [items, setItems] = useLocalStorage<CartLine[]>('hh-cart-items', []);
  const [appliedCoupon, setAppliedCouponStorage] = useLocalStorage<string>('hh-cart-coupon', '');

  const addToCart = (productId: string, quantity = 1, customizationText = '') => {
    const normalizedCustomization = customizationText.trim();

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) =>
          item.productId === productId && item.customizationText === normalizedCustomization,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.productId === productId && item.customizationText === normalizedCustomization
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          productId,
          quantity,
          customizationText: normalizedCustomization,
        },
      ];
    });
  };

  const updateQuantity = (productId: string, customizationText: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((currentItems) =>
        currentItems.filter(
          (item) =>
            !(
              item.productId === productId &&
              item.customizationText === customizationText
            ),
        ),
      );
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.productId === productId && item.customizationText === customizationText
          ? { ...item, quantity }
          : item,
      ),
    );
  };

  const removeFromCart = (productId: string, customizationText: string) => {
    setItems((currentItems) =>
      currentItems.filter(
        (item) =>
          !(item.productId === productId && item.customizationText === customizationText),
      ),
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const setAppliedCoupon = (code: string) => {
    setAppliedCouponStorage(code.trim().toUpperCase());
  };

  const clearCoupon = () => {
    setAppliedCouponStorage('');
  };

  const cartCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        cartCount,
        appliedCoupon,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        setAppliedCoupon,
        clearCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider.');
  }

  return context;
};
