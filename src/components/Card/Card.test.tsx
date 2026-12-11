import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

import { Card } from './Card';
import { CardBody } from './CardBody';
import { CardDescription } from './CardDescription';
import { CardFooter } from './CardFooter';
import { CardHeader } from './CardHeader';
import { CardMedia } from './CardMedia';
import { CardTitle } from './CardTitle';

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`);

describe('Card Component', () => {
  it('renders an outline card as a div by default', () => {
    render(<Card data-testid='card'>Content</Card>);

    const card = screen.getByTestId('card');
    expect(card.tagName).toBe('DIV');
    expect(card).toHaveClass(
      'rounded-lg',
      'border',
      'border-default',
      'bg-base',
      'gap-4',
      'py-4',
    );
    expect(card).toHaveAttribute('data-appearance', 'outline');
  });

  it('renders a semantic element through the as prop', () => {
    render(
      <Card as='article' aria-label='Order summary'>
        Content
      </Card>,
    );

    expect(
      screen.getByRole('article', { name: 'Order summary' }),
    ).toBeInTheDocument();
  });

  it.each([
    ['outline', 'default', ['bg-base', 'border-default']],
    ['outline', 'danger', ['bg-base', 'border-danger']],
    ['filled', 'default', ['bg-default-hovered', 'border-transparent']],
    ['filled', 'success', ['bg-success/10', 'border-transparent']],
    ['elevated', 'default', ['bg-base', 'shadow-md', 'border-transparent']],
    ['elevated', 'primary', ['bg-base', 'shadow-md', 'border-primary']],
  ] as const)(
    'applies %s appearance with %s variant',
    (appearance, variant, classes) => {
      render(
        <Card data-testid='card' appearance={appearance} variant={variant} />,
      );

      expect(screen.getByTestId('card')).toHaveClass(...classes);
    },
  );

  it('adds hover and focus styles when interactive', () => {
    render(<Card data-testid='card' interactive />);

    expect(screen.getByTestId('card')).toHaveClass(
      'cursor-pointer',
      'hover:shadow-md',
      'focus-visible:ring-2',
    );
  });

  it('uses a stronger hover shadow for interactive elevated cards', () => {
    render(<Card data-testid='card' appearance='elevated' interactive />);

    expect(screen.getByTestId('card')).toHaveClass('hover:shadow-lg');
  });

  it('works as an interactive link', () => {
    render(
      <Card as='a' href='/orders/42' interactive>
        Order #42
      </Card>,
    );

    expect(screen.getByRole('link', { name: 'Order #42' })).toHaveAttribute(
      'href',
      '/orders/42',
    );
  });

  it('works as an interactive button', () => {
    const onClick = vi.fn();
    render(
      <Card as='button' type='button' interactive onClick={onClick}>
        Choose plan
      </Card>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Choose plan' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('only accepts props of the rendered element', () => {
    // @ts-expect-error `href` is not a valid prop on the default div
    render(<Card href='/orders'>Orders</Card>);

    expect(screen.getByText('Orders').tagName).toBe('DIV');
  });

  it('renders all sections with matching padding for the size', () => {
    const { container } = render(
      <Card size='lg'>
        <CardHeader>
          <CardTitle>Team plan</CardTitle>
          <CardDescription>For growing teams</CardDescription>
        </CardHeader>
        <CardBody>Unlimited projects</CardBody>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );

    expect(slot(container, 'card-header')).toHaveClass('px-6');
    expect(slot(container, 'card-body')).toHaveClass('px-6');
    expect(slot(container, 'card-footer')).toHaveClass('px-6');
    expect(slot(container, 'card-title')).toHaveClass('text-lg');
    expect(container.firstChild).toHaveClass('gap-6', 'py-6');
  });

  it('renders the title as an h3 by default', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Usage</CardTitle>
        </CardHeader>
      </Card>,
    );

    expect(
      screen.getByRole('heading', { level: 3, name: 'Usage' }),
    ).toHaveClass('font-semibold', 'text-base');
  });

  it('lets the title heading level be changed', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle as='h2'>Usage</CardTitle>
        </CardHeader>
      </Card>,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'Usage' }),
    ).toBeInTheDocument();
  });

  it('renders the description in the caption tone', () => {
    render(
      <Card size='sm'>
        <CardHeader>
          <CardDescription>Updated 2 hours ago</CardDescription>
        </CardHeader>
      </Card>,
    );

    expect(screen.getByText('Updated 2 hours ago')).toHaveClass(
      'text-caption',
      'text-xs',
    );
  });

  it('renders a header action only when provided', () => {
    const { container, rerender } = render(
      <Card>
        <CardHeader action={<button type='button'>Edit</button>}>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
      </Card>,
    );

    expect(slot(container, 'card-header-action')).toContainElement(
      screen.getByRole('button', { name: 'Edit' }),
    );

    rerender(
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
      </Card>,
    );

    expect(slot(container, 'card-header-action')).toBeNull();
  });

  it.each([
    [undefined, 'justify-end'],
    ['start', 'justify-start'],
    ['between', 'justify-between'],
  ] as const)('aligns footer content with justify=%s', (justify, expected) => {
    const { container } = render(
      <Card>
        <CardFooter {...(justify ? { justify } : {})}>Actions</CardFooter>
      </Card>,
    );

    expect(slot(container, 'card-footer')).toHaveClass(expected);
  });

  it('bleeds media to the card edges for the current size', () => {
    const { container } = render(
      <Card size='sm'>
        <CardMedia>
          <img src='/cover.png' alt='Cover' />
        </CardMedia>
        <CardBody>Body</CardBody>
      </Card>,
    );

    expect(slot(container, 'card-media')).toHaveClass(
      'first:-mt-3',
      'last:-mb-3',
      'first:rounded-t-[inherit]',
    );
    expect(screen.getByRole('img', { name: 'Cover' })).toBeInTheDocument();
  });

  it('merges custom class names on the root and sections', () => {
    const { container } = render(
      <Card data-testid='card' className='max-w-sm rounded-none'>
        <CardBody className='px-0'>Body</CardBody>
      </Card>,
    );

    const card = screen.getByTestId('card');
    expect(card).toHaveClass('max-w-sm', 'rounded-none');
    expect(card).not.toHaveClass('rounded-lg');
    expect(slot(container, 'card-body')).toHaveClass('px-0');
    expect(slot(container, 'card-body')).not.toHaveClass('px-4');
  });

  it('forwards refs on the root and sections', () => {
    const cardRef = createRef<HTMLDivElement>();
    const titleRef = createRef<HTMLHeadingElement>();
    render(
      <Card ref={cardRef} data-testid='card'>
        <CardHeader>
          <CardTitle ref={titleRef}>Title</CardTitle>
        </CardHeader>
      </Card>,
    );

    expect(cardRef.current).toBe(screen.getByTestId('card'));
    expect(titleRef.current).toBe(screen.getByRole('heading'));
  });

  it('throws when a section is used outside Card', () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    expect(() => render(<CardBody>Orphan</CardBody>)).toThrow(
      'Card compound components must be used within Card.',
    );

    consoleError.mockRestore();
  });
});
