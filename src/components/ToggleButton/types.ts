import type { ButtonProps } from '../Button';

export interface ToggleButtonProps extends Omit<ButtonProps, 'loading'> {
  /** Pressed state. Pair with `onPressedChange` to control it. */
  pressed?: boolean;
  /** Initial pressed state when uncontrolled. */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}
