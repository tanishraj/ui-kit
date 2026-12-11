import type {
  ComponentPropsWithRef,
  ComponentType,
  MouseEventHandler,
  Ref,
  ReactNode,
  SVGProps,
} from 'react';

import type { ButtonSizes, ButtonVariants } from '../Button';

export type InputVariants = ButtonVariants;

export type InputSizes = ButtonSizes;

export type InputIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface InputProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'children' | 'prefix' | 'size'
> {
  caption?: ReactNode;
  clearLabel?: string;
  clearable?: boolean;
  containerClassName?: string;
  error?: ReactNode;
  fieldRef?: Ref<HTMLDivElement>;
  fullWidth?: boolean;
  inputClassName?: string;
  label?: ReactNode;
  labelClassName?: string;
  leadingIcon?: InputIcon;
  onClear?: () => void;
  onTrailingIconClick?: MouseEventHandler<HTMLButtonElement>;
  size?: InputSizes;
  trailingIcon?: InputIcon;
  trailingIconLabel?: string;
  variant?: InputVariants;
}

export interface PasswordInputProps extends Omit<
  InputProps,
  | 'type'
  | 'trailingIcon'
  | 'onTrailingIconClick'
  | 'trailingIconLabel'
  | 'clearable'
  | 'clearLabel'
  | 'onClear'
> {
  /** Shows the password as plain text. Pair with `onVisibleChange` to control it. */
  visible?: boolean;
  /** Initial visibility when uncontrolled. */
  defaultVisible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
  /** Accessible label of the toggle while the password is hidden. */
  showPasswordLabel?: string;
  /** Accessible label of the toggle while the password is shown. */
  hidePasswordLabel?: string;
  /** Announced to screen readers when the password is revealed. */
  shownMessage?: string;
  /** Announced to screen readers when the password is hidden again. */
  hiddenMessage?: string;
}
