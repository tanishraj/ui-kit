import { cva } from 'class-variance-authority';

export const toggleGroupStyles = cva('', {
  variants: {
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col',
    },
    attached: {
      true: 'isolate overflow-hidden border border-default bg-base',
      false: 'gap-1',
    },
    shape: {
      rounded: '',
      squared: '',
    },
    fullWidth: {
      true: 'flex w-full',
      false: 'inline-flex w-fit',
    },
  },
  compoundVariants: [
    { attached: true, shape: 'rounded', className: 'rounded-full' },
    { attached: true, shape: 'squared', className: 'rounded' },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    attached: true,
    shape: 'squared',
    fullWidth: false,
  },
});

export const toggleGroupItemStyles = cva('', {
  variants: {
    attached: {
      // The container clips its corners, which would also clip an outer
      // focus ring, so attached items draw the ring inside.
      true: 'rounded-none border-0 border-default focus-visible:ring-inset focus-visible:ring-offset-0',
      false: '',
    },
    orientation: {
      horizontal: '',
      // Items share the widest item's width, so pressed backgrounds and
      // dividers span the whole group.
      vertical: 'w-full justify-start',
    },
    fullWidth: {
      true: 'flex-1',
      false: '',
    },
  },
  compoundVariants: [
    // Dividers live on the items: a container `divide-*` loses to the
    // items' own `border-0`.
    {
      attached: true,
      orientation: 'horizontal',
      className: 'not-last:border-e',
    },
    {
      attached: true,
      orientation: 'vertical',
      className: 'not-last:border-b',
    },
  ],
  defaultVariants: {
    attached: true,
    orientation: 'horizontal',
    fullWidth: false,
  },
});
