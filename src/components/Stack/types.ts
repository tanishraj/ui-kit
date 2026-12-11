import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';

import type { FlexOwnProps } from '../Flex';

export interface StackOwnProps extends FlexOwnProps {
  /**
   * Rendered between children, e.g. `<Divider />` for a column stack or
   * `<Divider orientation="vertical" />` for a row.
   */
  divider?: ReactNode;
}

export type StackProps<TElement extends ElementType = 'div'> = StackOwnProps & {
  /** Element to render, e.g. `ul`, `ol`, `section` or `form`. */
  as?: TElement;
} & Omit<ComponentPropsWithRef<TElement>, keyof StackOwnProps | 'as'>;
