import { cva } from 'class-variance-authority';

import type { BreakpointClasses } from '../Box/Box.helpers';

export const gridStyles = cva('', {
  variants: {
    inline: {
      true: 'inline-grid',
      false: 'grid',
    },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },
    justify: {
      start: 'justify-items-start',
      center: 'justify-items-center',
      end: 'justify-items-end',
      stretch: 'justify-items-stretch',
    },
    flow: {
      row: 'grid-flow-row',
      column: 'grid-flow-col',
      'row-dense': 'grid-flow-row-dense',
      'column-dense': 'grid-flow-col-dense',
    },
  },
  defaultVariants: {
    inline: false,
  },
});

export const gridColumnsClasses: BreakpointClasses = {
  base: 'grid-cols-(--layout-columns)',
  sm: 'sm:grid-cols-(--layout-columns-sm)',
  md: 'md:grid-cols-(--layout-columns-md)',
  lg: 'lg:grid-cols-(--layout-columns-lg)',
  xl: 'xl:grid-cols-(--layout-columns-xl)',
  '2xl': '2xl:grid-cols-(--layout-columns-2xl)',
};

export const gridRowsClasses: BreakpointClasses = {
  base: 'grid-rows-(--layout-rows)',
  sm: 'sm:grid-rows-(--layout-rows-sm)',
  md: 'md:grid-rows-(--layout-rows-md)',
  lg: 'lg:grid-rows-(--layout-rows-lg)',
  xl: 'xl:grid-rows-(--layout-rows-xl)',
  '2xl': '2xl:grid-rows-(--layout-rows-2xl)',
};

export const gridItemColumnClasses: BreakpointClasses = {
  base: 'col-(--layout-column)',
  sm: 'sm:col-(--layout-column-sm)',
  md: 'md:col-(--layout-column-md)',
  lg: 'lg:col-(--layout-column-lg)',
  xl: 'xl:col-(--layout-column-xl)',
  '2xl': '2xl:col-(--layout-column-2xl)',
};

export const gridItemRowClasses: BreakpointClasses = {
  base: 'row-(--layout-row)',
  sm: 'sm:row-(--layout-row-sm)',
  md: 'md:row-(--layout-row-md)',
  lg: 'lg:row-(--layout-row-lg)',
  xl: 'xl:row-(--layout-row-xl)',
  '2xl': '2xl:row-(--layout-row-2xl)',
};
