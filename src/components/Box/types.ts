import type {
  ComponentPropsWithRef,
  CSSProperties,
  ElementType,
  ReactNode,
} from 'react';

/** Breakpoints, matching the theme's `--breakpoint-*` values. `base` applies below `sm`. */
export type LayoutBreakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * A value, or one value per breakpoint (mobile first), e.g.
 * `{ base: 'column', md: 'row' }`. Each breakpoint applies from its width up.
 */
export type ResponsiveValue<T> = T | Partial<Record<LayoutBreakpoint, T>>;

/** Steps of the theme spacing scale: `4` = `calc(var(--spacing) * 4)` = 1rem by default. */
export type LayoutSpace =
  | 0
  | 0.5
  | 1
  | 1.5
  | 2
  | 2.5
  | 3
  | 3.5
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 14
  | 16
  | 20
  | 24
  | 28
  | 32;

export interface BoxOwnProps {
  /** Padding on every side. */
  padding?: ResponsiveValue<LayoutSpace>;
  /** Left and right padding. Overrides `padding` on those sides. */
  paddingX?: ResponsiveValue<LayoutSpace>;
  /** Top and bottom padding. Overrides `padding` on those sides. */
  paddingY?: ResponsiveValue<LayoutSpace>;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

// `as` is typed by the generic so the rendered element's own props
// (e.g. `href` for `a`) are accepted and checked.
export type BoxProps<TElement extends ElementType = 'div'> = BoxOwnProps & {
  /** Element to render, e.g. `section`, `ul`, `main` or `a`. */
  as?: TElement;
} & Omit<ComponentPropsWithRef<TElement>, keyof BoxOwnProps | 'as'>;
