import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { Spinner } from './Spinner';

describe('Spinner Component', () => {
  it('renders a polite status region with a default label', () => {
    render(<Spinner />);

    const spinner = screen.getByRole('status');
    expect(spinner).toHaveAttribute('aria-live', 'polite');
    expect(spinner).toHaveTextContent('Loading');
  });

  it('keeps the label screen-reader only by default', () => {
    render(<Spinner label='Fetching orders' />);

    expect(screen.getByText('Fetching orders')).toHaveClass('sr-only');
  });

  it('shows the label visibly when showLabel is set', () => {
    render(<Spinner label='Saving' showLabel size='lg' />);

    const label = screen.getByText('Saving');
    expect(label).not.toHaveClass('sr-only');
    expect(label).toHaveClass('text-base');
  });

  it('stacks the label below the indicator with labelPosition bottom', () => {
    render(<Spinner showLabel labelPosition='bottom' />);

    expect(screen.getByRole('status')).toHaveClass('flex-col');
  });

  it('applies variant color classes', () => {
    render(<Spinner variant='danger' />);

    expect(screen.getByRole('status')).toHaveClass('text-danger');
  });

  it('applies inverted variant color classes', () => {
    render(<Spinner variant='success' inverted />);

    expect(screen.getByRole('status')).toHaveClass('text-success-inverted');
  });

  it('renders a spinning ring by default', () => {
    const { container } = render(<Spinner />);

    const indicator = container.querySelector(
      '[data-slot="spinner-indicator"]',
    );
    expect(indicator).toHaveClass('animate-spin', 'rounded-full', 'size-6');
    expect(indicator).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders three staggered dots for the dots appearance', () => {
    const { container } = render(<Spinner appearance='dots' size='sm' />);

    const dots = container.querySelectorAll('[data-slot="spinner-dot"]');
    expect(dots).toHaveLength(3);
    dots.forEach(dot => expect(dot).toHaveClass('animate-spinner-dot'));
    expect(dots[0]).toHaveClass('[animation-delay:-0.32s]');
    expect(
      container.querySelector('[data-slot="spinner-indicator"]'),
    ).not.toHaveClass('animate-spin');
  });

  it('renders a ping ring and core for the pulse appearance', () => {
    const { container } = render(<Spinner appearance='pulse' />);

    const indicator = container.querySelector(
      '[data-slot="spinner-indicator"]',
    );
    expect(indicator?.querySelector('.animate-ping')).toBeTruthy();
    expect(indicator?.children).toHaveLength(2);
  });

  it('exposes the appearance as a data attribute', () => {
    render(<Spinner appearance='pulse' />);

    expect(screen.getByRole('status')).toHaveAttribute(
      'data-appearance',
      'pulse',
    );
  });

  it('drops the status role and label when aria-hidden', () => {
    const { container } = render(<Spinner aria-hidden='true' />);

    expect(screen.queryByRole('status')).toBeNull();
    expect(container.firstChild).not.toHaveAttribute('aria-live');
    expect(screen.queryByText('Loading')).toBeNull();
  });

  it('allows overriding role and aria-live', () => {
    render(<Spinner role='alert' aria-live='assertive' />);

    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'assertive');
  });

  it('merges custom class names on root, indicator, and label', () => {
    const { container } = render(
      <Spinner
        showLabel
        className='m-4'
        indicatorClassName='size-10'
        labelClassName='italic'
      />,
    );

    expect(screen.getByRole('status')).toHaveClass('m-4');
    const indicator = container.querySelector(
      '[data-slot="spinner-indicator"]',
    );
    expect(indicator).toHaveClass('size-10');
    expect(indicator).not.toHaveClass('size-6');
    expect(screen.getByText('Loading')).toHaveClass('italic');
  });

  it('forwards the ref to the root element', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Spinner ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('status'));
  });

  it('passes through native span attributes', () => {
    render(<Spinner data-testid='page-spinner' id='spinner-1' />);

    expect(screen.getByTestId('page-spinner')).toHaveAttribute(
      'id',
      'spinner-1',
    );
  });
});
