import { cva } from 'class-variance-authority';

/**
 * Pressed look, layered over the Button styles (later classes win through
 * tailwind-merge). Shared by ToggleButton and ToggleGroupItem.
 */
export const togglePressedStyles = cva('', {
  variants: {
    variant: {
      default: '',
      primary: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
    pressed: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      pressed: true,
      variant: 'default',
      className:
        'bg-default-pressed text-default hover:bg-default-pressed active:bg-default-pressed',
    },
    {
      pressed: true,
      variant: 'primary',
      className:
        'bg-primary-inverted text-primary hover:bg-primary-hovered-inverted active:bg-primary-pressed-inverted',
    },
    {
      pressed: true,
      variant: 'info',
      className:
        'bg-info-inverted text-info hover:bg-info-hovered-inverted active:bg-info-pressed-inverted',
    },
    {
      pressed: true,
      variant: 'success',
      className:
        'bg-success-inverted text-success hover:bg-success-hovered-inverted active:bg-success-pressed-inverted',
    },
    {
      pressed: true,
      variant: 'warning',
      className:
        'bg-warning-inverted text-warning hover:bg-warning-hovered-inverted active:bg-warning-pressed-inverted',
    },
    {
      pressed: true,
      variant: 'danger',
      className:
        'bg-danger-inverted text-danger hover:bg-danger-hovered-inverted active:bg-danger-pressed-inverted',
    },
  ],
  defaultVariants: {
    variant: 'default',
    pressed: false,
  },
});
