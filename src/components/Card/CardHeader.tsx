import { cn } from '@/utils/classNames';

import {
  cardHeaderActionStyles,
  cardHeaderContentStyles,
  cardHeaderStyles,
} from './Card.styles';
import { useCard } from './context';
import type { CardHeaderProps } from './types';

export function CardHeader({
  action,
  children,
  className,
  ...restProps
}: CardHeaderProps) {
  const { size } = useCard();

  return (
    <div
      {...restProps}
      data-slot='card-header'
      className={cn(cardHeaderStyles({ size }), className)}
    >
      <div className={cardHeaderContentStyles({ size })}>{children}</div>
      {action ? (
        <div
          data-slot='card-header-action'
          className={cardHeaderActionStyles()}
        >
          {action}
        </div>
      ) : null}
    </div>
  );
}
