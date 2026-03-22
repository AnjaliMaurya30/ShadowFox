import type { PropsWithChildren } from 'react';
import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

type RecentlyViewedContextValue = {
  recentlyViewedIds: string[];
  recordView: (productId: string) => void;
  clearRecentlyViewed: () => void;
};

const RecentlyViewedContext = createContext<RecentlyViewedContextValue | undefined>(undefined);

export const RecentlyViewedProvider = ({ children }: PropsWithChildren) => {
  const [recentlyViewedIds, setRecentlyViewedIds] = useLocalStorage<string[]>(
    'hh-recently-viewed',
    [],
  );

  const recordView = (productId: string) => {
    setRecentlyViewedIds((currentItems) => [productId, ...currentItems.filter((id) => id !== productId)].slice(0, 8));
  };

  const clearRecentlyViewed = () => {
    setRecentlyViewedIds([]);
  };

  return (
    <RecentlyViewedContext.Provider
      value={{
        recentlyViewedIds,
        recordView,
        clearRecentlyViewed,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  );
};

export const useRecentlyViewed = () => {
  const context = useContext(RecentlyViewedContext);

  if (!context) {
    throw new Error('useRecentlyViewed must be used inside RecentlyViewedProvider.');
  }

  return context;
};
