'use client';

import { createContext, useContext } from 'react';
import { useScrollHeaderHiddenState } from '@/hooks/use-scroll-header-hidden';

const ScrollHeaderContext = createContext(false);

export function ScrollHeaderProvider({ children }: { children: React.ReactNode }) {
  const isHeaderHidden = useScrollHeaderHiddenState();

  return (
    <ScrollHeaderContext.Provider value={isHeaderHidden}>{children}</ScrollHeaderContext.Provider>
  );
}

export function useScrollHeaderHidden(): boolean {
  return useContext(ScrollHeaderContext);
}
