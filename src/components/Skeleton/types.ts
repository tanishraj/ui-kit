import type { ComponentPropsWithRef, CSSProperties } from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { RemoveNull } from '@/utils/types';

import { skeletonStyles } from './Skeleton.styles';

type SkeletonStyleProps = RemoveNull<VariantProps<typeof skeletonStyles>>;

export type SkeletonAppearances = NonNullable<SkeletonStyleProps['appearance']>;

export type SkeletonVariants = NonNullable<SkeletonStyleProps['variant']>;

export type SkeletonSizes = NonNullable<SkeletonStyleProps['size']>;

export type SkeletonAnimations = NonNullable<SkeletonStyleProps['animation']>;

export interface SkeletonProps extends ComponentPropsWithRef<'span'> {
  /** Shape of the placeholder. */
  appearance?: SkeletonAppearances;
  /** Tint of the placeholder. `default` is neutral. */
  variant?: SkeletonVariants;
  /** Line height for `text`, diameter for `circle`, height for `rect`. */
  size?: SkeletonSizes;
  animation?: SkeletonAnimations;
  /** Inverted color mode for dark surfaces. */
  inverted?: boolean;
  /** Number of lines for the `text` appearance. The last line is shorter. */
  lines?: number;
  /** Explicit width, e.g. `120` (px) or `'60%'`. */
  width?: CSSProperties['width'];
  /** Explicit height, e.g. `48` (px) or `'3rem'`. */
  height?: CSSProperties['height'];
  /**
   * While `true`, renders the placeholder. Wrapped `children` are kept
   * invisible inside it so the placeholder takes their size.
   * When `false`, renders `children` as they are.
   */
  loading?: boolean;
}
