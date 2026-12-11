import type { ComponentPropsWithRef, ElementType } from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { RemoveNull } from '@/utils/types';

import type { BoxOwnProps } from '../Box';
import type { containerStyles } from './Container.styles';

export type ContainerSizes = NonNullable<
  RemoveNull<VariantProps<typeof containerStyles>>['size']
>;

export interface ContainerOwnProps extends BoxOwnProps {
  /**
   * Maximum width: a breakpoint width (`sm` 640px … `2xl` 1536px), `prose`
   * (about 65 characters) or `full`.
   */
  size?: ContainerSizes;
  /**
   * Side padding that grows with the screen (1rem, 1.5rem from `sm`, 2rem
   * from `lg`). Ignored when `padding` or `paddingX` is set.
   */
  gutter?: boolean;
}

export type ContainerProps<TElement extends ElementType = 'div'> =
  ContainerOwnProps & {
    /** Element to render, e.g. `main`, `section`, `header` or `footer`. */
    as?: TElement;
  } & Omit<ComponentPropsWithRef<TElement>, keyof ContainerOwnProps | 'as'>;
