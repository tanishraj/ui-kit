import type { ElementType } from 'react';

import { cn } from '@/utils/classNames';

import {
  addPadding,
  createLayoutStyles,
  mergeLayoutStyle,
} from '../Box/Box.helpers';
import { containerStyles } from './Container.styles';
import type { ContainerProps } from './types';

/** Centres content and caps its width. */
export function Container<TElement extends ElementType = 'div'>({
  as,
  size = 'lg',
  gutter = true,
  padding,
  paddingX,
  paddingY,
  className,
  style,
  children,
  ref,
  ...restProps
}: ContainerProps<TElement>) {
  const Component = (as ?? 'div') as ElementType;
  const layout = createLayoutStyles();
  // The gutter's breakpoint classes would beat a padding prop, so drop it.
  const showGutter = gutter && padding === undefined && paddingX === undefined;

  layout.classNames.push(containerStyles({ size, gutter: showGutter }));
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
