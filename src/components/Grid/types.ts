import type { ComponentPropsWithRef, ElementType } from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { RemoveNull } from '@/utils/types';

import type { BoxOwnProps, LayoutSpace, ResponsiveValue } from '../Box';
import type { gridStyles } from './Grid.styles';

type GridStyleProps = RemoveNull<VariantProps<typeof gridStyles>>;

export type GridAlign = NonNullable<GridStyleProps['align']>;
export type GridJustify = NonNullable<GridStyleProps['justify']>;
export type GridFlow = NonNullable<GridStyleProps['flow']>;

export interface GridOwnProps extends BoxOwnProps {
  /** Number of equal-width columns, e.g. `{ base: 1, sm: 2, lg: 4 }`. */
  columns?: ResponsiveValue<number>;
  /**
   * Fits as many columns as there is room for, each at least this wide
   * (a CSS length, or pixels for a number). Overrides `columns`.
   */
  minChildWidth?: string | number;
  /** Number of equal-height rows. */
  rows?: ResponsiveValue<number>;
  /** Space between cells on both axes. */
  gap?: ResponsiveValue<LayoutSpace>;
  /** Space between columns. Overrides `gap` horizontally. */
  gapX?: ResponsiveValue<LayoutSpace>;
  /** Space between rows. Overrides `gap` vertically. */
  gapY?: ResponsiveValue<LayoutSpace>;
  /** Vertical alignment of items in their cells (`align-items`). */
  align?: GridAlign;
  /** Horizontal alignment of items in their cells (`justify-items`). */
  justify?: GridJustify;
  /** Auto-placement direction (`grid-auto-flow`). */
  flow?: GridFlow;
  /** Renders `inline-grid` instead of `grid`. */
  inline?: boolean;
}

export type GridProps<TElement extends ElementType = 'div'> = GridOwnProps & {
  /** Element to render, e.g. `ul`, `section` or `dl`. */
  as?: TElement;
} & Omit<ComponentPropsWithRef<TElement>, keyof GridOwnProps | 'as'>;

/** A number of tracks to span, or `full` for the whole row or column. */
export type GridSpan = number | 'full';

export interface GridItemOwnProps extends BoxOwnProps {
  /** Columns to span, e.g. `{ base: 'full', md: 2 }`. */
  colSpan?: ResponsiveValue<GridSpan>;
  /** Rows to span. */
  rowSpan?: ResponsiveValue<GridSpan>;
}

export type GridItemProps<TElement extends ElementType = 'div'> =
  GridItemOwnProps & {
    /** Element to render, e.g. `li`, `article` or `section`. */
    as?: TElement;
  } & Omit<ComponentPropsWithRef<TElement>, keyof GridItemOwnProps | 'as'>;
