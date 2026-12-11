import { createRef, useCallback, useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Switch } from './Switch';

describe('Switch', () => {
  it('renders a native checkbox with the switch role', () => {
    render(<Switch label='Notifications' />);

    const control = screen.getByRole('switch', { name: 'Notifications' });

    expect(control).toHaveAttribute('type', 'checkbox');
    expect(control).not.toBeChecked();
  });

  it('toggles when the label is clicked and reports the new state', () => {
    const handleChange = vi.fn();
    const handleCheckedChange = vi.fn();

    render(
      <Switch
        label='Notifications'
        onChange={handleChange}
        onCheckedChange={handleCheckedChange}
      />,
    );

    fireEvent.click(screen.getByText('Notifications'));

    expect(screen.getByRole('switch')).toBeChecked();
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleCheckedChange).toHaveBeenCalledWith(true);
  });

  it('supports defaultChecked', () => {
    render(<Switch defaultChecked label='Wi-Fi' />);

    expect(screen.getByRole('switch', { checked: true })).toBeInTheDocument();
  });

  it('supports a controlled checked state', () => {
    function ControlledSwitch() {
      const [checked, setChecked] = useState(false);
      const handleCheckedChange = useCallback(
        (next: boolean) => setChecked(next),
        [],
      );

      return (
        <>
          <Switch
            checked={checked}
            label='Dark mode'
            onCheckedChange={handleCheckedChange}
          />
          <output>{checked ? 'on' : 'off'}</output>
        </>
      );
    }

    render(<ControlledSwitch />);
    fireEvent.click(screen.getByRole('switch'));

    expect(screen.getByRole('status')).toHaveTextContent('on');
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('links the description and marks errors invalid', () => {
    const { rerender } = render(
      <Switch description='Sends a weekly summary' label='Digest' />,
    );

    expect(screen.getByRole('switch')).toHaveAccessibleDescription(
      'Sends a weekly summary',
    );

    rerender(
      <Switch
        description='Sends a weekly summary'
        error='Accept the terms first'
        label='Digest'
      />,
    );

    const control = screen.getByRole('switch');

    expect(control).toHaveAttribute('aria-invalid', 'true');
    expect(control).toHaveAccessibleDescription('Accept the terms first');
    expect(control).toHaveAttribute(
      'aria-errormessage',
      screen.getByText('Accept the terms first').id,
    );
  });

  it('falls back to the description when error is empty', () => {
    render(<Switch description='Helpful copy' error='' label='Digest' />);

    expect(screen.getByRole('switch')).toHaveAccessibleDescription(
      'Helpful copy',
    );
    expect(screen.getByRole('switch')).not.toHaveAttribute('aria-invalid');
  });

  it('merges an external aria-describedby', () => {
    render(
      <>
        <span id='external'>External</span>
        <Switch aria-describedby='external' description='Inner' label='X' />
      </>,
    );

    expect(screen.getByRole('switch')).toHaveAccessibleDescription(
      'External Inner',
    );
  });

  it('does not toggle while loading but stays focusable', () => {
    const handleCheckedChange = vi.fn();

    render(
      <Switch label='Sync' loading onCheckedChange={handleCheckedChange} />,
    );

    const control = screen.getByRole('switch');

    fireEvent.click(control);

    expect(control).not.toBeChecked();
    expect(handleCheckedChange).not.toHaveBeenCalled();
    expect(control).toHaveAttribute('aria-busy', 'true');
    expect(control).toBeEnabled();
  });

  it('does not toggle when disabled', () => {
    render(<Switch disabled label='Locked' />);

    const control = screen.getByRole('switch');

    fireEvent.click(screen.getByText('Locked'));

    expect(control).toBeDisabled();
    expect(control).not.toBeChecked();
  });

  it('puts the label first with labelPosition="start"', () => {
    const { container } = render(
      <Switch label='Airplane mode' labelPosition='start' />,
    );

    const root = container.querySelector('label') as HTMLLabelElement;

    expect(root.firstElementChild).toHaveTextContent('Airplane mode');
    expect(root.lastElementChild?.querySelector('input')).toBe(
      screen.getByRole('switch'),
    );
  });

  it('renders thumb icons with showIcons', () => {
    const { container } = render(<Switch label='Icons' showIcons />);

    expect(container.querySelectorAll('svg')).toHaveLength(2);
  });

  it('shows the required marker and sets required', () => {
    render(<Switch label='Terms' required />);

    expect(screen.getByRole('switch')).toBeRequired();
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
  });

  it('submits with a form like a checkbox', () => {
    const { container } = render(
      <form>
        <Switch defaultChecked label='Newsletter' name='newsletter' />
      </form>,
    );

    const data = new FormData(
      container.querySelector('form') as HTMLFormElement,
    );

    expect(data.get('newsletter')).toBe('on');
  });

  it('forwards the ref to the input', () => {
    const ref = createRef<HTMLInputElement>();

    render(<Switch label='Ref' ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('switch'));
  });
});
