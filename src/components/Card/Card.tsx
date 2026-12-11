import { type ElementType, useMemo } from 'react';

import { cn } from '@/utils/classNames';

import { cardStyles } from './Card.styles';
import { CardContext } from './context';
import type { CardElement, CardProps } from './types';

export function Card<TElement extends CardElement = 'div'>({
  as,
  appearance = 'outline',
  variant = 'default',
  size = 'md',
  interactive = false,
  children,
  className,
  ref,
  ...restProps
}: CardProps<TElement>) {
  const Component = (as ?? 'div') as ElementType;
  const contextValue = useMemo(() => ({ size }), [size]);

  return (
    <CardContext value={contextValue}>
      <Component
        {...restProps}
        ref={ref}
        data-appearance={appearance}
        className={cn(
          cardStyles({ appearance, variant, size, interactive }),
          className,
        )}
      >
        {children}
      </Component>
    </CardContext>
  );
}
