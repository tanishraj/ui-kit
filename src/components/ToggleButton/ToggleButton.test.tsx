import { Bold } from 'lucide-react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ToggleButton } from './ToggleButton';

const preventDefault = (event: { preventDefault: () => void }) =>
  event.preventDefault();

function ControlledToggle() {
  const [pressed, setPressed] = useState(false);

  return (
    <>
      <ToggleButton onPressedChange={setPressed} pressed={pressed}>
        Mute
      </ToggleButton>
      <output>{pressed ? 'muted' : 'live'}</output>
    </>
  );
}

describe('ToggleButton', () => {
  it('toggles aria-pressed and data-state when clicked', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();

    render(<ToggleButton onPressedChange={onPressedChange}>Bold</ToggleButton>);

    const button = screen.getByRole('button', { name: 'Bold' });

    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveAttribute('data-state', 'off');

    await user.click(button);

    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveAttribute('data-state', 'on');
    expect(onPressedChange).toHaveBeenLastCalledWith(true);

    await user.click(button);

    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(onPressedChange).toHaveBeenLastCalledWith(false);
  });

  it('starts pressed with defaultPressed', () => {
    render(<ToggleButton defaultPressed>Bold</ToggleButton>);

    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('toggles with Space and Enter', async () => {
    const user = userEvent.setup();

    render(<ToggleButton>Bold</ToggleButton>);

    const button = screen.getByRole('button', { name: 'Bold' });

    await user.tab();
    await user.keyboard(' ');
    expect(button).toHaveAttribute('aria-pressed', 'true');

    await user.keyboard('{Enter}');
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('follows the pressed prop when controlled', async () => {
    const user = userEvent.setup();

    render(<ControlledToggle />);

    await user.click(screen.getByRole('button', { name: 'Mute' }));

    expect(screen.getByRole('button', { name: 'Mute' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText('muted')).toBeInTheDocument();
  });

  it('does not change when the controlled value is not updated', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();

    render(
      <ToggleButton onPressedChange={onPressedChange} pressed={false}>
        Bold
      </ToggleButton>,
    );

    const button = screen.getByRole('button', { name: 'Bold' });

    await user.click(button);

    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('does not toggle when onClick prevents default', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();

    render(
      <ToggleButton onClick={preventDefault} onPressedChange={onPressedChange}>
        Bold
      </ToggleButton>,
    );

    const button = screen.getByRole('button', { name: 'Bold' });

    await user.click(button);

    expect(onPressedChange).not.toHaveBeenCalled();
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('does not toggle when disabled', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();

    render(
      <ToggleButton disabled onPressedChange={onPressedChange}>
        Bold
      </ToggleButton>,
    );

    await user.click(screen.getByRole('button', { name: 'Bold' }));

    expect(onPressedChange).not.toHaveBeenCalled();
  });

  it('keeps unpressed toggles neutral and colours the pressed state', () => {
    render(
      <>
        <ToggleButton variant='primary'>Off</ToggleButton>
        <ToggleButton defaultPressed variant='primary'>
          On
        </ToggleButton>
      </>,
    );

    const off = screen.getByRole('button', { name: 'Off' });
    const on = screen.getByRole('button', { name: 'On' });

    expect(off).toHaveClass('text-default', 'bg-transparent');
    expect(on).toHaveClass('text-primary', 'bg-primary-inverted');
    expect(on).not.toHaveClass('bg-transparent', 'text-default');
  });

  it('supports an icon-only toggle with an accessible name', () => {
    render(<ToggleButton aria-label='Bold' leadingIcon={Bold} />);

    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });
});
