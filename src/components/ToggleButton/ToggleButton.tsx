import { type MouseEvent, useCallback, useState } from 'react';

import { cn } from '@/utils/classNames';

import { Button } from '../Button';
import { togglePressedStyles } from './ToggleButton.styles';
import type { ToggleButtonProps } from './types';

/**
 * A button that stays pressed, e.g. Bold or Mute. Exposes `aria-pressed`;
 * keep its label the same in both states so the state is announced.
 */
export function ToggleButton({
  pressed: pressedProp,
  defaultPressed = false,
  onPressedChange,
  onClick,
  variant = 'default',
  appearance = 'ghost',
  className,
  ...restProps
}: ToggleButtonProps) {
  const [uncontrolledPressed, setUncontrolledPressed] =
    useState(defaultPressed);
  const isControlled = pressedProp !== undefined;
  const pressed = isControlled ? pressedProp : uncontrolledPressed;

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);

      if (event.defaultPrevented) {
        return;
      }

      if (!isControlled) {
        setUncontrolledPressed(!pressed);
      }

      onPressedChange?.(!pressed);
    },
    [isControlled, onClick, onPressedChange, pressed],
  );

  return (
    <Button
      {...restProps}
      appearance={appearance}
      aria-pressed={pressed}
      className={cn(togglePressedStyles({ variant, pressed }), className)}
      data-state={pressed ? 'on' : 'off'}
      onClick={handleClick}
      // Unpressed toggles stay neutral; `variant` colours the pressed state.
      variant='default'
    />
  );
}
