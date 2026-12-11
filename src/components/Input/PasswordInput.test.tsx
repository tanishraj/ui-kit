import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

import { PasswordInput } from './PasswordInput';

const getPasswordField = () => screen.getByLabelText('Password');

describe('PasswordInput Component', () => {
  it('hides the password by default with a show toggle', () => {
    render(<PasswordInput label='Password' />);

    expect(getPasswordField()).toHaveAttribute('type', 'password');
    expect(
      screen.getByRole('button', { name: 'Show password' }),
    ).toBeInTheDocument();
  });

  it('reveals and hides the password when the toggle is clicked', () => {
    const onVisibleChange = vi.fn();
    render(
      <PasswordInput label='Password' onVisibleChange={onVisibleChange} />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(getPasswordField()).toHaveAttribute('type', 'text');
    expect(
      screen.getByRole('button', { name: 'Hide password' }),
    ).toBeInTheDocument();
    expect(onVisibleChange).toHaveBeenLastCalledWith(true);

    fireEvent.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(getPasswordField()).toHaveAttribute('type', 'password');
    expect(onVisibleChange).toHaveBeenLastCalledWith(false);
  });

  it('announces visibility changes but not on mount', () => {
    const { container } = render(<PasswordInput label='Password' />);
    const liveRegion = container.querySelector('[aria-live="polite"]');

    expect(liveRegion).toHaveTextContent('');

    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(liveRegion).toHaveTextContent('Password shown');

    fireEvent.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(liveRegion).toHaveTextContent('Password hidden');
  });

  it('keeps focus in the field when the toggle is pressed', () => {
    render(<PasswordInput label='Password' />);
    const field = getPasswordField();
    field.focus();

    const notPrevented = fireEvent.mouseDown(
      screen.getByRole('button', { name: 'Show password' }),
    );

    expect(notPrevented).toBe(false);
    expect(field).toHaveFocus();
  });

  it('starts visible with defaultVisible', () => {
    render(<PasswordInput label='Password' defaultVisible />);

    expect(getPasswordField()).toHaveAttribute('type', 'text');
  });

  it('follows the visible prop when controlled', () => {
    const onVisibleChange = vi.fn();
    const { rerender } = render(
      <PasswordInput
        label='Password'
        visible={false}
        onVisibleChange={onVisibleChange}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(onVisibleChange).toHaveBeenCalledWith(true);
    expect(getPasswordField()).toHaveAttribute('type', 'password');

    rerender(
      <PasswordInput
        label='Password'
        visible
        onVisibleChange={onVisibleChange}
      />,
    );
    expect(getPasswordField()).toHaveAttribute('type', 'text');
  });

  it('works with external state', () => {
    function Example() {
      const [visible, setVisible] = useState(false);

      return (
        <>
          <PasswordInput
            label='Password'
            visible={visible}
            onVisibleChange={setVisible}
          />
          <output>{visible ? 'shown' : 'hidden'}</output>
        </>
      );
    }

    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));

    expect(getPasswordField()).toHaveAttribute('type', 'text');
    expect(screen.getByText('shown')).toBeInTheDocument();
  });

  it('renders the icon without a toggle when disabled', () => {
    const { container } = render(<PasswordInput label='Password' disabled />);

    expect(getPasswordField()).toBeDisabled();
    expect(screen.queryByRole('button')).toBeNull();
    expect(container.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
  });

  it('turns off autocomplete helpers that would leak a revealed password', () => {
    render(<PasswordInput label='Password' />);

    const field = getPasswordField();
    expect(field).toHaveAttribute('autocomplete', 'current-password');
    expect(field).toHaveAttribute('autocapitalize', 'none');
    expect(field).toHaveAttribute('autocorrect', 'off');
    expect(field).toHaveAttribute('spellcheck', 'false');
  });

  it('allows autoComplete to be overridden for new passwords', () => {
    render(<PasswordInput label='Password' autoComplete='new-password' />);

    expect(getPasswordField()).toHaveAttribute('autocomplete', 'new-password');
  });

  it('supports custom toggle labels and messages', () => {
    const { container } = render(
      <PasswordInput
        label='Password'
        showPasswordLabel='Afficher'
        hidePasswordLabel='Masquer'
        shownMessage='Mot de passe affiché'
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Afficher' }));

    expect(screen.getByRole('button', { name: 'Masquer' })).toBeInTheDocument();
    expect(container.querySelector('[aria-live="polite"]')).toHaveTextContent(
      'Mot de passe affiché',
    );
  });

  it('passes Input props such as caption, error and size through', () => {
    render(
      <PasswordInput
        label='Password'
        caption='At least 12 characters'
        error='Password is too short'
        size='lg'
        required
      />,
    );

    // The required marker adds an asterisk to the label's text content.
    const field = screen.getByLabelText(/^Password/);
    expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(field).toHaveAccessibleDescription('Password is too short');
    expect(field).toBeRequired();
  });

  it('forwards the ref to the input element', () => {
    const ref = createRef<HTMLInputElement>();
    render(<PasswordInput label='Password' ref={ref} />);

    expect(ref.current).toBe(getPasswordField());
  });
});
