import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Divider } from '../Divider';
import { Stack } from './Stack';

describe('Stack', () => {
  it('renders a column with the default gap', () => {
    render(<Stack data-testid='stack'>Content</Stack>);

    const stack = screen.getByTestId('stack');

    expect(stack).toHaveClass('flex', 'flex-col', 'gap-(--layout-gap)');
    expect(stack.style.getPropertyValue('--layout-gap')).toBe(
      'calc(var(--spacing) * 4)',
    );
  });

  it('keeps column and the default gap below the first breakpoint given', () => {
    render(
      <Stack data-testid='stack' direction={{ md: 'row' }} gap={{ md: 8 }}>
        Content
      </Stack>,
    );

    const stack = screen.getByTestId('stack');

    expect(stack).toHaveClass('flex-col', 'md:flex-row');
    expect(stack.style.getPropertyValue('--layout-gap')).toBe(
      'calc(var(--spacing) * 4)',
    );
    expect(stack.style.getPropertyValue('--layout-gap-md')).toBe(
      'calc(var(--spacing) * 8)',
    );
  });

  it('accepts gap={0}', () => {
    render(<Stack data-testid='stack' gap={0} />);

    expect(
      screen.getByTestId('stack').style.getPropertyValue('--layout-gap'),
    ).toBe('calc(var(--spacing) * 0)');
  });

  it('puts the divider between children only', () => {
    render(
      <Stack data-testid='stack' divider={<Divider data-testid='divider' />}>
        <span>One</span>
        {null}
        <span>Two</span>
        {false}
        <span>Three</span>
      </Stack>,
    );

    const stack = screen.getByTestId('stack');

    expect(screen.getAllByTestId('divider')).toHaveLength(2);
    expect(Array.from(stack.children).map(child => child.textContent)).toEqual([
      'One',
      '',
      'Two',
      '',
      'Three',
    ]);
  });

  it('accepts a non-element divider', () => {
    render(
      <Stack data-testid='stack' direction='row' divider='·'>
        <span>A</span>
        <span>B</span>
      </Stack>,
    );

    expect(screen.getByTestId('stack')).toHaveTextContent('A·B');
  });

  it('renders as a list', () => {
    render(
      <Stack as='ul'>
        <li>One</li>
        <li>Two</li>
      </Stack>,
    );

    expect(screen.getByRole('list')).toHaveClass('flex-col');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});
