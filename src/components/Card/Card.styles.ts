import { cva } from 'class-variance-authority';

export const cardStyles = cva(
  'flex min-w-0 flex-col rounded-lg border text-default',
  {
    variants: {
      appearance: {
        outline: 'bg-base',
        filled: 'border-transparent',
        elevated: 'bg-base shadow-md',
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
        sm: 'gap-3 py-3',
        md: 'gap-4 py-4',
        lg: 'gap-6 py-6',
      },
      interactive: {
        true: 'cursor-pointer outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base',
        false: '',
      },
    },
    compoundVariants: [
      {
        appearance: 'outline',
        variant: 'default',
        className: 'border-default',
      },
      {
        appearance: 'outline',
        variant: 'primary',
        className: 'border-primary',
      },
      { appearance: 'outline', variant: 'info', className: 'border-info' },
      {
        appearance: 'outline',
        variant: 'success',
        className: 'border-success',
      },
      {
        appearance: 'outline',
        variant: 'warning',
        className: 'border-warning',
      },
      { appearance: 'outline', variant: 'danger', className: 'border-danger' },

      {
        appearance: 'filled',
        variant: 'default',
        className: 'bg-default-hovered',
      },
      { appearance: 'filled', variant: 'primary', className: 'bg-primary/10' },
      { appearance: 'filled', variant: 'info', className: 'bg-info/10' },
      { appearance: 'filled', variant: 'success', className: 'bg-success/10' },
      { appearance: 'filled', variant: 'warning', className: 'bg-warning/10' },
      { appearance: 'filled', variant: 'danger', className: 'bg-danger/10' },

      {
        appearance: 'elevated',
        variant: 'default',
        className: 'border-transparent',
      },
      {
        appearance: 'elevated',
        variant: 'primary',
        className: 'border-primary',
      },
      { appearance: 'elevated', variant: 'info', className: 'border-info' },
      {
        appearance: 'elevated',
        variant: 'success',
        className: 'border-success',
      },
      {
        appearance: 'elevated',
        variant: 'warning',
        className: 'border-warning',
      },
      { appearance: 'elevated', variant: 'danger', className: 'border-danger' },

      {
        appearance: 'outline',
        interactive: true,
        className: 'hover:shadow-md',
      },
      { appearance: 'filled', interactive: true, className: 'hover:shadow-md' },
      {
        appearance: 'elevated',
        interactive: true,
        className: 'hover:shadow-lg',
      },
    ],
    defaultVariants: {
      appearance: 'outline',
      variant: 'default',
      size: 'md',
      interactive: false,
    },
  },
);

const cardSectionPadding = {
  sm: 'px-3',
  md: 'px-4',
  lg: 'px-6',
} as const;

export const cardHeaderStyles = cva('flex items-start gap-3', {
  variants: {
    size: cardSectionPadding,
  },
  defaultVariants: {
    size: 'md',
  },
});

export const cardHeaderContentStyles = cva('flex min-w-0 flex-1 flex-col', {
  variants: {
    size: {
      sm: 'gap-0.5',
      md: 'gap-1',
      lg: 'gap-1.5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const cardHeaderActionStyles = cva('flex shrink-0 items-center gap-2');

export const cardTitleStyles = cva('m-0 font-semibold text-default', {
  variants: {
    size: {
      sm: 'text-sm leading-5',
      md: 'text-base leading-6',
      lg: 'text-lg leading-7',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const cardDescriptionStyles = cva('m-0 text-caption', {
  variants: {
    size: {
      sm: 'text-xs leading-4',
      md: 'text-sm leading-5',
      lg: 'text-sm leading-5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const cardBodyStyles = cva('min-w-0 text-default', {
  variants: {
    size: {
      sm: 'px-3 text-xs leading-4',
      md: 'px-4 text-sm leading-5',
      lg: 'px-6 text-sm leading-5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const cardFooterStyles = cva('flex flex-wrap items-center gap-3', {
  variants: {
    size: cardSectionPadding,
    justify: {
      start: 'justify-start',
      end: 'justify-end',
      between: 'justify-between',
    },
  },
  defaultVariants: {
    size: 'md',
    justify: 'end',
  },
});

// Media bleeds to the card edges: it cancels the card's vertical padding when it
// is the first or last section, and inherits the card's corner radius there.
export const cardMediaStyles = cva(
  'relative overflow-hidden first:rounded-t-[inherit] last:rounded-b-[inherit] [&>img]:block [&>img]:w-full [&>img]:object-cover [&>video]:block [&>video]:w-full',
  {
    variants: {
      size: {
        sm: 'first:-mt-3 last:-mb-3',
        md: 'first:-mt-4 last:-mb-4',
        lg: 'first:-mt-6 last:-mb-6',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);
