import { cn } from '@/utils/classNames';

import { cardMediaStyles } from './Card.styles';
import { useCard } from './context';
import type { CardMediaProps } from './types';

export function CardMedia({ className, ...restProps }: CardMediaProps) {
  const { size } = useCard();

  return (
    <div
      {...restProps}
      data-slot='card-media'
      className={cn(cardMediaStyles({ size }), className)}
    />
  );
}
