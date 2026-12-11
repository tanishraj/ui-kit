import { cn } from '@/utils/classNames';

import { fieldTextStyles } from './FormField.styles';
import type { FieldErrorProps } from './types';

export function FieldError({
  size = 'md',
  className,
  ...restProps
}: FieldErrorProps) {
  return (
    <p
      {...restProps}
      data-slot='field-error'
      className={cn(
        'm-0',
        fieldTextStyles({ size, invalid: true, disabled: false }),
        className,
      )}
    />
  );
}
