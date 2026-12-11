import type { ComponentPropsWithRef, ElementType } from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { RemoveNull } from '@/utils/types';

import type { BoxOwnProps, LayoutSpace, ResponsiveValue } from '../Box';
import type { flexDirectionClasses, flexStyles } from './Flex.styles';

type FlexStyleProps = RemoveNull<VariantProps<typeof flexStyles>>;

export type FlexDirection = keyof typeof flexDirectionClasses;
export type FlexAlign = NonNullable<FlexStyleProps['align']>;
export type FlexJustify = NonNullable<FlexStyleProps['justify']>;
export type FlexWrap = NonNullable<FlexStyleProps['wrap']>;

export interface FlexOwnProps extends BoxOwnProps {
  /** Main axis. Defaults to `row`. Pass per-breakpoint values to switch, e.g. `{ base: 'column', md: 'row' }`. */
  direction?: ResponsiveValue<FlexDirection>;
  /** Space between children on both axes. */
  gap?: ResponsiveValue<LayoutSpace>;
  /** Space between columns. Overrides `gap` horizontally. */
  gapX?: ResponsiveValue<LayoutSpace>;
  /** Space between rows. Overrides `gap` vertically. */
  gapY?: ResponsiveValue<LayoutSpace>;
  /** Cross-axis alignment (`align-items`). */
  align?: FlexAlign;
  /** Main-axis distribution (`justify-content`). */
  justify?: FlexJustify;
  wrap?: FlexWrap;
  /** Renders `inline-flex` instead of `flex`. */
  inline?: boolean;
}

export type FlexProps<TElement extends ElementType = 'div'> = FlexOwnProps & {
  /** Element to render, e.g. `nav`, `ul`, `header` or `form`. */
  as?: TElement;
} & Omit<ComponentPropsWithRef<TElement>, keyof FlexOwnProps | 'as'>;
