import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Flex } from './Flex';

describe('Flex', () => {
  it('renders a flex row by default', () => {
    render(<Flex data-testid='flex'>Content</Flex>);

    const flex = screen.getByTestId('flex');

    expect(flex).toHaveClass('flex');
    expect(flex.className).not.toMatch(/flex-col/);
    expect(flex).not.toHaveAttribute('style');
  });

  it('switches direction per breakpoint', () => {
    render(
      <Flex data-testid='flex' direction={{ base: 'column', md: 'row' }}>
        Content
      </Flex>,
    );

    expect(screen.getByTestId('flex')).toHaveClass('flex-col', 'md:flex-row');
  });

  it('applies gap, alignment, justification and wrapping', () => {
    render(
      <Flex
        align='center'
        data-testid='flex'
        gap={{ base: 2, lg: 6 }}
        gapY={1}
        justify='between'
        wrap='wrap'
      >
        Content
      </Flex>,
    );

    const flex = screen.getByTestId('flex');

    expect(flex).toHaveClass(
      'items-center',
      'justify-between',
      'flex-wrap',
      'gap-(--layout-gap)',
      'lg:gap-(--layout-gap-lg)',
      'gap-y-(--layout-row-gap)',
    );
    expect(flex.style.getPropertyValue('--layout-gap-lg')).toBe(
      'calc(var(--spacing) * 6)',
    );
  });

  it('renders inline-flex', () => {
    render(<Flex data-testid='flex' inline />);

    const flex = screen.getByTestId('flex');

    expect(flex).toHaveClass('inline-flex');
    expect(flex).not.toHaveClass('flex');
  });

  it('lets className override layout classes', () => {
    render(<Flex className='gap-2' data-testid='flex' gap={6} />);

    const flex = screen.getByTestId('flex');

    expect(flex).toHaveClass('gap-2');
    expect(flex).not.toHaveClass('gap-(--layout-gap)');
  });

  it('renders another element with its props and forwards the ref', () => {
    const ref = createRef<HTMLElement>();

    render(
      <Flex aria-label='Main' as='nav' ref={ref}>
        Links
      </Flex>,
    );

    expect(screen.getByRole('navigation', { name: 'Main' })).toBe(ref.current);
  });
});
