import { cva } from 'class-variance-authority';

// State styles read the hidden input through `group-has-[:checked]`, so they
// follow both controlled and uncontrolled switches without extra state.

export const switchRootStyles = cva('group inline-flex gap-3', {
  variants: {
    disabled: {
      true: 'cursor-not-allowed opacity-40',
      false: 'cursor-pointer',
    },
    loading: {
      true: 'cursor-progress',
      false: '',
    },
    hasHelperText: {
      true: 'items-start',
      false: 'items-center',
    },
    fullWidth: {
      true: 'flex w-full justify-between',
      false: 'w-fit',
    },
  },
  defaultVariants: {
    disabled: false,
    loading: false,
    hasHelperText: false,
    fullWidth: false,
  },
});

export const switchInputStyles = cva('absolute size-0 opacity-0 outline-none');

// The off track uses neutral-500: at least 3:1 against both the light and the
// dark page background (WCAG 1.4.11), which lighter neutrals don't reach.
export const switchTrackStyles = cva(
  'relative inline-flex shrink-0 items-center rounded-full bg-(--neutral-500) p-0.5 transition-colors motion-reduce:transition-none group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-primary group-has-[:focus-visible]:ring-offset-2 group-has-[:focus-visible]:ring-offset-base',
  {
    variants: {
      size: {
        sm: 'h-4 w-7',
        md: 'h-5 w-9',
        lg: 'h-6 w-11',
      },
      variant: {
        primary: 'group-has-[:checked]:bg-primary',
        info: 'group-has-[:checked]:bg-info',
        success: 'group-has-[:checked]:bg-success',
        warning: 'group-has-[:checked]:bg-warning',
        danger: 'group-has-[:checked]:bg-danger',
      },
      invalid: {
        true: 'outline-2 outline-offset-2 outline-danger',
        false: '',
      },
      hasHelperText: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { hasHelperText: true, size: 'sm', className: 'mt-0.5' },
      { hasHelperText: true, size: 'md', className: 'mt-0.5' },
      { hasHelperText: true, size: 'lg', className: 'mt-0.5' },
    ],
    defaultVariants: {
      size: 'md',
      variant: 'primary',
      invalid: false,
      hasHelperText: false,
    },
  },
);

export const switchThumbStyles = cva(
  'pointer-events-none inline-flex items-center justify-center rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none',
  {
    variants: {
      size: {
        sm: 'size-3 group-has-[:checked]:translate-x-3 rtl:group-has-[:checked]:-translate-x-3',
        md: 'size-4 group-has-[:checked]:translate-x-4 rtl:group-has-[:checked]:-translate-x-4',
        lg: 'size-5 group-has-[:checked]:translate-x-5 rtl:group-has-[:checked]:-translate-x-5',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const switchIconStyles = cva('shrink-0', {
  variants: {
    size: {
      sm: 'size-2',
      md: 'size-2.5',
      lg: 'size-3',
    },
    state: {
      on: 'hidden group-has-[:checked]:block',
      off: 'block text-(--neutral-500) group-has-[:checked]:hidden',
      loading: 'animate-spin text-(--neutral-500) motion-reduce:animate-none',
    },
    variant: {
      primary: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
  },
  compoundVariants: [
    { state: 'on', variant: 'primary', className: 'text-primary' },
    { state: 'on', variant: 'info', className: 'text-info' },
    { state: 'on', variant: 'success', className: 'text-success' },
    { state: 'on', variant: 'warning', className: 'text-warning' },
    { state: 'on', variant: 'danger', className: 'text-danger' },
    {
      state: 'loading',
      variant: 'primary',
      className: 'group-has-[:checked]:text-primary',
    },
    {
      state: 'loading',
      variant: 'info',
      className: 'group-has-[:checked]:text-info',
    },
    {
      state: 'loading',
      variant: 'success',
      className: 'group-has-[:checked]:text-success',
    },
    {
      state: 'loading',
      variant: 'warning',
      className: 'group-has-[:checked]:text-warning',
    },
    {
      state: 'loading',
      variant: 'danger',
      className: 'group-has-[:checked]:text-danger',
    },
  ],
  defaultVariants: {
    size: 'md',
    state: 'on',
    variant: 'primary',
  },
});

export const switchContentStyles = cva('flex min-w-0 flex-col gap-1');

export const switchLabelStyles = cva('font-medium text-default', {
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

export const switchRequiredStyles = cva('ml-0.5 text-danger');

export const switchDescriptionStyles = cva('text-caption', {
  variants: {
    size: {
      sm: 'text-xs',
      md: 'text-xs',
      lg: 'text-sm',
    },
    invalid: {
      true: 'text-danger',
      false: '',
    },
  },
  defaultVariants: {
    size: 'md',
    invalid: false,
  },
});
