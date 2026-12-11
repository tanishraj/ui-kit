import { cn } from '@/utils/classNames';

import { cardBodyStyles } from './Card.styles';
import { useCard } from './context';
import type { CardBodyProps } from './types';

export function CardBody({ className, ...restProps }: CardBodyProps) {
  const { size } = useCard();

  return (
    <div
      {...restProps}
      data-slot='card-body'
      className={cn(cardBodyStyles({ size }), className)}
    />
  );
}
