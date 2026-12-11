import { useCallback, useState } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { FileUpload } from './FileUpload';

const makeFile = (name: string, size = 10, type = '') =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const getPicker = () =>
  screen.getByLabelText(/^Attachments/) as HTMLInputElement;

const selectFiles = (...files: File[]) => {
  fireEvent.change(getPicker(), { target: { files } });
};

const uploading = makeFile('uploading.txt');
const failed = makeFile('failed.txt');
const getFileState = (file: File) =>
  file === uploading ? { progress: 40 } : { error: 'Upload failed' };

const getLiveRegion = (container: HTMLElement) =>
  container.querySelector('[aria-live="polite"]') as HTMLElement;

describe('FileUpload', () => {
  beforeEach(() => {
    vi.stubGlobal('URL', {
      ...URL,
      createObjectURL: vi.fn(() => 'blob:preview'),
      revokeObjectURL: vi.fn(),
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('labels the file input with the field label', () => {
    render(<FileUpload label='Attachments' required />);

    const picker = getPicker();

    expect(picker).toHaveAttribute('type', 'file');
    expect(picker).toHaveAttribute('aria-required', 'true');
  });

  it('lists added files with their size and announces them', () => {
    const { container } = render(
      <FileUpload label='Attachments' locale='en-US' multiple />,
    );

    selectFiles(makeFile('a.txt', 1536), makeFile('b.txt', 20));

    const list = screen.getByRole('list', { name: 'Selected files' });

    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
    expect(within(list).getByText('1.5 KB')).toBeInTheDocument();
    expect(getLiveRegion(container)).toHaveTextContent('2 files added.');
  });

  it('replaces the file in single mode', () => {
    render(<FileUpload label='Attachments' />);

    selectFiles(makeFile('first.txt'));
    selectFiles(makeFile('second.txt'));

    expect(screen.queryByText('first.txt')).not.toBeInTheDocument();
    expect(screen.getByText('second.txt')).toBeInTheDocument();
  });

  it('rejects duplicates with a message', () => {
    const handleReject = vi.fn();
    const { container } = render(
      <FileUpload label='Attachments' multiple onReject={handleReject} />,
    );

    selectFiles(makeFile('a.txt'));
    selectFiles(makeFile('a.txt'));

    expect(screen.getAllByText('a.txt')).toHaveLength(1);
    expect(
      screen.getByText('a.txt is already added.', { selector: 'li' }),
    ).toBeInTheDocument();
    expect(handleReject).toHaveBeenCalledWith([
      expect.objectContaining({ reasons: ['duplicate'] }),
    ]);
    expect(getLiveRegion(container)).toHaveTextContent(
      'a.txt is already added.',
    );
  });

  it('shows why files were rejected', () => {
    render(
      <FileUpload
        accept='image/*'
        label='Attachments'
        locale='en-US'
        maxSize={100}
        multiple
      />,
    );

    selectFiles(
      makeFile('doc.pdf', 10, 'application/pdf'),
      makeFile('big.png', 500, 'image/png'),
    );

    expect(
      screen.getByText("doc.pdf isn't an accepted file type."),
    ).toBeInTheDocument();
    expect(
      screen.getByText('big.png is larger than 100 B.'),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('list', { name: 'Selected files' }),
    ).not.toBeInTheDocument();
  });

  it('caps the count at maxFiles and disables the zone at the limit', () => {
    render(<FileUpload label='Attachments' maxFiles={2} multiple />);

    selectFiles(makeFile('a.txt'), makeFile('b.txt'), makeFile('c.txt'));

    expect(
      screen
        .getAllByRole('listitem')
        .filter(item => item.closest('[aria-label="Selected files"]')),
    ).toHaveLength(2);
    expect(
      screen.getByText("c.txt wasn't added: the limit is 2 files."),
    ).toBeInTheDocument();
    expect(getPicker()).toBeDisabled();
    expect(
      screen.getByText("You've added the maximum of 2 files"),
    ).toBeInTheDocument();
  });

  it('removes a file and moves focus to the next remove button', () => {
    const { container } = render(<FileUpload label='Attachments' multiple />);

    selectFiles(makeFile('a.txt'), makeFile('b.txt'), makeFile('c.txt'));
    fireEvent.click(screen.getByRole('button', { name: 'Remove b.txt' }));

    expect(screen.queryByText('b.txt')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Remove c.txt' })).toHaveFocus();
    expect(getLiveRegion(container)).toHaveTextContent('b.txt removed.');
  });

  it('moves focus to the previous file, then the picker, as files run out', () => {
    render(<FileUpload label='Attachments' multiple />);

    selectFiles(makeFile('a.txt'), makeFile('b.txt'));
    fireEvent.click(screen.getByRole('button', { name: 'Remove b.txt' }));

    expect(screen.getByRole('button', { name: 'Remove a.txt' })).toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Remove a.txt' }));

    expect(getPicker()).toHaveFocus();
  });

  it('shows upload progress and errors from getFileState', () => {
    render(
      <FileUpload
        defaultValue={[uploading, failed]}
        getFileState={getFileState}
        label='Attachments'
        multiple
      />,
    );

    expect(
      screen.getByRole('progressbar', { name: 'Uploading uploading.txt' }),
    ).toHaveAttribute('aria-valuenow', '40');
    expect(screen.getByText('Upload failed')).toHaveClass('text-danger');
  });

  it('supports a controlled value', () => {
    function ControlledFileUpload() {
      const [files, setFiles] = useState<File[]>([]);
      const handleValueChange = useCallback(
        (next: File[]) => setFiles(next),
        [],
      );

      return (
        <>
          <FileUpload
            label='Attachments'
            multiple
            onValueChange={handleValueChange}
            value={files}
          />
          <output>{files.length}</output>
        </>
      );
    }

    render(<ControlledFileUpload />);
    selectFiles(makeFile('a.txt'));

    expect(screen.getByRole('status')).toHaveTextContent('1');
    expect(screen.getByText('a.txt')).toBeInTheDocument();
  });

  it('links helper text and marks errors invalid', () => {
    render(
      <FileUpload accept='.pdf' error='Add your CV' label='Attachments' />,
    );

    const picker = getPicker();

    expect(picker).toHaveAttribute('aria-invalid', 'true');
    expect(picker).toHaveAccessibleDescription('PDF Add your CV');
  });

  it('previews images through an object URL and revokes it', () => {
    const { container, unmount } = render(
      <FileUpload
        defaultValue={[makeFile('photo.png', 10, 'image/png')]}
        label='Attachments'
      />,
    );

    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      'blob:preview',
    );

    unmount();

    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:preview');
  });

  it('falls back to the file icon when an image cannot be decoded', () => {
    const { container } = render(
      <FileUpload
        defaultValue={[makeFile('photo.heic', 10, 'image/heic')]}
        label='Attachments'
      />,
    );

    fireEvent.error(container.querySelector('img') as HTMLImageElement);

    expect(container.querySelector('img')).not.toBeInTheDocument();
    expect(container.querySelector('li svg')).toBeInTheDocument();
  });

  it('renders a named hidden input for form submission', () => {
    const { container } = render(
      <FileUpload label='Attachments' name='attachments' />,
    );

    const hidden = container.querySelector('input[name="attachments"]');

    expect(hidden).toHaveAttribute('type', 'file');
    expect(hidden).toHaveAttribute('hidden');
    expect(getPicker()).not.toHaveAttribute('name');
  });

  it('disables the zone and remove buttons when disabled', () => {
    render(
      <FileUpload
        defaultValue={[makeFile('a.txt')]}
        disabled
        label='Attachments'
      />,
    );

    expect(getPicker()).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Remove a.txt' })).toBeDisabled();
  });
});
