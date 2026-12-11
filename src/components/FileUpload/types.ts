import type {
  ComponentPropsWithoutRef,
  ComponentType,
  ReactNode,
  Ref,
  SVGProps,
} from 'react';

import type { InputSizes } from '../Input';

export type FileUploadSizes = InputSizes;

export type FileRejectionReason =
  | 'file-invalid-type'
  | 'file-too-large'
  | 'file-too-small'
  | 'too-many-files'
  | 'duplicate';

export interface FileRejection {
  file: File;
  /** Every rule the file broke, most important first. */
  reasons: FileRejectionReason[];
}

export interface FileValidationOptions {
  /** Same syntax as the native `accept` attribute: `image/*,.pdf,application/zip`. */
  accept?: string | undefined;
  /** Largest file size in bytes. */
  maxSize?: number | undefined;
  /** Smallest file size in bytes. */
  minSize?: number | undefined;
  /** Most files accepted from one selection or drop. */
  maxFiles?: number | undefined;
}

export interface DropzoneProps
  extends
    FileValidationOptions,
    Omit<ComponentPropsWithoutRef<'label'>, 'onDrop' | 'title' | 'children'> {
  /** Id of the file input inside the zone. */
  id?: string | undefined;
  /** Allows selecting and dropping several files. */
  multiple?: boolean | undefined;
  disabled?: boolean | undefined;
  /** Shows the error border. */
  invalid?: boolean | undefined;
  size?: FileUploadSizes | undefined;
  /** Called with the files that passed validation and the ones that didn't. */
  onDrop?: (accepted: File[], rejected: FileRejection[]) => void | undefined;
  /** Main line. Defaults to "Drag files here or browse". */
  title?: ReactNode | undefined;
  /** The highlighted word in the default title. */
  browseLabel?: ReactNode | undefined;
  /** Second line. Defaults to a summary of `accept`, `maxSize` and `maxFiles`. Pass `null` to hide it. */
  hint?: ReactNode | undefined;
  /** Shown while files are dragged over the zone. */
  dropLabel?: ReactNode | undefined;
  /** Shown while dragging files the zone won't accept. */
  rejectLabel?: ReactNode | undefined;
  icon?: ComponentType<SVGProps<SVGSVGElement>> | undefined;
  /** Replaces the default icon, title and hint. Not interactive: the whole zone opens the file picker. */
  children?: ReactNode | undefined;
  inputRef?: Ref<HTMLInputElement> | undefined;
  'aria-describedby'?: string | undefined;
  'aria-invalid'?: boolean | undefined;
  'aria-labelledby'?: string | undefined;
  'aria-required'?: boolean | undefined;
}

export interface FileUploadFileState {
  /** Upload progress, 0–100. Shows a progress bar while set. */
  progress?: number;
  /** Shows the file in an error state with this message. */
  error?: ReactNode;
  /** Replaces the file size under the name, e.g. "Uploaded". */
  description?: ReactNode;
}

export interface FileUploadItemProps extends Omit<
  ComponentPropsWithoutRef<'li'>,
  'children'
> {
  file: File;
  state?: FileUploadFileState | undefined;
  onRemove?: (file: File) => void;
  /** Accessible label of the remove button. */
  removeLabel?: string;
  disabled?: boolean;
  size?: FileUploadSizes;
  /** Shows a thumbnail for image files. */
  showPreview?: boolean;
  /** Locale for the formatted file size. */
  locale?: string | undefined;
}

export interface FileUploadProps
  extends
    FileValidationOptions,
    Omit<
      ComponentPropsWithoutRef<'div'>,
      'onChange' | 'defaultValue' | 'title'
    > {
  id?: string;
  label?: ReactNode;
  caption?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  multiple?: boolean;
  size?: FileUploadSizes;
  /** Selected files. Pair with `onValueChange` to control them. */
  value?: File[];
  /** Initial files when uncontrolled. */
  defaultValue?: File[];
  onValueChange?: (files: File[]) => void;
  /** Called with files that were not added and why. */
  onReject?: (rejections: FileRejection[]) => void;
  /** Upload state per file: progress, error or a description. */
  getFileState?: (file: File) => FileUploadFileState | undefined;
  /** Message shown and announced for a rejected file. */
  getRejectionMessage?: (rejection: FileRejection) => string;
  /** Accessible label of each file's remove button. */
  getRemoveLabel?: (file: File) => string;
  /** Submits the files with a form under this name. */
  name?: string;
  /** Shows thumbnails for image files. */
  showPreviews?: boolean;
  /** Locale for formatted file sizes. */
  locale?: string;
  /** Accessible name of the file list. */
  listLabel?: string;
  title?: DropzoneProps['title'];
  browseLabel?: DropzoneProps['browseLabel'];
  hint?: DropzoneProps['hint'];
  dropLabel?: DropzoneProps['dropLabel'];
  rejectLabel?: DropzoneProps['rejectLabel'];
  /** Title shown once `maxFiles` files are added. Defaults to "You've added the maximum of N files". */
  limitLabel?: ReactNode;
  icon?: DropzoneProps['icon'];
  inputRef?: Ref<HTMLInputElement>;
  dropzoneClassName?: string;
}
