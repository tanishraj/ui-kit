import type { CSSProperties } from 'react';

import type {
  BoxOwnProps,
  LayoutBreakpoint,
  LayoutSpace,
  ResponsiveValue,
} from './types';

/*
 * Responsive layout props set CSS variables inline (`--layout-gap-md: …`)
 * and add a fixed class that reads each one (`md:gap-(--layout-gap-md)`).
 * Every class therefore appears literally in this source, so Tailwind always
 * generates it. A class is added only where its variable is set on the same
 * element, so nested layouts never read a parent's variables.
 */

export const LAYOUT_BREAKPOINTS: readonly LayoutBreakpoint[] = [
  'base',
  'sm',
  'md',
  'lg',
  'xl',
  '2xl',
];

export type BreakpointClasses = Record<LayoutBreakpoint, string>;

export interface LayoutStyles {
  classNames: string[];
  style: Record<string, string>;
}

export const createLayoutStyles = (): LayoutStyles => ({
  classNames: [],
  style: {},
});

const isPerBreakpoint = <T>(
  value: ResponsiveValue<T>,
): value is Partial<Record<LayoutBreakpoint, T>> =>
  typeof value === 'object' && value !== null;

export const forEachBreakpoint = <T>(
  value: ResponsiveValue<T> | undefined,
  callback: (breakpoint: LayoutBreakpoint, value: T) => void,
) => {
  if (value === undefined) {
    return;
  }

  if (!isPerBreakpoint(value)) {
    callback('base', value);
    return;
  }

  LAYOUT_BREAKPOINTS.forEach(breakpoint => {
    const breakpointValue = value[breakpoint];

    if (breakpointValue !== undefined) {
      callback(breakpoint, breakpointValue);
    }
  });
};

/** Fills in `base` when a value is given only from some breakpoint up. */
export const withBase = <T>(
  value: ResponsiveValue<T> | undefined,
  base: T,
): ResponsiveValue<T> => {
  if (value === undefined) {
    return base;
  }

  if (isPerBreakpoint(value) && value.base === undefined) {
    return { base, ...value };
  }

  return value;
};

/** Sets `--{name}` (or `--{name}-{breakpoint}`) and adds the class that reads it. */
export const addResponsiveVariable = <T>(
  target: LayoutStyles,
  value: ResponsiveValue<T> | undefined,
  name: string,
  classes: BreakpointClasses,
  toCss: (value: T) => string,
) => {
  forEachBreakpoint(value, (breakpoint, breakpointValue) => {
    const variable =
      breakpoint === 'base' ? `--${name}` : `--${name}-${breakpoint}`;

    target.classNames.push(classes[breakpoint]);
    target.style[variable] = toCss(breakpointValue);
  });
};

/** Adds a static class per breakpoint for keyword values, e.g. flex direction. */
export const addResponsiveClass = <T extends string>(
  target: LayoutStyles,
  value: ResponsiveValue<T> | undefined,
  classes: Record<T, BreakpointClasses>,
) => {
  forEachBreakpoint(value, (breakpoint, breakpointValue) => {
    target.classNames.push(classes[breakpointValue][breakpoint]);
  });
};

export const spaceToCss = (space: LayoutSpace) =>
  `calc(var(--spacing) * ${space})`;

/** Layout variables first, so the consumer's own `style` wins. */
export const mergeLayoutStyle = (
  layoutStyle: Record<string, string>,
  style: CSSProperties | undefined,
): CSSProperties | undefined => {
  if (Object.keys(layoutStyle).length === 0) {
    return style;
  }

  return { ...layoutStyle, ...style } as CSSProperties;
};

const paddingClasses: BreakpointClasses = {
  base: 'p-(--layout-padding)',
  sm: 'sm:p-(--layout-padding-sm)',
  md: 'md:p-(--layout-padding-md)',
  lg: 'lg:p-(--layout-padding-lg)',
  xl: 'xl:p-(--layout-padding-xl)',
  '2xl': '2xl:p-(--layout-padding-2xl)',
};

