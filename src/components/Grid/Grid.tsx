import type { ElementType } from 'react';

import { cn } from '@/utils/classNames';

import {
  addGap,
  addPadding,
  addResponsiveVariable,
  createLayoutStyles,
  mergeLayoutStyle,
} from '../Box/Box.helpers';
import { gridColumnsClasses, gridRowsClasses, gridStyles } from './Grid.styles';
import type { GridProps } from './types';

const repeatTracks = (count: number) => `repeat(${count}, minmax(0, 1fr))`;

const toLength = (value: string | number) =>
  typeof value === 'number' ? `${value}px` : value;

export function Grid<TElement extends ElementType = 'div'>({
  as,
  columns,
  minChildWidth,
  rows,
  gap,
  gapX,
  gapY,
  align,
  justify,
  flow,
  inline = false,
  padding,
  paddingX,
  paddingY,
  className,
  style,
  children,
  ref,
  ...restProps
}: GridProps<TElement>) {
  const Component = (as ?? 'div') as ElementType;
  const layout = createLayoutStyles();

  layout.classNames.push(gridStyles({ inline, align, justify, flow }));

  if (minChildWidth === undefined) {
    addResponsiveVariable(
      layout,
      columns,
      'layout-columns',
      gridColumnsClasses,
      repeatTracks,
    );
  } else {
    // `min(…, 100%)` keeps a single column from overflowing a narrow container.
    addResponsiveVariable(
      layout,
      minChildWidth,
      'layout-columns',
      gridColumnsClasses,
      width => `repeat(auto-fill, minmax(min(${toLength(width)}, 100%), 1fr))`,
    );
  }

  addResponsiveVariable(
    layout,
    rows,
    'layout-rows',
    gridRowsClasses,
    repeatTracks,
  );
  addGap(layout, { gap, gapX, gapY });
  addPadding(layout, { padding, paddingX, paddingY });

  return (
    <Component
      {...restProps}
      ref={ref}
      className={cn(layout.classNames, className)}
      style={mergeLayoutStyle(layout.style, style)}
    >
      {children}
    </Component>
  );
}
