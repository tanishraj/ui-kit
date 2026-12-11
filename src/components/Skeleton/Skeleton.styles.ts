import { cva } from 'class-variance-authority';

export const skeletonStyles = cva('block shrink-0', {
  variants: {
    appearance: {
      text: 'w-full rounded',
      circle: 'rounded-full',
      rect: 'w-full rounded-md',
    },
    variant: {
      default: '',
      primary: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
    size: {
      sm: '',
      md: '',
      lg: '',
    },
    animation: {
      pulse: 'animate-pulse motion-reduce:animate-none',
      wave: 'relative overflow-hidden before:absolute before:inset-0 before:bg-linear-to-r before:from-transparent before:via-white/40 before:to-transparent before:animate-skeleton-wave motion-reduce:before:hidden',
      none: '',
    },
    inverted: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    { appearance: 'text', size: 'sm', className: 'h-3' },
    { appearance: 'text', size: 'md', className: 'h-4' },
    { appearance: 'text', size: 'lg', className: 'h-5' },
    { appearance: 'circle', size: 'sm', className: 'size-8' },
    { appearance: 'circle', size: 'md', className: 'size-10' },
    { appearance: 'circle', size: 'lg', className: 'size-12' },
    { appearance: 'rect', size: 'sm', className: 'h-16' },
    { appearance: 'rect', size: 'md', className: 'h-24' },
    { appearance: 'rect', size: 'lg', className: 'h-32' },

    { variant: 'default', inverted: false, className: 'bg-default-pressed' },
    { variant: 'primary', inverted: false, className: 'bg-primary/15' },
    { variant: 'info', inverted: false, className: 'bg-info/15' },
    { variant: 'success', inverted: false, className: 'bg-success/15' },
    { variant: 'warning', inverted: false, className: 'bg-warning/15' },
    { variant: 'danger', inverted: false, className: 'bg-danger/15' },
    { variant: 'default', inverted: true, className: 'bg-default-inverted' },
    { variant: 'primary', inverted: true, className: 'bg-primary-inverted/25' },
    { variant: 'info', inverted: true, className: 'bg-info-inverted/25' },
    { variant: 'success', inverted: true, className: 'bg-success-inverted/25' },
    { variant: 'warning', inverted: true, className: 'bg-warning-inverted/25' },
    { variant: 'danger', inverted: true, className: 'bg-danger-inverted/25' },
    {
      animation: 'wave',
      inverted: true,
      className: 'before:via-white/15',
    },
  ],
  defaultVariants: {
    appearance: 'text',
    variant: 'default',
    size: 'md',
    animation: 'pulse',
    inverted: false,
  },
});

export const skeletonGroupStyles = cva('flex w-full flex-col', {
  variants: {
    size: {
      sm: 'gap-1.5',
      md: 'gap-2',
      lg: 'gap-2.5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

// The last line of a multi-line text skeleton is shorter, like a real paragraph.
export const skeletonLastLineStyles = 'w-3/5';

// Sized by the wrapped content instead of the size scale.
export const skeletonContentStyles = 'h-auto w-fit';
