import { createContext, useContext } from 'react';

import type { FormFieldContextValue } from './types';

export const FormFieldContext = createContext<FormFieldContextValue | null>(
  null,
);

/**
 * Connects a custom control to the surrounding FormField:
 * `<MyControl {...useFormField().controlProps} />`.
 */
export const useFormField = () => {
  const context = useContext(FormFieldContext);

  if (!context) {
    throw new Error('useFormField must be used within FormField.');
  }

  return context;
};
