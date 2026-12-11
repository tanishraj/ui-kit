import { describe, expect, it } from 'vitest';

import {
  buildHint,
  createRejectionMessage,
  formatFileSize,
  getFileKey,
  isDragTypeRejected,
  isFileAccepted,
  validateFiles,
} from './FileUpload.helpers';

const makeFile = (name: string, size: number, type = '') =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

describe('formatFileSize', () => {
  it('formats bytes with 1024-based units', () => {
    expect(formatFileSize(0, 'en-US')).toBe('0 B');
    expect(formatFileSize(1536, 'en-US')).toBe('1.5 KB');
    expect(formatFileSize(5 * 1024 * 1024, 'en-US')).toBe('5 MB');
  });
});

describe('isFileAccepted', () => {
  it('accepts everything without accept', () => {
    expect(isFileAccepted(makeFile('a.exe', 1), undefined)).toBe(true);
    expect(isFileAccepted(makeFile('a.exe', 1), '')).toBe(true);
  });

  it('matches extensions case-insensitively', () => {
    expect(isFileAccepted(makeFile('Report.PDF', 1), '.pdf')).toBe(true);
    expect(isFileAccepted(makeFile('report.docx', 1), '.pdf')).toBe(false);
  });

  it('matches wildcard and exact MIME types', () => {
    expect(isFileAccepted(makeFile('a.png', 1, 'image/png'), 'image/*')).toBe(
      true,
    );
    expect(
      isFileAccepted(makeFile('a.pdf', 1, 'application/pdf'), 'image/*'),
    ).toBe(false);
    expect(
      isFileAccepted(
        makeFile('a.pdf', 1, 'application/pdf'),
        'image/png, application/pdf',
      ),
    ).toBe(true);
  });

  it('falls back to the extension when the browser gives no type', () => {
    expect(isFileAccepted(makeFile('photo.heic', 1), 'image/*,.heic')).toBe(
      true,
    );
    expect(isFileAccepted(makeFile('photo.heic', 1), 'image/*')).toBe(false);
  });
});

describe('isDragTypeRejected', () => {
  it('rejects a known MIME type only when accept has no extensions', () => {
    expect(isDragTypeRejected('application/pdf', 'image/*')).toBe(true);
    expect(isDragTypeRejected('image/png', 'image/*')).toBe(false);
    expect(isDragTypeRejected('application/pdf', 'image/*,.pdf')).toBe(false);
    expect(isDragTypeRejected('', 'image/*')).toBe(false);
    expect(isDragTypeRejected('application/pdf', undefined)).toBe(false);
  });
});

describe('validateFiles', () => {
  it('rejects by type and size with every reason', () => {
    const { accepted, rejected } = validateFiles(
      [
        makeFile('ok.png', 10, 'image/png'),
        makeFile('big.pdf', 200, 'application/pdf'),
        makeFile('tiny.png', 1, 'image/png'),
      ],
      { accept: 'image/*', maxSize: 100, minSize: 5 },
    );

    expect(accepted.map(file => file.name)).toEqual(['ok.png']);
    expect(rejected.map(({ file, reasons }) => [file.name, reasons])).toEqual([
      ['big.pdf', ['file-invalid-type', 'file-too-large']],
      ['tiny.png', ['file-too-small']],
    ]);
  });

  it('counts only valid files towards maxFiles', () => {
    const { accepted, rejected } = validateFiles(
      [
        makeFile('bad.exe', 1),
        makeFile('a.png', 1, 'image/png'),
        makeFile('b.png', 1, 'image/png'),
      ],
      { accept: 'image/*', maxFiles: 1 },
    );

    expect(accepted.map(file => file.name)).toEqual(['a.png']);
    expect(rejected.map(({ reasons }) => reasons[0])).toEqual([
      'file-invalid-type',
      'too-many-files',
    ]);
  });
});

describe('getFileKey', () => {
  it('identifies a file by name, size and modification time', () => {
    expect(getFileKey(makeFile('a.txt', 3))).toBe('a.txt:3:1');
  });
});

describe('buildHint', () => {
  it('summarises types, size and count', () => {
    expect(
      buildHint(
        {
          accept: 'image/png,.jpg,application/pdf',
          maxSize: 5 * 1024 * 1024,
          maxFiles: 3,
        },
        'en-US',
      ),
    ).toBe('PNG, JPG or PDF · Up to 5 MB · Up to 3 files');
  });

  it('names wildcard groups and skips duplicates', () => {
    expect(buildHint({ accept: 'image/*,video/*,.png,image/png' })).toBe(
      'Images, Videos or PNG',
    );
  });

  it('is empty without limits', () => {
    expect(buildHint({})).toBe('');
  });
});

describe('createRejectionMessage', () => {
  const message = createRejectionMessage(
    { maxSize: 1024, minSize: 10, maxFiles: 3 },
    'en-US',
  );
  const file = makeFile('a.png', 1);

  it('explains the first reason', () => {
    expect(message({ file, reasons: ['file-invalid-type'] })).toBe(
      "a.png isn't an accepted file type.",
    );
    expect(message({ file, reasons: ['file-too-large'] })).toBe(
      'a.png is larger than 1 KB.',
    );
    expect(message({ file, reasons: ['file-too-small'] })).toBe(
      'a.png is smaller than 10 B.',
    );
    expect(message({ file, reasons: ['too-many-files'] })).toBe(
      "a.png wasn't added: the limit is 3 files.",
    );
    expect(message({ file, reasons: ['duplicate'] })).toBe(
      'a.png is already added.',
    );
  });

  it('words the single-file limit', () => {
    expect(
      createRejectionMessage({ maxFiles: 1 })({
        file,
        reasons: ['too-many-files'],
      }),
    ).toBe("a.png wasn't added: only one file is allowed.");
  });
});
