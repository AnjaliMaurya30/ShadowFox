import type { PropsWithChildren } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { fetchProducts } from '../lib/productService';
import type { Product, ProductSource } from '../types';

type ProductsContextValue = {
  products: Product[];
  loading: boolean;
  source: ProductSource;
  error: string | null;
  refreshProducts: () => Promise<void>;
};

const ProductsContext = createContext<ProductsContextValue | undefined>(undefined);

export const ProductsProvider = ({ children }: PropsWithChildren) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<ProductSource>('fallback');
  const [error, setError] = useState<string | null>(null);

  const refreshProducts = async () => {
    setLoading(true);
    const result = await fetchProducts();
    setProducts(result.products);
    setSource(result.source);
    setError(result.error ?? null);
    setLoading(false);
  };

  useEffect(() => {
    void refreshProducts();
  }, []);

  return (
    <ProductsContext.Provider
      value={{
        products,
        loading,
        source,
        error,
        refreshProducts,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductsContext);

  if (!context) {
    throw new Error('useProducts must be used inside ProductsProvider.');
  }

  return context;
};
