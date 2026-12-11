import { type FocusEvent, type MouseEvent, useCallback } from 'react';

import { cn } from '@/utils/classNames';

import { Button } from '../Button';
import { togglePressedStyles } from '../ToggleButton/ToggleButton.styles';
import { useToggleGroupContext } from './context';
import { toggleGroupItemStyles } from './ToggleGroup.styles';
import type { ToggleGroupItemProps } from './types';

export function ToggleGroupItem({
  value,
  disabled,
  className,
  onClick,
  onFocus,
  ...restProps
}: ToggleGroupItemProps) {
  const context = useToggleGroupContext();
  const { toggle, onItemFocus } = context;
  const pressed = context.isPressed(value);
  const isDisabled = context.disabled || disabled === true;

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);

      if (!event.defaultPrevented) {
        toggle(value);
      }
    },
    [onClick, toggle, value],
  );

  const handleFocus = useCallback(
    (event: FocusEvent<HTMLButtonElement>) => {
      onFocus?.(event);
      onItemFocus(value);
    },
    [onFocus, onItemFocus, value],
  );

  const stateProps =
    context.type === 'single'
      ? { role: 'radio', 'aria-checked': pressed }
      : { 'aria-pressed': pressed };

  return (
    <Button
      {...restProps}
      {...stateProps}
      appearance={context.appearance}
      className={cn(
        togglePressedStyles({ variant: context.variant, pressed }),
        toggleGroupItemStyles({
          attached: context.attached,
          orientation: context.orientation,
          fullWidth: context.fullWidth,
        }),
        className,
      )}
      data-state={pressed ? 'on' : 'off'}
      data-toggle-group-item=''
      data-value={value}
      disabled={isDisabled}
      onClick={handleClick}
      onFocus={handleFocus}
      shape={context.shape}
      size={context.size}
      variant='default'
    />
  );
}
