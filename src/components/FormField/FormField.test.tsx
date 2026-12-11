import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

import { Input } from '../Input';
import { Rating } from '../Rating';
import { useFormField } from './context';
import { FieldError } from './FieldError';
import { FieldHint } from './FieldHint';
import { FormField } from './FormField';

function CustomControl() {
  const { controlProps, invalid } = useFormField();

  return (
    <div
      {...controlProps}
      role='slider'
      aria-valuenow={3}
      tabIndex={0}
      data-invalid={invalid}
    />
  );
}

describe('FormField Component', () => {
  it('labels a native control', () => {
    render(
      <FormField label='Company name'>
        <input />
      </FormField>,
    );

    expect(screen.getByLabelText('Company name').tagName).toBe('INPUT');
    expect(
      screen.getByRole('textbox', { name: 'Company name' }),
    ).toBeInTheDocument();
  });

  it('describes the control with the hint', () => {
    render(
      <FormField label='Slug' hint='Lowercase letters and dashes only'>
        <input />
      </FormField>,
    );

    const input = screen.getByRole('textbox', { name: 'Slug' });
    expect(input).toHaveAccessibleDescription(
      'Lowercase letters and dashes only',
    );
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(screen.getByText('Lowercase letters and dashes only')).toHaveClass(
      'text-caption',
    );
  });

  it('replaces the hint with the error and marks the control invalid', () => {
    const { container } = render(
      <FormField label='Slug' hint='Lowercase only' error='Slug is taken'>
        <input />
      </FormField>,
    );

    const input = screen.getByRole('textbox', { name: 'Slug' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Slug is taken');
    expect(screen.queryByText('Lowercase only')).toBeNull();
    expect(screen.getByText('Slug is taken')).toHaveClass('text-danger');
    expect(container.firstChild).toHaveAttribute('data-invalid', 'true');
  });

  it('marks the control invalid without a message', () => {
    render(
      <FormField label='Code' invalid>
        <input />
      </FormField>,
    );

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby');
  });

  it('shows a hidden required marker and sets aria-required', () => {
    render(
      <FormField label='Email' required>
        <input />
      </FormField>,
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('aria-required', 'true');
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
  });

  it('passes disabled to the control and dims the label and hint', () => {
    render(
      <FormField label='Region' hint='Set by your admin' disabled>
        <input />
      </FormField>,
    );

    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(screen.getByText('Region')).toHaveClass('text-disabled');
    expect(screen.getByText('Set by your admin')).toHaveClass('text-disabled');
  });

  it('lets an explicit disabled on the control win', () => {
    render(
      <FormField label='Region' disabled>
        <input disabled={false} />
      </FormField>,
    );

    expect(screen.getByRole('textbox')).toBeEnabled();
  });

  it("uses the control's own id and merges its ARIA ids", () => {
    render(
      <>
        <span id='extra-help'>Shown on invoices</span>
        <FormField label='Tax ID' hint='Optional'>
          <input id='tax-id' aria-describedby='extra-help' />
        </FormField>
      </>,
    );

    const input = screen.getByRole('textbox', { name: 'Tax ID' });
    expect(input).toHaveAttribute('id', 'tax-id');
    expect(input).toHaveAttribute('aria-describedby', 'extra-help tax-id-hint');
    expect(input).toHaveAccessibleDescription('Shown on invoices Optional');
  });

  it('applies an explicit id prop to the control', () => {
    render(
      <FormField id='billing-email' label='Billing email'>
        <input />
      </FormField>,
    );

    expect(screen.getByLabelText('Billing email')).toHaveAttribute(
      'id',
      'billing-email',
    );
  });

  it('names a composite control through aria-labelledby', () => {
    render(
      <FormField label='Overall rating' hint='1 is poor, 5 is excellent'>
        <Rating />
      </FormField>,
    );

    const group = screen.getByRole('radiogroup', { name: 'Overall rating' });
    expect(group).toHaveAccessibleDescription('1 is poor, 5 is excellent');
  });

  it('composes with Input and shows its invalid state', () => {
    render(
      <FormField label='Workspace' error='Name is required'>
        <Input />
      </FormField>,
    );

    const input = screen.getByRole('textbox', { name: 'Workspace' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Name is required');
  });

  it('connects custom controls through useFormField', () => {
    render(
      <FormField label='Volume' error='Too loud'>
        <div>
          <CustomControl />
        </div>
      </FormField>,
    );

    const slider = screen.getByRole('slider', { name: 'Volume' });
    expect(slider).toHaveAttribute('aria-invalid', 'true');
    expect(slider).toHaveAttribute('data-invalid', 'true');
    expect(slider).toHaveAccessibleDescription('Too loud');
  });

  it('renders non-element children untouched', () => {
    render(<FormField label='Notes'>Plain text</FormField>);

    expect(screen.getByText('Plain text')).toBeInTheDocument();
  });

  it('applies the size scale to label and text', () => {
    render(
      <FormField label='Name' hint='As on your passport' size='lg'>
        <input />
      </FormField>,
    );

    expect(screen.getByText('Name')).toHaveClass('text-sm');
    expect(screen.getByText('As on your passport')).toHaveClass('text-sm');
  });

  it('throws when useFormField is used outside FormField', () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    expect(() => render(<CustomControl />)).toThrow(
      'useFormField must be used within FormField.',
    );

    consoleError.mockRestore();
  });
});

describe('FieldHint and FieldError', () => {
  it('render standalone helper and error text', () => {
    render(
      <>
        <FieldHint id='pw-hint' size='sm'>
          At least 12 characters
        </FieldHint>
        <FieldError id='pw-error'>Password is too short</FieldError>
      </>,
    );

    expect(screen.getByText('At least 12 characters')).toHaveClass(
      'text-caption',
      'text-xs',
    );
    expect(screen.getByText('At least 12 characters')).toHaveAttribute(
      'id',
      'pw-hint',
    );
    expect(screen.getByText('Password is too short')).toHaveClass(
      'text-danger',
    );
  });

  it('dims a disabled hint', () => {
    render(<FieldHint disabled>Locked</FieldHint>);

    expect(screen.getByText('Locked')).toHaveClass('text-disabled');
  });
});
