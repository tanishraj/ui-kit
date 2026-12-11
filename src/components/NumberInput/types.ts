import type { InputProps } from '../Input';

/** Where the stepper buttons go: stacked chevrons on the right, minus/plus on either side, or none. */
export type NumberInputControls = 'stacked' | 'split' | 'none';

export interface NumberInputProps extends Omit<
  InputProps,
  | 'type'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'min'
  | 'max'
  | 'step'
  | 'inputMode'
  | 'trailingIcon'
  | 'onTrailingIconClick'
  | 'trailingIconLabel'
  | 'clearable'
  | 'clearLabel'
  | 'onClear'
> {
  /** The number, or `null` when empty. Pair with `onValueChange` to control it. */
  value?: number | null;
  /** Initial number when uncontrolled. */
  defaultValue?: number | null;
  /**
   * Called with the committed number: on blur, on Enter and on every step.
   * Typed text that isn't a number reverts to the last value.
   */
  onValueChange?: (value: number | null) => void;
  /** Lowest allowed value. Committed values are clamped to it. */
  min?: number;
  /** Highest allowed value. Committed values are clamped to it. */
  max?: number;
  /** Amount for the arrow keys and stepper buttons. Steps snap to multiples of it, counted from `min`. */
  step?: number;
  /** Amount for Page Up/Down and Shift+Arrow, rounded to the nearest `step`. Defaults to `step × 10`. */
  largeStep?: number;
  /** BCP 47 locale for formatting and parsing. Defaults to the browser locale. */
  locale?: string;
  /**
   * `Intl.NumberFormat` options, e.g. `{ style: 'currency', currency: 'EUR' }`
   * or `{ style: 'percent' }`. Also sets precision: committed values are
   * rounded to what the format displays.
   */
  formatOptions?: Intl.NumberFormatOptions;
  controls?: NumberInputControls;
  /** Accessible label of the increment button. */
  incrementLabel?: string;
  /** Accessible label of the decrement button. */
  decrementLabel?: string;
}
