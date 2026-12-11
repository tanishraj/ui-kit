import { cva } from 'class-variance-authority';

export const containerStyles = cva('mx-auto w-full', {
  variants: {
    size: {
      sm: 'max-w-(--breakpoint-sm)',
      md: 'max-w-(--breakpoint-md)',
      lg: 'max-w-(--breakpoint-lg)',
      xl: 'max-w-(--breakpoint-xl)',
      '2xl': 'max-w-(--breakpoint-2xl)',
      prose: 'max-w-prose',
      full: 'max-w-none',
    },
    gutter: {
      true: 'px-4 sm:px-6 lg:px-8',
      false: '',
    },
  },
  defaultVariants: {
    size: 'lg',
    gutter: true,
  },
});
