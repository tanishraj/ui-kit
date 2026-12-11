import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ToggleGroup } from './ToggleGroup';
import { ToggleGroupItem } from './ToggleGroupItem';

const preventDefault = (event: { preventDefault: () => void }) =>
  event.preventDefault();

function ControlledSingle() {
  const [value, setValue] = useState<string | null>('left');

  return (
    <>
      <ToggleGroup
        aria-label='Alignment'
        onValueChange={setValue}
        value={value}
      >
        <ToggleGroupItem value='left'>Left</ToggleGroupItem>
        <ToggleGroupItem value='center'>Center</ToggleGroupItem>
      </ToggleGroup>
      <output>{value ?? 'none'}</output>
    </>
  );
}

function ControlledMultiple() {
  const [value, setValue] = useState<string[]>([]);

  return (
    <>
      <ToggleGroup
        aria-label='Formatting'
        onValueChange={setValue}
        type='multiple'
        value={value}
      >
        <ToggleGroupItem value='bold'>Bold</ToggleGroupItem>
        <ToggleGroupItem value='italic'>Italic</ToggleGroupItem>
      </ToggleGroup>
      <output>{value.join(',') || 'none'}</output>
    </>
  );
}

const renderSingle = (props: Partial<Parameters<typeof ToggleGroup>[0]> = {}) =>
  render(
    <>
      <button type='button'>Before</button>
      <ToggleGroup aria-label='Alignment' {...(props as object)}>
        <ToggleGroupItem value='left'>Left</ToggleGroupItem>
        <ToggleGroupItem value='center'>Center</ToggleGroupItem>
        <ToggleGroupItem value='right'>Right</ToggleGroupItem>
      </ToggleGroup>
      <button type='button'>After</button>
    </>,
  );

