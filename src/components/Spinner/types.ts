import type { ComponentPropsWithRef } from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { RemoveNull } from '@/utils/types';

import { spinnerIndicatorStyles, spinnerStyles } from './Spinner.styles';

export type SpinnerVariants = NonNullable<
  RemoveNull<VariantProps<typeof spinnerStyles>>['variant']
>;

export type SpinnerAppearances = NonNullable<
  RemoveNull<VariantProps<typeof spinnerIndicatorStyles>>['appearance']
>;

export type SpinnerSizes = NonNullable<
  RemoveNull<VariantProps<typeof spinnerStyles>>['size']
>;

export type SpinnerLabelPositions = NonNullable<
  RemoveNull<VariantProps<typeof spinnerStyles>>['labelPosition']
>;

export interface SpinnerProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'children'
> {
  /** Visual form of the loading indicator. */
  appearance?: SpinnerAppearances;
  /** Semantic color of the indicator and label. */
  variant?: SpinnerVariants;
  size?: SpinnerSizes;
  /** Inverted color mode for dark surfaces. */
  inverted?: boolean;
  /** Text announced to assistive technology, and shown when `showLabel` is set. */
  label?: string;
  /** Renders `label` visibly next to the indicator. */
  showLabel?: boolean;
  labelPosition?: SpinnerLabelPositions;
  labelClassName?: string;
  indicatorClassName?: string;
}
