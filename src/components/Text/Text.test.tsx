import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { Text } from './Text';

describe('Text Component', () => {
  it('renders text as a span by default', () => {
    render(<Text>Body text</Text>);

    const text = screen.getByText('Body text');

    expect(text.tagName).toBe('SPAN');
    expect(text).toHaveClass('text-base', 'font-regular', 'text-default');
  });

  it('supports semantic elements through the as prop', () => {
    render(<Text as='p'>Paragraph text</Text>);

    const text = screen.getByText('Paragraph text');

    expect(text.tagName).toBe('P');
  });

  it('applies size, weight, tone, alignment, and transform variants', () => {
    render(
      <Text
        align='center'
        size='2xl'
        tone='primary'
        transform='uppercase'
        weight='bold'
      >
        Styled text
      </Text>,
    );

    expect(screen.getByText('Styled text')).toHaveClass(
      'text-2xl',
      'font-bold',
      'text-primary',
      'text-center',
      'uppercase',
    );
  });

  it('supports italic and truncation styles', () => {
    render(
      <Text italic truncate>
        Truncated text
      </Text>,
    );

    expect(screen.getByText('Truncated text')).toHaveClass(
      'italic',
      'truncate',
    );
  });

  it.each([
    ['h1', 'text-4xl', 'font-bold'],
    ['h2', 'text-3xl', 'font-semibold'],
    ['h3', 'text-2xl', 'font-semibold'],
    ['h4', 'text-xl', 'font-semibold'],
    ['h5', 'text-lg', 'font-medium'],
    ['h6', 'text-base', 'font-medium'],
  ] as const)(
    'applies the default heading scale for %s',
    (element, sizeClass, weightClass) => {
      render(<Text as={element}>Section title</Text>);

      const heading = screen.getByRole('heading', {
        level: Number(element.slice(1)),
        name: 'Section title',
      });

      expect(heading).toHaveClass(sizeClass, weightClass);
    },
  );

  it('lets explicit size and weight override heading defaults', () => {
    render(
      <Text as='h2' size='lg' weight='regular'>
        Compact section
      </Text>,
    );

    const heading = screen.getByRole('heading', { level: 2 });

    expect(heading).toHaveClass('text-lg', 'font-regular');
    expect(heading).not.toHaveClass('text-3xl', 'font-semibold');
  });

  it('keeps heading defaults for the prop that is not overridden', () => {
    render(
      <Text as='h1' tone='primary' weight='medium'>
        Welcome back
      </Text>,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveClass(
      'text-4xl',
      'font-medium',
      'text-primary',
    );
  });

  it('keeps body defaults for non-heading elements', () => {
    render(<Text as='p'>Paragraph text</Text>);

    expect(screen.getByText('Paragraph text')).toHaveClass(
      'text-base',
      'font-regular',
    );
  });

  it('merges custom class names', () => {
    render(<Text className='tracking-wide'>Custom text</Text>);

    expect(screen.getByText('Custom text')).toHaveClass('tracking-wide');
  });
});
