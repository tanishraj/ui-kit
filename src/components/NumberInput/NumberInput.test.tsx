import { createRef, useCallback, useState } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { NumberInput } from './NumberInput';

const getSpinbutton = () => screen.getByRole('spinbutton');

const typeAndBlur = (text: string) => {
  const input = getSpinbutton();

  fireEvent.focus(input);
  fireEvent.change(input, { target: { value: text } });
  fireEvent.blur(input);
};

describe('NumberInput', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders a labelled spinbutton with value and bounds', () => {
    render(
      <NumberInput
        defaultValue={5}
        label='Quantity'
        locale='en-US'
        max={10}
        min={0}
      />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Quantity' });

    expect(input).toHaveValue('5');
    expect(input).toHaveAttribute('aria-valuenow', '5');
    expect(input).toHaveAttribute('aria-valuemin', '0');
    expect(input).toHaveAttribute('aria-valuemax', '10');
    expect(input).toHaveAttribute('inputmode', 'numeric');
  });

  it('commits typed text on blur, formatted and reported', () => {
    const handleValueChange = vi.fn();

    render(
      <NumberInput
        label='Amount'
        locale='en-US'
        onValueChange={handleValueChange}
      />,
    );

    typeAndBlur('1234.5');

    expect(getSpinbutton()).toHaveValue('1,234.5');
    expect(handleValueChange).toHaveBeenCalledWith(1234.5);
  });

  it('reverts text that is not a number', () => {
    const handleValueChange = vi.fn();

    render(
      <NumberInput
        defaultValue={3}
        label='Amount'
        locale='en-US'
        onValueChange={handleValueChange}
      />,
    );

    typeAndBlur('abc');

    expect(getSpinbutton()).toHaveValue('3');
    expect(handleValueChange).not.toHaveBeenCalled();
  });

  it('commits empty text as null', () => {
    const handleValueChange = vi.fn();

    render(
      <NumberInput
        defaultValue={3}
        label='Amount'
        locale='en-US'
        onValueChange={handleValueChange}
      />,
    );

    typeAndBlur('');

    expect(handleValueChange).toHaveBeenCalledWith(null);
    expect(getSpinbutton()).not.toHaveAttribute('aria-valuenow');
  });

  it('clamps committed values to min and max', () => {
    render(<NumberInput label='Amount' locale='en-US' max={10} min={0} />);

    typeAndBlur('50');
    expect(getSpinbutton()).toHaveValue('10');

    typeAndBlur('-5');
    expect(getSpinbutton()).toHaveValue('0');
  });

  it('commits on Enter and reverts on Escape', () => {
    render(<NumberInput defaultValue={1} label='Amount' locale='en-US' />);

    const input = getSpinbutton();

    fireEvent.change(input, { target: { value: '7' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(input).toHaveAttribute('aria-valuenow', '7');

    fireEvent.change(input, { target: { value: '9' } });
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(input).toHaveValue('7');
  });

  it('steps with the arrow keys, Page keys and Shift', () => {
    render(
      <NumberInput
        defaultValue={10}
        label='Amount'
        largeStep={5}
        locale='en-US'
      />,
    );

    const input = getSpinbutton();

    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(input).toHaveValue('11');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input).toHaveValue('10');
    fireEvent.keyDown(input, { key: 'PageUp' });
    expect(input).toHaveValue('15');
    fireEvent.keyDown(input, { key: 'ArrowDown', shiftKey: true });
    expect(input).toHaveValue('10');
  });

  it('moves Page Up by largeStep from an off-grid value', () => {
    render(
      <NumberInput
        defaultValue={1234}
        label='Amount'
        largeStep={5}
        locale='en-US'
        step={0.5}
      />,
    );

    fireEvent.keyDown(getSpinbutton(), { key: 'PageUp' });

    expect(getSpinbutton()).toHaveAttribute('aria-valuenow', '1239');
  });

  it('steps from the text being typed', () => {
    render(<NumberInput defaultValue={1} label='Amount' locale='en-US' />);

    const input = getSpinbutton();

    fireEvent.change(input, { target: { value: '41' } });
    fireEvent.keyDown(input, { key: 'ArrowUp' });

    expect(input).toHaveValue('42');
  });

  it('jumps to min and max with Home and End', () => {
    render(
      <NumberInput
        defaultValue={5}
        label='Amount'
        locale='en-US'
        max={9}
        min={2}
      />,
    );

    const input = getSpinbutton();

    fireEvent.keyDown(input, { key: 'Home' });
    expect(input).toHaveValue('2');
    fireEvent.keyDown(input, { key: 'End' });
    expect(input).toHaveValue('9');
  });

  it('steps with decimal steps without floating-point noise', () => {
    render(
      <NumberInput
        defaultValue={0.1}
        label='Amount'
        locale='en-US'
        step={0.2}
      />,
    );

    fireEvent.keyDown(getSpinbutton(), { key: 'ArrowUp' });

    expect(getSpinbutton()).toHaveAttribute('aria-valuenow', '0.2');
  });

  it('steps with the stepper buttons and disables them at the bounds', () => {
    render(
      <NumberInput
        defaultValue={1}
        label='Amount'
        locale='en-US'
        max={2}
        min={0}
      />,
    );

    const increase = screen.getByRole('button', { name: 'Increase' });
    const decrease = screen.getByRole('button', { name: 'Decrease' });

    fireEvent.pointerDown(increase);
    fireEvent.pointerUp(window);

    expect(getSpinbutton()).toHaveValue('2');
    expect(increase).toBeDisabled();
    expect(decrease).toBeEnabled();
    expect(increase).toHaveAttribute('tabindex', '-1');
    expect(increase).toHaveAttribute('aria-controls', getSpinbutton().id);
  });

  it('keeps focus in the input when a stepper is pressed', () => {
    render(<NumberInput defaultValue={1} label='Amount' locale='en-US' />);

    const increase = screen.getByRole('button', { name: 'Increase' });
    const pointerDown = fireEvent.pointerDown(increase);
    fireEvent.pointerUp(window);

    expect(pointerDown).toBe(false);
    expect(getSpinbutton()).toHaveFocus();
  });

  it('repeats while a stepper is held and stops on release', () => {
    vi.useFakeTimers();
    render(<NumberInput defaultValue={0} label='Amount' locale='en-US' />);

    fireEvent.pointerDown(screen.getByRole('button', { name: 'Increase' }));
    expect(getSpinbutton()).toHaveValue('1');

    // One act per tick, so React renders between ticks as it does in a browser.
    [400, 60, 60].forEach(delay => {
      act(() => {
        vi.advanceTimersByTime(delay);
      });
    });
    expect(getSpinbutton()).toHaveValue('4');

    fireEvent.pointerUp(window);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(getSpinbutton()).toHaveValue('4');
  });

  it('steps once on a click without a pointer down (screen readers)', () => {
    render(<NumberInput defaultValue={1} label='Amount' locale='en-US' />);

    fireEvent.click(screen.getByRole('button', { name: 'Decrease' }), {
      detail: 0,
    });

    expect(getSpinbutton()).toHaveValue('0');
  });

  it('renders split controls on either side', () => {
    render(<NumberInput controls='split' label='Amount' />);

    const [decrease, increase] = screen.getAllByRole('button');

    expect(decrease).toHaveAccessibleName('Decrease');
    expect(increase).toHaveAccessibleName('Increase');
  });

  it('renders no buttons with controls="none"', () => {
    render(<NumberInput controls='none' label='Amount' />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('does not step when disabled or read-only', () => {
    const { rerender } = render(
      <NumberInput defaultValue={1} disabled label='Amount' locale='en-US' />,
    );

    expect(screen.getByRole('button', { name: 'Increase' })).toBeDisabled();

    rerender(
      <NumberInput defaultValue={1} label='Amount' locale='en-US' readOnly />,
    );
    fireEvent.keyDown(getSpinbutton(), { key: 'ArrowUp' });

    expect(getSpinbutton()).toHaveValue('1');
    expect(screen.getByRole('button', { name: 'Increase' })).toBeDisabled();
  });

  it('formats with formatOptions and rounds to what is shown', () => {
    const handleValueChange = vi.fn();

    render(
      <NumberInput
        formatOptions={{ style: 'currency', currency: 'USD' }}
        label='Price'
        locale='en-US'
        onValueChange={handleValueChange}
      />,
    );

    typeAndBlur('$1,234.567');

    expect(getSpinbutton()).toHaveValue('$1,234.57');
    expect(handleValueChange).toHaveBeenCalledWith(1234.57);
  });

  it('supports a controlled value', () => {
    function ControlledNumberInput() {
      const [value, setValue] = useState<number | null>(5);
      const handleValueChange = useCallback(
        (next: number | null) => setValue(next),
        [],
      );

      return (
        <>
          <NumberInput
            label='Amount'
            locale='en-US'
            onValueChange={handleValueChange}
            value={value}
          />
          <output>{String(value)}</output>
        </>
      );
    }

    render(<ControlledNumberInput />);
    fireEvent.keyDown(getSpinbutton(), { key: 'ArrowUp' });

    expect(screen.getByRole('status')).toHaveTextContent('6');
    expect(getSpinbutton()).toHaveValue('6');
  });

  it('ignores steps a controlled parent does not accept', () => {
    render(<NumberInput label='Amount' locale='en-US' value={5} />);

    fireEvent.keyDown(getSpinbutton(), { key: 'ArrowUp' });

    expect(getSpinbutton()).toHaveValue('5');
  });

  it('submits the raw number through a hidden input', () => {
    const { container } = render(
      <NumberInput
        defaultValue={1234.5}
        label='Amount'
        locale='en-US'
        name='amount'
      />,
    );

    const hidden = container.querySelector('input[type="hidden"]');

    expect(hidden).toHaveAttribute('name', 'amount');
    expect(hidden).toHaveValue('1234.5');
    expect(getSpinbutton()).not.toHaveAttribute('name');
  });

  it('links helper text and marks errors invalid', () => {
    render(<NumberInput error='Too many' label='Amount' />);

    const input = getSpinbutton();

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute(
      'aria-describedby',
      screen.getByText('Too many').id,
    );
  });

  it('lets negative values use a full keyboard on mobile', () => {
    render(<NumberInput label='Offset' min={-10} />);

    expect(getSpinbutton()).toHaveAttribute('inputmode', 'text');
  });

  it('forwards the ref to the input', () => {
    const ref = createRef<HTMLInputElement>();

    render(<NumberInput label='Amount' ref={ref} />);

    expect(ref.current).toBe(getSpinbutton());
  });
});
