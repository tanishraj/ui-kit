import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

import { Checkbox } from './Checkbox';

describe('Checkbox Component', () => {
  it('renders a labelled checkbox', () => {
    render(<Checkbox label='Accept terms' />);

    expect(
      screen.getByRole('checkbox', { name: /accept terms/i }),
    ).toBeInTheDocument();
  });

  it('supports checked state', () => {
    render(<Checkbox label='Receive updates' defaultChecked />);

    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('calls onChange when toggled', () => {
    const handleChange = vi.fn();

    render(<Checkbox label='Notify me' onChange={handleChange} />);
    fireEvent.click(screen.getByRole('checkbox', { name: /notify me/i }));

    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('supports disabled state', () => {
    render(<Checkbox label='Disabled checkbox' disabled />);

    expect(screen.getByRole('checkbox')).toBeDisabled();
  });

  it('uses square shape by default', () => {
    render(<Checkbox label='Square checkbox' />);

    expect(screen.getByRole('checkbox').nextElementSibling).toHaveClass(
      'rounded',
    );
  });

  it('supports circle shape', () => {
    render(<Checkbox label='Circle checkbox' shape='circle' />);

    expect(screen.getByRole('checkbox').nextElementSibling).toHaveClass(
      'rounded-full',
    );
  });

  it('sets the native indeterminate property', () => {
    render(<Checkbox label='Mixed selection' indeterminate />);

    expect(screen.getByRole('checkbox')).toHaveProperty('indeterminate', true);
  });

  it('marks the input invalid when error text is provided', () => {
    render(<Checkbox label='Required field' error='This field is required' />);

    expect(screen.getByRole('checkbox')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    expect(screen.getByRole('checkbox')).toHaveAttribute(
      'aria-errormessage',
      expect.stringMatching(/description$/),
    );
    expect(screen.getByText('This field is required')).toBeInTheDocument();
  });

  it('renders required marker outside the accessible label', () => {
    render(<Checkbox label='Checkbox' required />);

    expect(
      screen.getByRole('checkbox', { name: /^checkbox$/i }),
    ).toBeInTheDocument();
  });

  it('associates description text with the input', () => {
    render(
      <Checkbox
        label='Newsletter'
        description='You can unsubscribe at any time.'
      />,
    );

    const checkbox = screen.getByRole('checkbox', { name: /newsletter/i });
    const description = screen.getByText(/unsubscribe at any time/i);

    expect(checkbox).toHaveAttribute('aria-describedby', description.id);
  });

  it('centers the checkbox control when there is no helper text', () => {
    render(<Checkbox label='Centered checkbox' />);

    const checkbox = screen.getByRole('checkbox', {
      name: /centered checkbox/i,
    });

    expect(checkbox.parentElement?.parentElement).toHaveClass('items-center');
    expect(checkbox.nextElementSibling).toHaveClass('self-center');
    expect(checkbox.nextElementSibling).not.toHaveClass('mt-0.5');
  });
});

describe('Checkbox empty error', () => {
  it('falls back to the description when error is an empty string', () => {
    render(<Checkbox description='Helpful copy' error='' label='Newsletter' />);

    const checkbox = screen.getByRole('checkbox', { name: /newsletter/i });
    const description = screen.getByText('Helpful copy');

    expect(checkbox).toHaveAttribute('aria-describedby', description.id);
    expect(checkbox).not.toHaveAttribute('aria-invalid', 'true');
  });
});
