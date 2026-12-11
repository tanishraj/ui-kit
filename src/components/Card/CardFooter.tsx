import { cn } from '@/utils/classNames';

import { cardFooterStyles } from './Card.styles';
import { useCard } from './context';
import type { CardFooterProps } from './types';

export function CardFooter({
  justify = 'end',
  className,
  ...restProps
}: CardFooterProps) {
  const { size } = useCard();

  return (
    <div
      {...restProps}
      data-slot='card-footer'
      className={cn(cardFooterStyles({ size, justify }), className)}
    />
  );
}
