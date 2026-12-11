import type { ElementType } from 'react';

import { cn } from '@/utils/classNames';

import {
  addPadding,
  createLayoutStyles,
  mergeLayoutStyle,
} from './Box.helpers';
import type { BoxProps } from './types';

export function Box<TElement extends ElementType = 'div'>({
  as,
  padding,
  paddingX,
  paddingY,
  className,
  style,
  children,
  ref,
  ...restProps
}: BoxProps<TElement>) {
  const Component = (as ?? 'div') as ElementType;
  const layout = createLayoutStyles();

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
