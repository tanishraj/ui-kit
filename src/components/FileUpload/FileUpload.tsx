import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';

import { cn } from '@/utils/classNames';
import { firstWithContent, hasContent } from '@/utils/hasContent';
import { mergeRefs } from '@/utils/mergeRefs';

import { Dropzone } from './Dropzone';
import { createRejectionMessage, getFileKey } from './FileUpload.helpers';
import {
  fileListStyles,
  fileRejectionListStyles,
  fileUploadCaptionStyles,
  fileUploadLabelStyles,
  fileUploadRequiredStyles,
  fileUploadRootStyles,
} from './FileUpload.styles';
import { FileUploadItem } from './FileUploadItem';
import type { FileRejection, FileUploadProps } from './types';

const EMPTY_FILES: File[] = [];

const pluralize = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? '' : 's'}`;

const canAssignFiles = () => typeof DataTransfer !== 'undefined';

/**
 * A file field: label, drop zone, the selected files with remove buttons,
 * and helper or error text. Uploading is up to you; pass `getFileState` to
 * show progress or errors per file.
 */
export function FileUpload({
  id,
  label,
  caption,
  error,
  required = false,
  disabled = false,
  multiple = false,
  size = 'md',
  value: valueProp,
  defaultValue = EMPTY_FILES,
  onValueChange,
  onReject,
  getFileState,
  getRejectionMessage,
  getRemoveLabel,
  accept,
  maxSize,
  minSize,
  maxFiles,
  name,
  showPreviews = true,
  locale,
  listLabel = 'Selected files',
  title,
  browseLabel,
  hint,
  dropLabel,
  rejectLabel,
  limitLabel,
  icon,
  inputRef,
  dropzoneClassName,
  className,
  ...restProps
}: FileUploadProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const labelId = `${inputId}-label`;
  const captionId = `${inputId}-caption`;
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [rejections, setRejections] = useState<FileRejection[]>([]);
  const [announcement, setAnnouncement] = useState('');
  const pickerRef = useRef<HTMLInputElement | null>(null);
  const formInputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  // Index of the file just removed, so focus can move to its neighbour.
  const pendingFocusRef = useRef<number | null>(null);

  const isControlled = valueProp !== undefined;
  const files = isControlled ? valueProp : uncontrolledValue;
  const fileLimit = multiple ? maxFiles : 1;
  const invalid = hasContent(error);
  const helperText = firstWithContent(error, caption);
  const resolveRejectionMessage = useMemo(
    () =>
      getRejectionMessage ??
      createRejectionMessage({ maxSize, minSize, maxFiles: fileLimit }, locale),
    [fileLimit, getRejectionMessage, locale, maxSize, minSize],
  );
  const setPickerRef = useCallback(
    (node: HTMLInputElement | null) => mergeRefs(pickerRef, inputRef)(node),
    [inputRef],
  );

  const commitFiles = useCallback(
    (next: File[]) => {
      if (!isControlled) {
        setUncontrolledValue(next);
      }

      onValueChange?.(next);
    },
    [isControlled, onValueChange],
  );

  const handleDrop = useCallback(
    (accepted: File[], rejected: FileRejection[]) => {
      const nextRejections = [...rejected];
      let added: File[] = [];

      if (multiple) {
        const keys = files.map(getFileKey);

        accepted.forEach(file => {
          const key = getFileKey(file);

          if (keys.indexOf(key) !== -1) {
            nextRejections.push({ file, reasons: ['duplicate'] });
            return;
          }

          keys.push(key);
          added.push(file);
        });

        if (maxFiles !== undefined) {
          const room = Math.max(0, maxFiles - files.length);

          added.slice(room).forEach(file => {
            nextRejections.push({ file, reasons: ['too-many-files'] });
          });
          added = added.slice(0, room);
        }

        if (added.length > 0) {
          commitFiles([...files, ...added]);
        }
      } else if (accepted[0]) {
        added = [accepted[0]];
        commitFiles(added);
      }

      const messages = nextRejections.map(resolveRejectionMessage);
      const summary =
        added.length > 0 ? `${pluralize(added.length, 'file')} added.` : '';

      setRejections(nextRejections);
      setAnnouncement([summary, ...messages].filter(Boolean).join(' '));

      if (nextRejections.length > 0) {
        onReject?.(nextRejections);
      }
    },
    [commitFiles, files, maxFiles, multiple, onReject, resolveRejectionMessage],
  );

  const handleRemove = useCallback(
    (file: File) => {
      const index = files.indexOf(file);

      pendingFocusRef.current = index;
      setRejections([]);
      setAnnouncement(`${file.name} removed.`);
      commitFiles(files.filter(item => item !== file));
    },
    [commitFiles, files],
  );

  // After a removal, focus the next file's remove button (or the previous
  // one, or the picker) so keyboard users don't lose their place.
  useEffect(() => {
    const index = pendingFocusRef.current;

    if (index === null) {
      return;
    }

    pendingFocusRef.current = null;

    const buttons =
      listRef.current?.querySelectorAll<HTMLButtonElement>(
        '[data-file-remove]',
      ) ?? [];
    const target = buttons[Math.min(index, buttons.length - 1)];

    (target ?? pickerRef.current)?.focus();
  }, [files]);

  // Mirror the files into a named input so a plain form submit includes them.
  useEffect(() => {
    const input = formInputRef.current;

    if (!input || !canAssignFiles()) {
      return;
    }

    const transfer = new DataTransfer();

    files.forEach(file => transfer.items.add(file));
    input.files = transfer.files;
  }, [files]);

  const describedBy = hasContent(helperText) ? captionId : undefined;
  const atLimit =
    multiple && maxFiles !== undefined && files.length >= maxFiles;

  return (
    <div {...restProps} className={cn(fileUploadRootStyles(), className)}>
      {label && (
        <label
          className={cn(fileUploadLabelStyles({ size, disabled }))}
          htmlFor={inputId}
          id={labelId}
        >
          {label}
          {required && (
            <span aria-hidden='true' className={cn(fileUploadRequiredStyles())}>
              *
            </span>
          )}
        </label>
      )}

      <Dropzone
        accept={accept}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        aria-labelledby={label ? labelId : undefined}
        aria-required={required || undefined}
        browseLabel={browseLabel}
        className={dropzoneClassName}
        disabled={disabled || atLimit}
        dropLabel={dropLabel}
        hint={hint}
        icon={icon}
        id={inputId}
        inputRef={setPickerRef}
        invalid={invalid}
        maxFiles={maxFiles}
        maxSize={maxSize}
        minSize={minSize}
        multiple={multiple}
        onDrop={handleDrop}
        rejectLabel={rejectLabel}
        size={size}
        title={
          atLimit
            ? (limitLabel ?? `You've added the maximum of ${maxFiles} files`)
            : title
        }
      />

      {hasContent(helperText) && (
        <p
          className={cn(fileUploadCaptionStyles({ size, invalid, disabled }))}
          id={captionId}
        >
          {helperText}
        </p>
      )}

      {rejections.length > 0 && (
        <ul className={cn(fileRejectionListStyles({ size }))}>
          {rejections.map(rejection => (
            <li key={`${getFileKey(rejection.file)}-${rejection.reasons[0]}`}>
              {resolveRejectionMessage(rejection)}
            </li>
          ))}
        </ul>
      )}

      {files.length > 0 && (
        <ul
          aria-label={listLabel}
          className={cn(fileListStyles(), 'mt-1')}
          ref={listRef}
        >
          {files.map(file => (
            <FileUploadItem
              disabled={disabled}
              file={file}
              key={getFileKey(file)}
              locale={locale}
              onRemove={handleRemove}
              removeLabel={getRemoveLabel?.(file) ?? `Remove ${file.name}`}
              showPreview={showPreviews}
              size={size}
              state={getFileState?.(file)}
            />
          ))}
        </ul>
      )}

      {name && (
        <input
          disabled={disabled}
          hidden
          multiple={multiple}
          name={name}
          ref={formInputRef}
          tabIndex={-1}
          type='file'
        />
      )}

      <span aria-live='polite' className='sr-only'>
        {announcement}
      </span>
    </div>
  );
}
