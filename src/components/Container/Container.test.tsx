import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Container } from './Container';

describe('Container', () => {
  it('centres content at the lg width with a responsive gutter', () => {
    render(<Container data-testid='container' />);

    expect(screen.getByTestId('container')).toHaveClass(
      'mx-auto',
      'w-full',
      'max-w-(--breakpoint-lg)',
      'px-4',
      'sm:px-6',
      'lg:px-8',
    );
  });

  it('applies the size', () => {
    render(<Container data-testid='container' size='prose' />);

    expect(screen.getByTestId('container')).toHaveClass('max-w-prose');
  });

  it('drops the gutter when gutter is false', () => {
    render(<Container data-testid='container' gutter={false} />);

    expect(screen.getByTestId('container').className).not.toMatch(/px-/);
  });

  it('replaces the gutter with paddingX', () => {
    render(
      <Container data-testid='container' paddingX={{ base: 2, xl: 12 }} />,
    );

    const container = screen.getByTestId('container');

    expect(container).not.toHaveClass('px-4', 'sm:px-6', 'lg:px-8');
    expect(container).toHaveClass(
      'px-(--layout-padding-x)',
      'xl:px-(--layout-padding-x-xl)',
    );
  });

  it('keeps the gutter with paddingY only', () => {
    render(<Container data-testid='container' paddingY={8} />);

    expect(screen.getByTestId('container')).toHaveClass(
      'px-4',
      'py-(--layout-padding-y)',
    );
  });

  it('renders as main', () => {
    render(<Container as='main'>Content</Container>);

    expect(screen.getByRole('main')).toHaveTextContent('Content');
  });
});
