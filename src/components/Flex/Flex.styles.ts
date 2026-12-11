import { cva } from 'class-variance-authority';

import type { BreakpointClasses } from '../Box/Box.helpers';

export const flexStyles = cva('', {
  variants: {
    inline: {
      true: 'inline-flex',
      false: 'flex',
    },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },
    justify: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around',
      evenly: 'justify-evenly',
    },
    wrap: {
      nowrap: 'flex-nowrap',
      wrap: 'flex-wrap',
      'wrap-reverse': 'flex-wrap-reverse',
    },
  },
  defaultVariants: {
    inline: false,
  },
});

export const flexDirectionClasses: Record<
  'row' | 'column' | 'row-reverse' | 'column-reverse',
  BreakpointClasses
> = {
  row: {
    base: 'flex-row',
    sm: 'sm:flex-row',
    md: 'md:flex-row',
    lg: 'lg:flex-row',
    xl: 'xl:flex-row',
    '2xl': '2xl:flex-row',
  },
  column: {
    base: 'flex-col',
    sm: 'sm:flex-col',
    md: 'md:flex-col',
    lg: 'lg:flex-col',
    xl: 'xl:flex-col',
    '2xl': '2xl:flex-col',
  },
  'row-reverse': {
    base: 'flex-row-reverse',
    sm: 'sm:flex-row-reverse',
    md: 'md:flex-row-reverse',
    lg: 'lg:flex-row-reverse',
    xl: 'xl:flex-row-reverse',
    '2xl': '2xl:flex-row-reverse',
  },
  'column-reverse': {
    base: 'flex-col-reverse',
    sm: 'sm:flex-col-reverse',
    md: 'md:flex-col-reverse',
    lg: 'lg:flex-col-reverse',
    xl: 'xl:flex-col-reverse',
    '2xl': '2xl:flex-col-reverse',
  },
};
