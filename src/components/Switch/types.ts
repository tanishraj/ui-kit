import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { RemoveNull } from '@/utils/types';

import type { switchTrackStyles } from './Switch.styles';

type SwitchTrackStyleProps = RemoveNull<VariantProps<typeof switchTrackStyles>>;

export type SwitchSizes = NonNullable<SwitchTrackStyleProps['size']>;
export type SwitchVariants = NonNullable<SwitchTrackStyleProps['variant']>;
export type SwitchLabelPositions = 'start' | 'end';

export interface SwitchProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'children' | 'size' | 'type' | 'role'
> {
  label?: ReactNode;
  description?: ReactNode;
  /** Error message. Replaces the description and marks the switch invalid. */
  error?: ReactNode;
  size?: SwitchSizes;
  /** Track colour when on. */
  variant?: SwitchVariants;
  /** Puts the label before the switch, as in settings lists. */
  labelPosition?: SwitchLabelPositions;
  /** Spreads the label and switch to opposite edges of the container. */
  fullWidth?: boolean;
  /** Shows a check or cross in the thumb, so the state isn't conveyed by colour and position alone. */
  showIcons?: boolean;
  /**
   * Shows a spinner in the thumb and ignores toggles, e.g. while saving.
   * The switch stays focusable and is announced as busy.
   */
  loading?: boolean;
  /** Called with the new state after a toggle. `onChange` still receives the event. */
  onCheckedChange?: (checked: boolean) => void;
}
