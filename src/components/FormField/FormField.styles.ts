import { cva } from 'class-variance-authority';

// Label, required marker and caption styles are shared with Input so a
// FormField looks identical to the built-in field components.
export {
  inputCaptionStyles as fieldTextStyles,
  inputLabelStyles as fieldLabelStyles,
  inputRequiredStyles as fieldRequiredStyles,
} from '../Input/Input.styles';

export const formFieldStyles = cva('flex min-w-0 flex-col gap-1');
