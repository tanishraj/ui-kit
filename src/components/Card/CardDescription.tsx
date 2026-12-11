import { cn } from '@/utils/classNames';

import { cardDescriptionStyles } from './Card.styles';
import { useCard } from './context';
import type { CardDescriptionProps } from './types';

export function CardDescription({
  className,
  ...restProps
}: CardDescriptionProps) {
  const { size } = useCard();

  return (
    <p
      {...restProps}
      data-slot='card-description'
      className={cn(cardDescriptionStyles({ size }), className)}
    />
  );
}
