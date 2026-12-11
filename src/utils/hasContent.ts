import type { ReactNode } from 'react';

/**
 * Whether a ReactNode would render something visible. `undefined`, `null`,
 * `false` and the empty string count as empty, so `error=''` reads as
 * "no error" rather than replacing a caption with nothing.
 */
export const hasContent = (value: ReactNode | undefined): boolean =>
  value !== undefined && value !== null && value !== false && value !== '';

/** The first value that has content, e.g. an error before its caption. */
export const firstWithContent = (
  ...values: (ReactNode | undefined)[]
): ReactNode | undefined => values.find(hasContent);
