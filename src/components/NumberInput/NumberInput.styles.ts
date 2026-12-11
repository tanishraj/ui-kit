import { cva } from 'class-variance-authority';

export {
  inputCaptionStyles as numberInputCaptionStyles,
  inputElementStyles as numberInputElementBaseStyles,
  inputFieldStyles as numberInputFieldBaseStyles,
  inputIconStyles as numberInputIconStyles,
  inputLabelStyles as numberInputLabelStyles,
  inputRequiredStyles as numberInputRequiredStyles,
  inputRootStyles as numberInputRootStyles,
} from '../Input/Input.styles';

/** Narrower default width than Input: numbers rarely need 16rem. */
export const numberInputFieldStyles = cva('min-w-0', {
  variants: {
    size: {
      sm: 'w-32',
      md: 'w-40',
      lg: 'w-48',
    },
    fullWidth: {
      true: 'w-full',
      false: '',
    },
  },
  defaultVariants: {
    size: 'md',
    fullWidth: false,
  },
});

export const numberInputElementStyles = cva('tabular-nums', {
  variants: {
    controls: {
      stacked: '',
      split: 'text-center',
      none: '',
    },
  },
  defaultVariants: {
    controls: 'stacked',
  },
});

/** Column of chevron buttons, flush against the field's right edge. */
export const numberInputStackStyles = cva(
  'flex shrink-0 flex-col self-stretch border-l border-inherit',
  {
    variants: {
      size: {
        sm: '-mr-2 w-5',
        md: '-mr-2.5 w-6',
        lg: '-mr-3 w-7',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const numberInputStepperStyles = cva(
  'inline-flex shrink-0 cursor-pointer items-center justify-center border-inherit text-caption outline-none transition-colors hover:bg-default-hovered hover:text-default disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-caption',
  {
    variants: {
      size: {
        sm: '',
        md: '',
        lg: '',
      },
      position: {
        stackTop: 'flex-1',
        stackBottom: 'flex-1 border-t',
        start: 'self-stretch border-r',
        end: 'self-stretch border-l',
      },
    },
    compoundVariants: [
      { position: 'start', size: 'sm', className: '-ml-2 w-7' },
      { position: 'start', size: 'md', className: '-ml-2.5 w-8' },
      { position: 'start', size: 'lg', className: '-ml-3 w-10' },
      { position: 'end', size: 'sm', className: '-mr-2 w-7' },
      { position: 'end', size: 'md', className: '-mr-2.5 w-8' },
      { position: 'end', size: 'lg', className: '-mr-3 w-10' },
    ],
    defaultVariants: {
      size: 'md',
      position: 'end',
    },
  },
);

export const numberInputStepperIconStyles = cva('shrink-0', {
  variants: {
    size: {
      sm: 'size-3',
      md: 'size-3.5',
      lg: 'size-4',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
