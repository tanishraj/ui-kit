import type { ElementType } from 'react';

import { cn } from '@/utils/classNames';

import {
  addPadding,
  addResponsiveVariable,
  createLayoutStyles,
  mergeLayoutStyle,
} from '../Box/Box.helpers';
import { gridItemColumnClasses, gridItemRowClasses } from './Grid.styles';
import type { GridItemProps, GridSpan } from './types';

const spanToCss = (span: GridSpan) =>
  span === 'full' ? '1 / -1' : `span ${span} / span ${span}`;

export function GridItem<TElement extends ElementType = 'div'>({
  as,
  colSpan,
  rowSpan,
  padding,
  paddingX,
  paddingY,
  className,
  style,
  children,
  ref,
  ...restProps
}: GridItemProps<TElement>) {
  const Component = (as ?? 'div') as ElementType;
  const layout = createLayoutStyles();

  addResponsiveVariable(
    layout,
    colSpan,
    'layout-column',
    gridItemColumnClasses,
    spanToCss,
  );
  addResponsiveVariable(
    layout,
    rowSpan,
    'layout-row',
    gridItemRowClasses,
    spanToCss,
  );
  addPadding(layout, { padding, paddingX, paddingY });

  return (
    <Component
      {...restProps}
      ref={ref}
      className={cn(layout.classNames, className) || undefined}
      style={mergeLayoutStyle(layout.style, style)}
    >
      {children}
    </Component>
  );
}