const paddingXClasses: BreakpointClasses = {
  base: 'px-(--layout-padding-x)',
  sm: 'sm:px-(--layout-padding-x-sm)',
  md: 'md:px-(--layout-padding-x-md)',
  lg: 'lg:px-(--layout-padding-x-lg)',
  xl: 'xl:px-(--layout-padding-x-xl)',
  '2xl': '2xl:px-(--layout-padding-x-2xl)',
};

const paddingYClasses: BreakpointClasses = {
  base: 'py-(--layout-padding-y)',
  sm: 'sm:py-(--layout-padding-y-sm)',
  md: 'md:py-(--layout-padding-y-md)',
  lg: 'lg:py-(--layout-padding-y-lg)',
  xl: 'xl:py-(--layout-padding-y-xl)',
  '2xl': '2xl:py-(--layout-padding-y-2xl)',
};

export const gapClasses: BreakpointClasses = {
  base: 'gap-(--layout-gap)',
  sm: 'sm:gap-(--layout-gap-sm)',
  md: 'md:gap-(--layout-gap-md)',
  lg: 'lg:gap-(--layout-gap-lg)',
  xl: 'xl:gap-(--layout-gap-xl)',
  '2xl': '2xl:gap-(--layout-gap-2xl)',
};

export const columnGapClasses: BreakpointClasses = {
  base: 'gap-x-(--layout-column-gap)',
  sm: 'sm:gap-x-(--layout-column-gap-sm)',
  md: 'md:gap-x-(--layout-column-gap-md)',
  lg: 'lg:gap-x-(--layout-column-gap-lg)',
  xl: 'xl:gap-x-(--layout-column-gap-xl)',
  '2xl': '2xl:gap-x-(--layout-column-gap-2xl)',
};

export const rowGapClasses: BreakpointClasses = {
  base: 'gap-y-(--layout-row-gap)',
  sm: 'sm:gap-y-(--layout-row-gap-sm)',
  md: 'md:gap-y-(--layout-row-gap-md)',
  lg: 'lg:gap-y-(--layout-row-gap-lg)',
  xl: 'xl:gap-y-(--layout-row-gap-xl)',
  '2xl': '2xl:gap-y-(--layout-row-gap-2xl)',
};

type PaddingProps = {
  [Key in 'padding' | 'paddingX' | 'paddingY']?: BoxOwnProps[Key] | undefined;
};

/** Padding classes and variables. Shared by every layout component. */
export const addPadding = (
  target: LayoutStyles,
  { padding, paddingX, paddingY }: PaddingProps,
) => {
  addResponsiveVariable(
    target,
    padding,
    'layout-padding',
    paddingClasses,
    spaceToCss,
  );
  addResponsiveVariable(
    target,
    paddingX,
    'layout-padding-x',
    paddingXClasses,
    spaceToCss,
  );
  addResponsiveVariable(
    target,
    paddingY,
    'layout-padding-y',
    paddingYClasses,
    spaceToCss,
  );
};

interface GapProps {
  gap?: ResponsiveValue<LayoutSpace> | undefined;
  gapX?: ResponsiveValue<LayoutSpace> | undefined;
  gapY?: ResponsiveValue<LayoutSpace> | undefined;
}

/** Gap classes and variables, for Flex, Stack and Grid. */
export const addGap = (target: LayoutStyles, { gap, gapX, gapY }: GapProps) => {
  addResponsiveVariable(target, gap, 'layout-gap', gapClasses, spaceToCss);
  addResponsiveVariable(
    target,
    gapX,
    'layout-column-gap',
    columnGapClasses,
    spaceToCss,
  );
  addResponsiveVariable(
    target,
    gapY,
    'layout-row-gap',
    rowGapClasses,
    spaceToCss,
  );
};