describe('ToggleGroup type="single"', () => {
  it('renders a radiogroup of radios', () => {
    renderSingle({ defaultValue: 'center' });

    expect(
      screen.getByRole('radiogroup', { name: 'Alignment' }),
    ).toHaveAttribute('aria-orientation', 'horizontal');
    expect(screen.getByRole('radio', { name: 'Center' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByRole('radio', { name: 'Left' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
    expect(screen.getByRole('radio', { name: 'Left' })).not.toHaveAttribute(
      'aria-pressed',
    );
  });

  it('presses one item at a time', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderSingle({ defaultValue: 'left', onValueChange });

    await user.click(screen.getByRole('radio', { name: 'Right' }));

    expect(onValueChange).toHaveBeenLastCalledWith('right');
    expect(screen.getByRole('radio', { name: 'Right' })).toHaveAttribute(
      'data-state',
      'on',
    );
    expect(screen.getByRole('radio', { name: 'Left' })).toHaveAttribute(
      'data-state',
      'off',
    );
  });

  it('keeps the pressed item pressed unless allowDeselect is set', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderSingle({ defaultValue: 'left', onValueChange });

    await user.click(screen.getByRole('radio', { name: 'Left' }));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('radio', { name: 'Left' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });

  it('unpresses the pressed item with allowDeselect', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderSingle({ allowDeselect: true, defaultValue: 'left', onValueChange });

    await user.click(screen.getByRole('radio', { name: 'Left' }));

    expect(onValueChange).toHaveBeenCalledWith(null);
    expect(screen.getByRole('radio', { name: 'Left' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });

  it('puts only the pressed item in the tab order', async () => {
    const user = userEvent.setup();

    renderSingle({ defaultValue: 'center' });

    await user.click(screen.getByRole('button', { name: 'Before' }));
    await user.tab();
    expect(screen.getByRole('radio', { name: 'Center' })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();

    await user.tab({ shift: true });
    expect(screen.getByRole('radio', { name: 'Center' })).toHaveFocus();
  });

  it('tabs to the first item when nothing is pressed', async () => {
    const user = userEvent.setup();

    renderSingle();

    await user.click(screen.getByRole('button', { name: 'Before' }));
    await user.tab();

    expect(screen.getByRole('radio', { name: 'Left' })).toHaveFocus();
  });

  it('moves focus and selection with arrow keys, wrapping by default', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderSingle({ defaultValue: 'left', onValueChange });

    await user.click(screen.getByRole('button', { name: 'Before' }));
    await user.tab();
    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('radio', { name: 'Center' })).toHaveFocus();
    expect(onValueChange).toHaveBeenLastCalledWith('center');

    await user.keyboard('{ArrowLeft}{ArrowLeft}');

    expect(screen.getByRole('radio', { name: 'Right' })).toHaveFocus();
    expect(onValueChange).toHaveBeenLastCalledWith('right');

    await user.keyboard('{Home}');
    expect(screen.getByRole('radio', { name: 'Left' })).toHaveFocus();

    await user.keyboard('{End}');
    expect(screen.getByRole('radio', { name: 'Right' })).toHaveFocus();
  });

  it('stops at the ends when loop is false', async () => {
    const user = userEvent.setup();

    renderSingle({ defaultValue: 'right', loop: false });

    await user.click(screen.getByRole('button', { name: 'Before' }));
    await user.tab();
    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('radio', { name: 'Right' })).toHaveFocus();
  });

  it('uses up and down arrows when vertical', async () => {
    const user = userEvent.setup();

    renderSingle({ defaultValue: 'left', orientation: 'vertical' });

    await user.click(screen.getByRole('button', { name: 'Before' }));
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Left' })).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'Center' })).toHaveFocus();
    expect(screen.getByRole('radiogroup')).toHaveAttribute(
      'aria-orientation',
      'vertical',
    );
    expect(screen.getByRole('radio', { name: 'Left' })).toHaveClass(
      'w-full',
      'justify-start',
      'not-last:border-b',
    );
    expect(screen.getByRole('radio', { name: 'Left' })).not.toHaveClass(
      'w-fit',
    );
  });

  it('skips disabled items', async () => {
    const user = userEvent.setup();

    render(
      <ToggleGroup aria-label='Alignment' defaultValue='left'>
        <ToggleGroupItem value='left'>Left</ToggleGroupItem>
        <ToggleGroupItem disabled value='center'>
          Center
        </ToggleGroupItem>
        <ToggleGroupItem value='right'>Right</ToggleGroupItem>
      </ToggleGroup>,
    );

    await user.tab();
    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('radio', { name: 'Right' })).toHaveFocus();
  });

  it('works controlled', async () => {
    const user = userEvent.setup();

    render(<ControlledSingle />);

    await user.click(screen.getByRole('radio', { name: 'Center' }));

    expect(screen.getByText('center')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Center' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });

  it('ignores clicks when the controlled value does not change', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderSingle({ onValueChange, value: 'left' });

    await user.click(screen.getByRole('radio', { name: 'Right' }));

    expect(onValueChange).toHaveBeenCalledWith('right');
    expect(screen.getByRole('radio', { name: 'Left' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });
});

describe('ToggleGroup type="multiple"', () => {
  const renderMultiple = (onValueChange = vi.fn()) =>
    render(
      <ToggleGroup
        aria-label='Formatting'
        defaultValue={['bold']}
        onValueChange={onValueChange}
        type='multiple'
      >
        <ToggleGroupItem value='bold'>Bold</ToggleGroupItem>
        <ToggleGroupItem value='italic'>Italic</ToggleGroupItem>
        <ToggleGroupItem value='underline'>Underline</ToggleGroupItem>
      </ToggleGroup>,
    );

  it('renders a group of pressed buttons', () => {
    renderMultiple();

    expect(screen.getByRole('group', { name: 'Formatting' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('toggles items independently', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderMultiple(onValueChange);

    await user.click(screen.getByRole('button', { name: 'Italic' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['bold', 'italic']);

    await user.click(screen.getByRole('button', { name: 'Bold' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['italic']);
  });

  it('moves focus with arrows without toggling, and toggles with Space', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderMultiple(onValueChange);

    await user.tab();
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();

    await user.keyboard(' ');
    expect(onValueChange).toHaveBeenLastCalledWith(['bold', 'italic']);
  });

  it('keeps the last focused item as the tab stop', async () => {
    const user = userEvent.setup();

    render(
      <>
        <ToggleGroup aria-label='Formatting' type='multiple'>
          <ToggleGroupItem value='bold'>Bold</ToggleGroupItem>
          <ToggleGroupItem value='italic'>Italic</ToggleGroupItem>
        </ToggleGroup>
        <button type='button'>After</button>
      </>,
    );

    await user.tab();
    await user.keyboard('{ArrowRight}');
    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();

    await user.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveFocus();
  });

  it('works controlled', async () => {
    const user = userEvent.setup();

    render(<ControlledMultiple />);

    await user.click(screen.getByRole('button', { name: 'Italic' }));
    await user.click(screen.getByRole('button', { name: 'Bold' }));

    expect(screen.getByText('italic,bold')).toBeInTheDocument();
  });
});

describe('ToggleGroup shared behaviour', () => {
  it('disables every item when the group is disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderSingle({ disabled: true, onValueChange });

    screen.getAllByRole('radio').forEach(item => {
      expect(item).toBeDisabled();
    });

    await user.click(screen.getByRole('radio', { name: 'Left' }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('lets an item onClick cancel the toggle', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <ToggleGroup aria-label='Alignment' onValueChange={onValueChange}>
        <ToggleGroupItem onClick={preventDefault} value='left'>
          Left
        </ToggleGroupItem>
      </ToggleGroup>,
    );

    await user.click(screen.getByRole('radio', { name: 'Left' }));

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('forwards the ref and passes size and appearance to items', () => {
    const ref = createRef<HTMLDivElement>();

    render(
      <ToggleGroup aria-label='View' appearance='outline' ref={ref} size='sm'>
        <ToggleGroupItem value='list'>List</ToggleGroupItem>
      </ToggleGroup>,
    );

    expect(ref.current).toBe(screen.getByRole('radiogroup'));
    expect(screen.getByRole('radio', { name: 'List' })).toHaveClass(
      'text-sm',
      'border-0',
      'rounded-none',
    );
  });

  it('joins items when attached and spaces them when not', () => {
    const { rerender } = render(
      <ToggleGroup aria-label='View'>
        <ToggleGroupItem value='list'>List</ToggleGroupItem>
      </ToggleGroup>,
    );

    expect(screen.getByRole('radiogroup')).toHaveClass('border', 'rounded');
    expect(screen.getByRole('radio', { name: 'List' })).toHaveClass(
      'not-last:border-e',
    );

    rerender(
      <ToggleGroup aria-label='View' attached={false}>
        <ToggleGroupItem value='list'>List</ToggleGroupItem>
      </ToggleGroup>,
    );

    expect(screen.getByRole('radiogroup')).toHaveClass('gap-1');
    expect(screen.getByRole('radiogroup')).not.toHaveClass('border');
    expect(screen.getByRole('radio', { name: 'List' })).not.toHaveClass(
      'rounded-none',
    );
  });

  it('throws when an item is rendered outside a group', () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);

    expect(() =>
      render(<ToggleGroupItem value='orphan'>Orphan</ToggleGroupItem>),
    ).toThrow('ToggleGroupItem must be used within a ToggleGroup.');

    consoleError.mockRestore();
  });
});
