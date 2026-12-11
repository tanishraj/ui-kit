import { cn } from '@/utils/classNames';

import { cardTitleStyles } from './Card.styles';
import { useCard } from './context';
import type { CardTitleProps } from './types';

export function CardTitle({
  as: Component = 'h3',
  className,
  ...restProps
}: CardTitleProps) {
  const { size } = useCard();

  return (
    <Component
      {...restProps}
      data-slot='card-title'
      className={cn(cardTitleStyles({ size }), className)}
    />
  );
}
