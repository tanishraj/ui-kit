import { createContext, useContext } from 'react';

import type { CardContextValue } from './types';

export const CardContext = createContext<CardContextValue | null>(null);

export const useCard = () => {
  const context = useContext(CardContext);

  if (!context) {
    throw new Error('Card compound components must be used within Card.');
  }

  return context;
};
