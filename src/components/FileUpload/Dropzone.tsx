import {
  type ChangeEvent,
  type DragEvent,
  type ReactNode,
  useCallback,
  useId,
  useState,
} from 'react';
import { CloudUpload } from 'lucide-react';

import { cn } from '@/utils/classNames';
import { hasContent } from '@/utils/hasContent';

import {
  buildHint,
  isDragTypeRejected,
  validateFiles,
} from './FileUpload.helpers';
import {
  dropzoneBrowseStyles,
  dropzoneHintStyles,
  dropzoneIconStyles,
  dropzoneStyles,
} from './FileUpload.styles';
import type { DropzoneProps } from './types';

type DragState = 'idle' | 'accept' | 'reject';

const hasFiles = (event: DragEvent<HTMLElement>) =>
  Array.prototype.indexOf.call(event.dataTransfer.types, 'Files') !== -1;

/**
 * A drop area around a visually hidden file input. Clicking or pressing
 * Enter/Space opens the file picker; files can also be dragged in.
 */
export function Dropzone({
  id,
  accept,
  multiple = false,
  maxSize,
  minSize,
  maxFiles,
  disabled = false,
  invalid = false,
  size = 'md',
  onDrop,
  title,
  browseLabel = 'browse',
  hint,
  dropLabel = 'Drop to upload',
  rejectLabel = "Some of these files can't be added",
  icon: Icon = CloudUpload,
  children,
  inputRef,
  className,
  onDragEnter,
  onDragOver,
  onDragLeave,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  'aria-labelledby': ariaLabelledBy,
  'aria-required': ariaRequired,
  ...restProps
}: DropzoneProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  // The zone's children ignore pointer events (see dropzoneStyles), so drag
  // events always target the zone itself and dragleave means it was left.
  const [dragState, setDragState] = useState<DragState>('idle');
  const batchLimit = multiple ? maxFiles : 1;
  const resolvedHint =
    hint === undefined ? buildHint({ accept, maxSize, maxFiles }) : hint;
  // Custom children replace the hint, so only describe by it when it renders.
  const showHint = children === undefined && hasContent(resolvedHint);
  const describedBy =
    [showHint ? hintId : undefined, ariaDescribedBy]
      .filter(Boolean)
      .join(' ') || undefined;

  const handleFiles = useCallback(
    (files: File[]) => {
      if (disabled || files.length === 0) {
        return;
      }

      const { accepted, rejected } = validateFiles(files, {
        accept,
        maxSize,
        minSize,
        maxFiles: batchLimit,
      });

      onDrop?.(accepted, rejected);
    },
    [accept, batchLimit, disabled, maxSize, minSize, onDrop],
  );

  const getDragState = useCallback(
    (event: DragEvent<HTMLElement>): DragState => {
      const items = Array.prototype.filter.call(
        event.dataTransfer.items,
        (item: DataTransferItem) => item.kind === 'file',
      ) as DataTransferItem[];

      if (batchLimit !== undefined && items.length > batchLimit) {
        return 'reject';
      }

      return items.some(item => isDragTypeRejected(item.type, accept))
        ? 'reject'
        : 'accept';
    },
    [accept, batchLimit],
  );

  const handleDragEnter = useCallback(
    (event: DragEvent<HTMLLabelElement>) => {
      onDragEnter?.(event);

      if (!hasFiles(event)) {
        return;
      }

      event.preventDefault();

      if (!disabled) {
        setDragState(getDragState(event));
      }
    },
    [disabled, getDragState, onDragEnter],
  );

  const handleDragOver = useCallback(
    (event: DragEvent<HTMLLabelElement>) => {
      onDragOver?.(event);

      if (!hasFiles(event)) {
        return;
      }

      // Without this the browser opens the dropped file instead.
      event.preventDefault();
      event.dataTransfer.dropEffect = disabled ? 'none' : 'copy';
    },
    [disabled, onDragOver],
  );

  const handleDragLeave = useCallback(
    (event: DragEvent<HTMLLabelElement>) => {
      onDragLeave?.(event);

      if (!hasFiles(event)) {
        return;
      }

      setDragState('idle');
    },
    [onDragLeave],
  );

  const handleDrop = useCallback(
    (event: DragEvent<HTMLLabelElement>) => {
      if (!hasFiles(event)) {
        return;
      }

      event.preventDefault();
      setDragState('idle');
      handleFiles(Array.prototype.slice.call(event.dataTransfer.files));
    },
    [handleFiles],
  );

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const input = event.currentTarget;

      handleFiles(Array.prototype.slice.call(input.files ?? []));
      // Clear it so choosing the same file again still fires `change`.
      input.value = '';
    },
    [handleFiles],
  );

  let titleContent: ReactNode = title ?? (
    <>
      Drag {multiple ? 'files' : 'a file'} here or{' '}
      <span className={cn(dropzoneBrowseStyles())}>{browseLabel}</span>
    </>
  );

  if (dragState === 'accept') {
    titleContent = dropLabel;
  } else if (dragState === 'reject') {
    titleContent = rejectLabel;
  }

  return (
    <label
      {...restProps}
      className={cn(
        dropzoneStyles({ size, dragState, invalid, disabled }),
        className,
      )}
      data-drag-state={dragState}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input
        accept={accept}
        aria-describedby={describedBy}
        aria-invalid={ariaInvalid ?? (invalid || undefined)}
        aria-labelledby={ariaLabelledBy}
        aria-required={ariaRequired}
        className='sr-only'
        disabled={disabled}
        id={inputId}
        multiple={multiple}
        onChange={handleChange}
        ref={inputRef}
        type='file'
      />
      {children ?? (
        <>
          <Icon
            aria-hidden='true'
            className={cn(dropzoneIconStyles({ size, dragState }))}
            focusable='false'
          />
          <span className='font-medium'>{titleContent}</span>
          {showHint && (
            <span className={cn(dropzoneHintStyles({ size }))} id={hintId}>
              {resolvedHint}
            </span>
          )}
        </>
      )}
    </label>
  );
}
