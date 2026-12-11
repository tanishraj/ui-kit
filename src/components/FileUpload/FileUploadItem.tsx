import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { File as FileIcon, FileText, X } from 'lucide-react';

import { cn } from '@/utils/classNames';
import { hasContent } from '@/utils/hasContent';

import { ProgressBar } from '../ProgressBar';
import { formatFileSize } from './FileUpload.helpers';
import {
  fileItemRemoveStyles,
  fileItemStyles,
  fileItemThumbnailStyles,
} from './FileUpload.styles';
import type { FileUploadItemProps } from './types';

const isImage = (file: File) => file.type.indexOf('image/') === 0;

const isDocument = (file: File) =>
  file.type.indexOf('text/') === 0 || file.type === 'application/pdf';

function ImagePreview({ file, onError }: { file: File; onError: () => void }) {
  const imageRef = useRef<HTMLImageElement | null>(null);

  // Set src imperatively so the object URL is created and revoked in one
  // effect: safe under Strict Mode's double effects, and no extra render.
  useEffect(() => {
    const url = URL.createObjectURL(file);

    if (imageRef.current) {
      imageRef.current.src = url;
    }

    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <img
      alt=''
      className='size-full object-cover'
      onError={onError}
      ref={imageRef}
    />
  );
}

/** One selected file: thumbnail or icon, name, size or upload state, and a remove button. */
export function FileUploadItem({
  file,
  state,
  onRemove,
  removeLabel = `Remove ${file.name}`,
  disabled = false,
  size = 'md',
  showPreview = true,
  locale,
  className,
  ...restProps
}: FileUploadItemProps) {
  const progress = state?.progress;
  const error = state?.error;
  const invalid = hasContent(error);
  const Icon = isDocument(file) ? FileText : FileIcon;
  // Browsers can't decode every image type (e.g. HEIC in Chrome) or corrupt files.
  const [previewFailed, setPreviewFailed] = useState(false);
  const handleRemove = useCallback(() => onRemove?.(file), [file, onRemove]);
  const handlePreviewError = useCallback(() => setPreviewFailed(true), []);
  let details: ReactNode =
    state?.description ?? formatFileSize(file.size, locale);

  if (invalid) {
    details = error;
  }

  return (
    <li
      {...restProps}
      className={cn(fileItemStyles({ size, invalid }), className)}
    >
      <span
        aria-hidden='true'
        className={cn(fileItemThumbnailStyles({ size }))}
      >
        {showPreview && isImage(file) && !previewFailed ? (
          <ImagePreview file={file} onError={handlePreviewError} />
        ) : (
          <Icon className='size-1/2' focusable='false' />
        )}
      </span>
      <span className='flex min-w-0 flex-1 flex-col gap-1'>
        <span className='truncate font-medium text-default' title={file.name}>
          {file.name}
        </span>
        {progress !== undefined && !invalid ? (
          <ProgressBar
            aria-label={`Uploading ${file.name}`}
            fullWidth
            showValue
            size='sm'
            value={progress}
          />
        ) : (
          <span className={invalid ? 'text-danger' : 'text-caption'}>
            {details}
          </span>
        )}
      </span>
      {onRemove && (
        <button
          aria-label={removeLabel}
          className={cn(fileItemRemoveStyles())}
          data-file-remove=''
          disabled={disabled}
          onClick={handleRemove}
          type='button'
        >
          <X aria-hidden='true' className='size-4' focusable='false' />
        </button>
      )}
    </li>
  );
}
