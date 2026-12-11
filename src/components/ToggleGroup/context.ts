import { createContext, useContext } from 'react';

import type { ToggleGroupContextValue } from './types';

export const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(
  null,
);

export const useToggleGroupContext = () => {
  const context = useContext(ToggleGroupContext);

  if (!context) {
    throw new Error('ToggleGroupItem must be used within a ToggleGroup.');
  }

  return context;
};
