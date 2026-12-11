import { cn } from '@/utils/classNames';

import { fieldTextStyles } from './FormField.styles';
import type { FieldHintProps } from './types';

export function FieldHint({
  size = 'md',
  disabled = false,
  className,
  ...restProps
}: FieldHintProps) {
  return (
    <p
      {...restProps}
      data-slot='field-hint'
      className={cn(
        'm-0',
        fieldTextStyles({ size, disabled, invalid: false }),
        className,
      )}
    />
  );
}
