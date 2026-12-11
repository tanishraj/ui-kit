import type { ElementType } from 'react';

import { cn } from '@/utils/classNames';

import { textHeadingDefaults, textStyles } from './Text.styles';
import type { TextElement, TextHeadingElement, TextProps } from './types';

const isHeadingElement = (element: unknown): element is TextHeadingElement =>
  typeof element === 'string' &&
  Object.prototype.hasOwnProperty.call(textHeadingDefaults, element);

export function Text<TElement extends TextElement = 'span'>({
  align = 'left',
  as,
  children,
  className,
  italic = false,
  ref,
  size,
  tone = 'default',
  transform = 'none',
  truncate = false,
  weight,
  ...restProps
}: TextProps<TElement>) {
  const Component = (as ?? 'span') as ElementType;
  const headingDefaults = isHeadingElement(as)
    ? textHeadingDefaults[as]
    : undefined;
  const resolvedSize = size ?? headingDefaults?.size ?? 'md';
  const resolvedWeight = weight ?? headingDefaults?.weight ?? 'regular';

  return (
    <Component
      {...restProps}
      ref={ref}
      className={cn(
        textStyles({
          align,
          italic,
          size: resolvedSize,
          tone,
          transform,
          truncate,
          weight: resolvedWeight,
        }),
        className,
      )}
    >
      {children}
    </Component>
  );
}
