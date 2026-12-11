import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { Skeleton } from './Skeleton';

const getSkeleton = (container: HTMLElement) =>
  container.querySelector('[data-slot="skeleton"]');

describe('Skeleton Component', () => {
  it('renders a single text line by default', () => {
    const { container } = render(<Skeleton />);

    const skeleton = getSkeleton(container);
    expect(skeleton).toHaveClass('h-4', 'w-full', 'rounded', 'animate-pulse');
    expect(skeleton).toHaveAttribute('data-appearance', 'text');
  });

  it('is hidden from assistive technology by default', () => {
    const { container } = render(<Skeleton />);

    expect(getSkeleton(container)).toHaveAttribute('aria-hidden', 'true');
  });

  it('allows aria-hidden to be overridden', () => {
    const { container } = render(<Skeleton aria-hidden={false} />);

    expect(getSkeleton(container)).toHaveAttribute('aria-hidden', 'false');
  });

  it.each([
    ['circle', 'sm', ['rounded-full', 'size-8']],
    ['circle', 'lg', ['rounded-full', 'size-12']],
    ['rect', 'md', ['rounded-md', 'h-24', 'w-full']],
    ['text', 'lg', ['rounded', 'h-5']],
  ] as const)(
    'applies %s appearance at %s size',
    (appearance, size, classes) => {
      const { container } = render(
        <Skeleton appearance={appearance} size={size} />,
      );

      expect(getSkeleton(container)).toHaveClass(...classes);
    },
  );

  it('renders multiple lines with a shorter last line', () => {
    const { container } = render(<Skeleton lines={3} />);

    const lines = container.querySelectorAll('[data-slot="skeleton-line"]');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toHaveClass('w-full');
    expect(lines[2]).toHaveClass('w-3/5');
    expect(lines[2]).not.toHaveClass('w-full');
    expect(getSkeleton(container)).toHaveClass('flex-col', 'gap-2');
  });

  it('ignores lines for non-text appearances', () => {
    const { container } = render(<Skeleton appearance='circle' lines={3} />);

    expect(
      container.querySelectorAll('[data-slot="skeleton-line"]'),
    ).toHaveLength(0);
    expect(getSkeleton(container)).toHaveClass('rounded-full');
  });

  it.each([0, -2, Number.NaN])('falls back to one line for lines=%s', lines => {
    const { container } = render(<Skeleton lines={lines} />);

    expect(
      container.querySelectorAll('[data-slot="skeleton-line"]'),
    ).toHaveLength(0);
    expect(getSkeleton(container)).toHaveClass('h-4');
  });

  it('applies the neutral color by default and tints by variant', () => {
    const { container, rerender } = render(<Skeleton />);
    expect(getSkeleton(container)).toHaveClass('bg-default-pressed');

    rerender(<Skeleton variant='primary' />);
    expect(getSkeleton(container)).toHaveClass('bg-primary/15');
  });

  it('applies inverted colors', () => {
    const { container, rerender } = render(<Skeleton inverted />);
    expect(getSkeleton(container)).toHaveClass('bg-default-inverted');

    rerender(<Skeleton variant='info' inverted />);
    expect(getSkeleton(container)).toHaveClass('bg-info-inverted/25');
  });

  it('supports wave and static animations', () => {
    const { container, rerender } = render(<Skeleton animation='wave' />);
    const skeleton = getSkeleton(container);
    expect(skeleton).toHaveClass(
      'overflow-hidden',
      'before:animate-skeleton-wave',
    );
    expect(skeleton).not.toHaveClass('animate-pulse');

    rerender(<Skeleton animation='none' />);
    expect(getSkeleton(container)).not.toHaveClass(
      'animate-pulse',
      'before:animate-skeleton-wave',
    );
  });

  it('applies explicit width and height as inline styles', () => {
    const { container } = render(
      <Skeleton width={120} height='2rem' style={{ opacity: 0.5 }} />,
    );

    expect(getSkeleton(container)).toHaveStyle({
      width: '120px',
      height: '2rem',
      opacity: '0.5',
    });
  });

  it('keeps wrapped children invisible and sizes to them while loading', () => {
    const { container } = render(
      <Skeleton>
        <button type='button'>Upgrade plan</button>
      </Skeleton>,
    );

    const skeleton = getSkeleton(container);
    expect(skeleton).toHaveClass('w-fit', 'h-auto');
    expect(skeleton).not.toHaveClass('w-full', 'h-4');
    expect(
      container.querySelector('[data-slot="skeleton-content"]'),
    ).toHaveClass('invisible');
  });

  it('renders children as they are once loading is false', () => {
    const { container } = render(
      <Skeleton loading={false}>
        <p>Quarterly revenue</p>
      </Skeleton>,
    );

    expect(getSkeleton(container)).toBeNull();
    expect(screen.getByText('Quarterly revenue')).toBeVisible();
  });

  it('merges custom class names', () => {
    const { container } = render(<Skeleton className='w-1/2 rounded-none' />);

    const skeleton = getSkeleton(container);
    expect(skeleton).toHaveClass('w-1/2', 'rounded-none');
    expect(skeleton).not.toHaveClass('w-full', 'rounded');
  });

  it('forwards the ref and native attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Skeleton ref={ref} data-testid='card-skeleton' />);

    expect(ref.current).toBe(screen.getByTestId('card-skeleton'));
  });
});
