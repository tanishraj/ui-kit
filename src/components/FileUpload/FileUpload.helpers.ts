import type {
  FileRejection,
  FileRejectionReason,
  FileValidationOptions,
} from './types';

const SIZE_UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

/** "2.4 MB", using 1024-byte units. */
export const formatFileSize = (bytes: number, locale?: string) => {
  let value = Math.max(0, bytes);
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < SIZE_UNITS.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: unitIndex === 0 ? 0 : 1,
  }).format(value);

  return `${formatted} ${SIZE_UNITS[unitIndex]}`;
};

const parseAccept = (accept: string | undefined) =>
  (accept ?? '')
    .split(',')
    .map(token => token.trim().toLowerCase())
    .filter(Boolean);

const mimeMatches = (mime: string, token: string) => {
  if (token.charAt(0) === '.') {
    return false;
  }

  if (token.slice(-2) === '/*') {
    return mime.indexOf(token.slice(0, -1)) === 0;
  }

  return mime === token;
};

/** Checks a file against `accept`, by extension (`.pdf`) or MIME type (`image/*`). */
export const isFileAccepted = (file: File, accept: string | undefined) => {
  const tokens = parseAccept(accept);

  if (tokens.length === 0) {
    return true;
  }

  const name = file.name.toLowerCase();
  const mime = file.type.toLowerCase();

  return tokens.some(token =>
    token.charAt(0) === '.'
      ? name.slice(-token.length) === token
      : mimeMatches(mime, token),
  );
};

/**
 * While dragging, browsers expose MIME types but not file names. A type is
 * only known to be rejected when `accept` lists no extensions to fall back on.
 */
export const isDragTypeRejected = (
  mime: string,
  accept: string | undefined,
) => {
  const tokens = parseAccept(accept);

  if (tokens.length === 0 || mime === '') {
    return false;
  }

  if (tokens.some(token => token.charAt(0) === '.')) {
    return false;
  }

  return !tokens.some(token => mimeMatches(mime.toLowerCase(), token));
};

/** Splits files into accepted and rejected, in their original order. */
export const validateFiles = (
  files: File[],
  { accept, maxSize, minSize, maxFiles }: FileValidationOptions,
) => {
  const accepted: File[] = [];
  const rejected: FileRejection[] = [];

  files.forEach(file => {
    const reasons: FileRejectionReason[] = [];

    if (!isFileAccepted(file, accept)) {
      reasons.push('file-invalid-type');
    }

    if (maxSize !== undefined && file.size > maxSize) {
      reasons.push('file-too-large');
    }

    if (minSize !== undefined && file.size < minSize) {
      reasons.push('file-too-small');
    }

    if (
      reasons.length === 0 &&
      maxFiles !== undefined &&
      accepted.length >= maxFiles
    ) {
      reasons.push('too-many-files');
    }

    if (reasons.length > 0) {
      rejected.push({ file, reasons });
    } else {
      accepted.push(file);
    }
  });

  return { accepted, rejected };
};

/** Identifies a file across selections, for duplicate checks. */
export const getFileKey = (file: File) =>
  `${file.name}:${file.size}:${file.lastModified}`;

const describeToken = (token: string) => {
  if (token.charAt(0) === '.') {
    return token.slice(1).toUpperCase();
  }

  const [group = '', subtype = ''] = token.split('/');

  if (subtype === '*') {
    return `${group.charAt(0).toUpperCase()}${group.slice(1)}s`;
  }

  // "image/svg+xml" → "SVG", "application/pdf" → "PDF"
  return (subtype.split('+')[0] ?? subtype).replace(/^x-/, '').toUpperCase();
};

/** "PNG, JPG or PDF · Up to 5 MB · Up to 3 files" */
export const buildHint = (
  { accept, maxSize, maxFiles }: FileValidationOptions,
  locale?: string,
) => {
  const parts: string[] = [];
  const types = parseAccept(accept)
    .map(describeToken)
    .filter((type, index, all) => all.indexOf(type) === index);

  if (types.length === 1) {
    parts.push(types[0] ?? '');
  } else if (types.length > 1) {
    parts.push(
      `${types.slice(0, -1).join(', ')} or ${types[types.length - 1]}`,
    );
  }

  if (maxSize !== undefined) {
    parts.push(`Up to ${formatFileSize(maxSize, locale)}`);
  }

  if (maxFiles !== undefined && maxFiles > 1) {
    parts.push(`Up to ${maxFiles} files`);
  }

  return parts.join(' · ');
};

export const createRejectionMessage =
  ({ maxSize, minSize, maxFiles }: FileValidationOptions, locale?: string) =>
  ({ file, reasons }: FileRejection) => {
    switch (reasons[0]) {
      case 'file-invalid-type':
        return `${file.name} isn't an accepted file type.`;
      case 'file-too-large':
        return `${file.name} is larger than ${formatFileSize(maxSize ?? 0, locale)}.`;
      case 'file-too-small':
        return `${file.name} is smaller than ${formatFileSize(minSize ?? 0, locale)}.`;
      case 'too-many-files':
        return maxFiles === undefined || maxFiles <= 1
          ? `${file.name} wasn't added: only one file is allowed.`
          : `${file.name} wasn't added: the limit is ${maxFiles} files.`;
      case 'duplicate':
        return `${file.name} is already added.`;
      default:
        return `${file.name} wasn't added.`;
    }
  };
