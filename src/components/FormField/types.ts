import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { InputSizes } from '../Input/types';

export type FormFieldSizes = NonNullable<InputSizes>;

/** ARIA and id props a control needs to be wired to its field. */
export interface FormFieldControlProps {
  id: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
  'aria-required'?: true;
  disabled?: true;
}

export interface FormFieldContextValue {
  /** Id applied to the control; the label's `htmlFor` points at it. */
  id: string;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
  size: FormFieldSizes;
  /** Spread onto a custom control to connect it to the label, hint and error. */
  controlProps: FormFieldControlProps;
}

export interface FormFieldProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'id' | 'children'
> {
  /** The control. A single element receives id and ARIA props automatically. */
  children: ReactNode;
  label?: ReactNode;
  /** Helper text shown below the control. Replaced by `error` when present. */
  hint?: ReactNode;
  /** Error message. Marks the control invalid and replaces `hint`. */
  error?: ReactNode;
  /** Marks the control invalid without showing a message. */
  invalid?: boolean;
  /** Shows a required marker and sets `aria-required` on the control. */
  required?: boolean;
  /** Dims the label and text, and passes `disabled` to the control. */
  disabled?: boolean;
  size?: FormFieldSizes;
  /** Id for the control. Defaults to the child's own `id`, then a generated one. */
  id?: string;
  labelClassName?: string;
  textClassName?: string;
}

export interface FieldHintProps extends ComponentPropsWithRef<'p'> {
  size?: FormFieldSizes;
  disabled?: boolean;
}

export interface FieldErrorProps extends ComponentPropsWithRef<'p'> {
  size?: FormFieldSizes;
}
