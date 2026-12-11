import type { ComponentPropsWithRef } from 'react';

import type { ButtonProps } from '../Button';

export type ToggleGroupOrientation = 'horizontal' | 'vertical';

interface ToggleGroupBaseProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'defaultValue' | 'onChange' | 'dir'
> {
  size?: ButtonProps['size'];
  /** Colour of pressed items. */
  variant?: ButtonProps['variant'];
  /** Look of unpressed items. Defaults to `ghost`. */
  appearance?: ButtonProps['appearance'];
  shape?: ButtonProps['shape'];
  orientation?: ToggleGroupOrientation;
  /** Joins the items into one bordered control. Set `false` for spaced buttons. */
  attached?: boolean;
  /** Stretches the group to its container, sharing the width between items. */
  fullWidth?: boolean;
  /** Disables every item. */
  disabled?: boolean;
  /** Arrow keys wrap from the last item to the first. */
  loop?: boolean;
}

export interface ToggleGroupSingleProps extends ToggleGroupBaseProps {
  /** One item pressed at a time, like radio buttons. */
  type?: 'single';
  /** Pressed item, or `null` for none. Pair with `onValueChange` to control it. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** Lets clicking the pressed item unpress it, leaving none pressed. */
  allowDeselect?: boolean;
}

export interface ToggleGroupMultipleProps extends ToggleGroupBaseProps {
  /** Any number of items pressed, like a toolbar of toggles. */
  type: 'multiple';
  /** Pressed items. Pair with `onValueChange` to control them. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  allowDeselect?: never;
}

export type ToggleGroupProps =
  | ToggleGroupSingleProps
  | ToggleGroupMultipleProps;

export interface ToggleGroupItemProps extends Omit<
  ButtonProps,
  | 'value'
  | 'size'
  | 'variant'
  | 'appearance'
  | 'shape'
  | 'loading'
  | 'fullWidth'
  | 'tabIndex'
> {
  /** Identifies the item in the group's value. */
  value: string;
}

export interface ToggleGroupContextValue {
  type: 'single' | 'multiple';
  size: ButtonProps['size'];
  variant: NonNullable<ButtonProps['variant']>;
  appearance: NonNullable<ButtonProps['appearance']>;
  shape: ButtonProps['shape'];
  orientation: ToggleGroupOrientation;
  attached: boolean;
  fullWidth: boolean;
  disabled: boolean;
  isPressed: (value: string) => boolean;
  toggle: (value: string) => void;
  onItemFocus: (value: string) => void;
}
