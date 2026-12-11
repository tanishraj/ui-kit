import type { ElementType } from 'react';

import { cn } from '@/utils/classNames';

import { mergeLayoutStyle } from '../Box/Box.helpers';
import { getFlexLayout } from './Flex.helpers';
import type { FlexProps } from './types';

export function Flex<TElement extends ElementType = 'div'>({
  as,
  direction,
  gap,
  gapX,
  gapY,
  align,
  justify,
  wrap,
  inline,
  padding,
  paddingX,
  paddingY,
  className,
  style,
  children,
  ref,
  ...restProps
}: FlexProps<TElement>) {
  const Component = (as ?? 'div') as ElementType;
  const layout = getFlexLayout({
    direction,
    gap,
    gapX,
    gapY,
    align,
    justify,
    wrap,
    inline,
    padding,
    paddingX,
    paddingY,
  });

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
