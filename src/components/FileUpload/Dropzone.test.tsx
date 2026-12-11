import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Dropzone } from './Dropzone';

const makeFile = (name: string, size: number, type = '') =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const dragData = (files: File[]) => ({
  dataTransfer: {
    files,
    types: ['Files'],
    items: files.map(file => ({ kind: 'file', type: file.type })),
    dropEffect: 'none',
  },
});

const getZone = (container: HTMLElement) =>
  container.querySelector('label') as HTMLLabelElement;

const getInput = (container: HTMLElement) =>
  container.querySelector('input[type="file"]') as HTMLInputElement;

describe('Dropzone', () => {
  it('wraps a visually hidden file input with the default content', () => {
    const { container } = render(
      <Dropzone accept='image/*' maxSize={1024 * 1024} multiple />,
    );

    const input = getInput(container);

    expect(input).toHaveClass('sr-only');
    expect(input).toHaveAttribute('accept', 'image/*');
    expect(input).toHaveAttribute('multiple');
    expect(screen.getByText('browse')).toBeInTheDocument();
    expect(
      screen.getByText('Drag files here or', { exact: false }),
    ).toBeInTheDocument();
    expect(input).toHaveAccessibleDescription('Images · Up to 1 MB');
  });

  it('reports selected files and clears the input', () => {
    const handleDrop = vi.fn();
    const { container } = render(
      <Dropzone accept='.png' multiple onDrop={handleDrop} />,
    );
    const good = makeFile('a.png', 1, 'image/png');
    const bad = makeFile('b.txt', 1, 'text/plain');
    const input = getInput(container);

    fireEvent.change(input, { target: { files: [good, bad] } });

    expect(handleDrop).toHaveBeenCalledWith(
      [good],
      [{ file: bad, reasons: ['file-invalid-type'] }],
    );
    expect(input.value).toBe('');
  });

  it('reports dropped files', () => {
    const handleDrop = vi.fn();
    const { container } = render(<Dropzone multiple onDrop={handleDrop} />);
    const file = makeFile('a.png', 1, 'image/png');

    fireEvent.drop(getZone(container), dragData([file]));

    expect(handleDrop).toHaveBeenCalledWith([file], []);
  });

  it('accepts one file unless multiple', () => {
    const handleDrop = vi.fn();
    const { container } = render(<Dropzone onDrop={handleDrop} />);
    const first = makeFile('a.png', 1);
    const second = makeFile('b.png', 1);

    fireEvent.drop(getZone(container), dragData([first, second]));

    expect(handleDrop).toHaveBeenCalledWith(
      [first],
      [{ file: second, reasons: ['too-many-files'] }],
    );
  });

  it('shows the drop label while accepted files are dragged over', () => {
    const { container } = render(<Dropzone accept='image/*' />);
    const zone = getZone(container);
    const data = dragData([makeFile('a.png', 1, 'image/png')]);

    fireEvent.dragEnter(zone, data);

    expect(zone).toHaveAttribute('data-drag-state', 'accept');
    expect(screen.getByText('Drop to upload')).toBeInTheDocument();

    fireEvent.dragLeave(zone, data);

    expect(zone).toHaveAttribute('data-drag-state', 'idle');
  });

  it('shows the reject label for files it will not accept', () => {
    const { container } = render(<Dropzone accept='image/*' />);
    const zone = getZone(container);

    fireEvent.dragEnter(
      zone,
      dragData([makeFile('a.pdf', 1, 'application/pdf')]),
    );

    expect(zone).toHaveAttribute('data-drag-state', 'reject');
    expect(
      screen.getByText("Some of these files can't be added"),
    ).toBeInTheDocument();
  });

  it('keeps drag events on the zone by disabling pointer events on its children', () => {
    // The title changes on dragenter, unmounting the element under the
    // pointer; browsers never send dragleave for it. Children that ignore
    // pointer events make the zone the only drag target.
    const { container } = render(<Dropzone />);

    expect(getZone(container)).toHaveClass('*:pointer-events-none');
  });

  it('allows the drop with dragover so the browser does not open the file', () => {
    const { container } = render(<Dropzone />);

    const allowed = fireEvent.dragOver(
      getZone(container),
      dragData([makeFile('a.png', 1)]),
    );

    expect(allowed).toBe(false);
  });

  it('ignores drops when disabled', () => {
    const handleDrop = vi.fn();
    const { container } = render(<Dropzone disabled onDrop={handleDrop} />);
    const zone = getZone(container);
    const data = dragData([makeFile('a.png', 1)]);

    fireEvent.dragEnter(zone, data);
    fireEvent.drop(zone, data);

    expect(handleDrop).not.toHaveBeenCalled();
    expect(zone).toHaveAttribute('data-drag-state', 'idle');
    expect(getInput(container)).toBeDisabled();
  });

  it('renders custom content without a dangling description', () => {
    const { container } = render(
      <Dropzone accept='image/*'>
        <span>Custom content</span>
      </Dropzone>,
    );

    expect(screen.getByText('Custom content')).toBeInTheDocument();
    expect(getInput(container)).not.toHaveAttribute('aria-describedby');
  });

  it('hides the hint with hint={null}', () => {
    const { container } = render(<Dropzone accept='image/*' hint={null} />);

    expect(screen.queryByText('Images')).not.toBeInTheDocument();
    expect(getInput(container)).not.toHaveAttribute('aria-describedby');
  });
});
