import { cva } from 'class-variance-authority';

export const spinnerStyles = cva('inline-flex shrink-0 items-center', {
  variants: {
    variant: {
      default: '',
      primary: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
    size: {
      sm: 'gap-1.5',
      md: 'gap-2',
      lg: 'gap-3',
    },
    labelPosition: {
      end: 'flex-row',
      bottom: 'flex-col',
    },
    inverted: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    { variant: 'default', inverted: false, className: 'text-default' },
    { variant: 'primary', inverted: false, className: 'text-primary' },
    { variant: 'info', inverted: false, className: 'text-info' },
    { variant: 'success', inverted: false, className: 'text-success' },
    { variant: 'warning', inverted: false, className: 'text-warning' },
    { variant: 'danger', inverted: false, className: 'text-danger' },
    { variant: 'default', inverted: true, className: 'text-default-inverted' },
    { variant: 'primary', inverted: true, className: 'text-primary-inverted' },
    { variant: 'info', inverted: true, className: 'text-info-inverted' },
    { variant: 'success', inverted: true, className: 'text-success-inverted' },
    { variant: 'warning', inverted: true, className: 'text-warning-inverted' },
    { variant: 'danger', inverted: true, className: 'text-danger-inverted' },
  ],
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    labelPosition: 'end',
    inverted: false,
  },
});

export const spinnerIndicatorStyles = cva(
  'relative inline-flex shrink-0 items-center justify-center',
  {
    variants: {
      appearance: {
        ring: 'animate-spin rounded-full border-solid border-current/25 border-t-current motion-reduce:[animation-duration:1.5s]',
        dots: '',
        pulse: '',
      },
      size: {
        sm: 'size-4',
        md: 'size-6',
        lg: 'size-8',
      },
    },
    compoundVariants: [
      { appearance: 'ring', size: 'sm', className: 'border-2' },
      { appearance: 'ring', size: 'md', className: 'border-2' },
      { appearance: 'ring', size: 'lg', className: 'border-3' },
      { appearance: 'dots', size: 'sm', className: 'w-auto gap-0.5' },
      { appearance: 'dots', size: 'md', className: 'w-auto gap-1' },
      { appearance: 'dots', size: 'lg', className: 'w-auto gap-1.5' },
    ],
    defaultVariants: {
      appearance: 'ring',
      size: 'md',
    },
  },
);

export const spinnerDotStyles = cva(
  'inline-block rounded-full bg-current animate-spinner-dot motion-reduce:animate-none',
  {
    variants: {
      size: {
        sm: 'size-1',
        md: 'size-1.5',
        lg: 'size-2',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

// Staggered delays give the dots a left-to-right wave.
export const spinnerDotDelays = [
  '[animation-delay:-0.32s]',
  '[animation-delay:-0.16s]',
  '[animation-delay:0s]',
] as const;

export const spinnerPulseRingStyles = cva(
  'absolute inline-flex size-full rounded-full bg-current opacity-60 animate-ping motion-reduce:animate-none',
);

export const spinnerPulseCoreStyles = cva(
  'relative inline-flex size-1/2 rounded-full bg-current',
);

export const spinnerLabelStyles = cva('font-medium leading-none', {
  variants: {
    size: {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
