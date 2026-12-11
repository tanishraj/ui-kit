import type {
  ComponentPropsWithRef,
  ElementType,
  HTMLAttributes,
  ReactNode,
} from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { RemoveNull } from '@/utils/types';

import { cardFooterStyles, cardStyles } from './Card.styles';

type CardStyleProps = RemoveNull<VariantProps<typeof cardStyles>>;

export type CardAppearances = NonNullable<CardStyleProps['appearance']>;
export type CardVariants = NonNullable<CardStyleProps['variant']>;
export type CardSizes = NonNullable<CardStyleProps['size']>;
export type CardFooterJustify = NonNullable<
  RemoveNull<VariantProps<typeof cardFooterStyles>>['justify']
>;

export type CardElement = ElementType;

export interface CardContextValue {
  size: CardSizes;
}

export interface CardOwnProps {
  /** Surface treatment. */
  appearance?: CardAppearances;
  /** Semantic color: tints the border (`outline`, `elevated`) or the fill (`filled`). */
  variant?: CardVariants;
  /** Spacing scale, shared with every card section. */
  size?: CardSizes;
  /** Adds hover and focus-visible styles, for cards rendered as a link or button. */
  interactive?: boolean;
  children?: ReactNode;
  className?: string;
}

// `as` is typed by the generic so the rendered element's own props
// (e.g. `href` for `a`, `type` for `button`) are accepted and checked.
export type CardProps<TElement extends CardElement = 'div'> = CardOwnProps & {
  /** Element to render, e.g. `article`, `section`, `li`, `a` or `button`. */
  as?: TElement;
} & Omit<ComponentPropsWithRef<TElement>, keyof CardOwnProps | 'as'>;

export interface CardHeaderProps extends ComponentPropsWithRef<'div'> {
  /** Content aligned to the end of the header, e.g. a menu or badge. */
  action?: ReactNode;
}

export type CardTitleElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. Pick the one that fits the page outline. */
  as?: CardTitleElement;
  ref?: ComponentPropsWithRef<'h3'>['ref'];
}

export type CardDescriptionProps = ComponentPropsWithRef<'p'>;

export type CardBodyProps = ComponentPropsWithRef<'div'>;

export interface CardFooterProps extends ComponentPropsWithRef<'div'> {
  justify?: CardFooterJustify;
}

export type CardMediaProps = ComponentPropsWithRef<'div'>;
