import { cva } from 'class-variance-authority';

export {
  inputCaptionStyles as fileUploadCaptionStyles,
  inputLabelStyles as fileUploadLabelStyles,
  inputRequiredStyles as fileUploadRequiredStyles,
} from '../Input/Input.styles';

export const fileUploadRootStyles = cva('flex w-full flex-col gap-1');

export const dropzoneStyles = cva(
  'group relative flex w-full cursor-pointer flex-col *:pointer-events-none items-center justify-center rounded-lg border-2 border-dashed text-center text-default transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--border-color-ring)]',
  {
    variants: {
      size: {
        sm: 'gap-1 px-4 py-4 text-sm',
        md: 'gap-2 px-6 py-8 text-sm',
        lg: 'gap-3 px-8 py-12 text-base',
      },
      dragState: {
        idle: 'border-default bg-base hover:border-primary hover:bg-default-hovered',
        accept: 'border-primary bg-primary-inverted',
        reject: 'border-danger bg-danger-inverted',
      },
      invalid: {
        true: 'border-danger hover:border-danger',
        false: '',
      },
      disabled: {
        true: 'cursor-not-allowed border-disabled bg-disabled text-disabled opacity-70 hover:border-disabled hover:bg-disabled',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      dragState: 'idle',
      invalid: false,
      disabled: false,
    },
  },
);

export const dropzoneIconStyles = cva('shrink-0 text-caption', {
  variants: {
    size: {
      sm: 'size-5',
      md: 'size-8',
      lg: 'size-10',
    },
    dragState: {
      idle: '',
      accept: 'text-primary',
      reject: 'text-danger',
    },
  },
  defaultVariants: {
    size: 'md',
    dragState: 'idle',
  },
});

export const dropzoneBrowseStyles = cva(
  'font-semibold text-primary underline-offset-2 group-hover:underline',
);

export const dropzoneHintStyles = cva('text-caption', {
  variants: {
    size: {
      sm: 'text-xs',
      md: 'text-xs',
      lg: 'text-sm',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const fileListStyles = cva('flex flex-col gap-2');

export const fileItemStyles = cva(
  'flex items-center gap-3 rounded-md border bg-base',
  {
    variants: {
      size: {
        sm: 'p-2 text-xs',
        md: 'p-2.5 text-sm',
        lg: 'p-3 text-sm',
      },
      invalid: {
        true: 'border-danger',
        false: 'border-default',
      },
    },
    defaultVariants: {
      size: 'md',
      invalid: false,
    },
  },
);

export const fileItemThumbnailStyles = cva(
  'flex shrink-0 items-center justify-center overflow-hidden rounded bg-default-hovered text-caption',
  {
    variants: {
      size: {
        sm: 'size-8',
        md: 'size-10',
        lg: 'size-12',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const fileItemRemoveStyles = cva(
  'inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded text-caption outline-none transition-colors hover:bg-default-hovered hover:text-default focus-visible:ring-2 focus-visible:ring-[var(--border-color-ring)] disabled:cursor-not-allowed disabled:opacity-50',
);

export const fileRejectionListStyles = cva(
  'flex flex-col gap-0.5 text-danger',
  {
    variants: {
      size: {
        sm: 'text-xs',
        md: 'text-xs',
        lg: 'text-sm',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);
