import {
  Children,
  cloneElement,
  type ElementType,
  Fragment,
  isValidElement,
  type ReactNode,
} from 'react';

import { cn } from '@/utils/classNames';

import { mergeLayoutStyle, withBase } from '../Box/Box.helpers';
import { getFlexLayout } from '../Flex/Flex.helpers';
import type { StackProps } from './types';

const DEFAULT_GAP = 4;

const interleave = (children: ReactNode, divider: ReactNode) => {
  const items: ReactNode[] = [];

  Children.toArray(children).forEach((child, index) => {
    if (index > 0) {
      const key = `stack-divider-${index}`;

      items.push(
        isValidElement(divider) ? (
          cloneElement(divider, { key })
        ) : (
          <Fragment key={key}>{divider}</Fragment>
        ),
      );
    }

    items.push(child);
  });

  return items;
};

/**
 * A flex column (or row) with consistent spacing between children.
 * Breakpoints without a `direction` or `gap` fall back to `column` and `4`.
 */
export function Stack<TElement extends ElementType = 'div'>({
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
  divider,
  className,
  style,
  children,
  ref,
  ...restProps
}: StackProps<TElement>) {
  const Component = (as ?? 'div') as ElementType;
  const layout = getFlexLayout({
    direction: withBase(direction, 'column'),
    gap: withBase(gap, DEFAULT_GAP),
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
      {divider === undefined || divider === null || divider === false
        ? children
        : interleave(children, divider)}
    </Component>
  );
}
