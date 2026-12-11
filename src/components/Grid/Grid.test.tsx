import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Grid } from './Grid';
import { GridItem } from './GridItem';

describe('Grid', () => {
  it('renders a grid with no column template by default', () => {
    render(<Grid data-testid='grid' />);

    const grid = screen.getByTestId('grid');

    expect(grid).toHaveClass('grid');
    expect(grid).not.toHaveAttribute('style');
  });

  it('sets equal columns per breakpoint', () => {
    render(<Grid columns={{ base: 1, md: 3 }} data-testid='grid' />);

    const grid = screen.getByTestId('grid');

    expect(grid).toHaveClass(
      'grid-cols-(--layout-columns)',
      'md:grid-cols-(--layout-columns-md)',
    );
    expect(grid.style.getPropertyValue('--layout-columns')).toBe(
      'repeat(1, minmax(0, 1fr))',
    );
    expect(grid.style.getPropertyValue('--layout-columns-md')).toBe(
      'repeat(3, minmax(0, 1fr))',
    );
  });

  it('fits columns to minChildWidth, overriding columns', () => {
    render(<Grid columns={4} data-testid='grid' minChildWidth={240} />);

    const grid = screen.getByTestId('grid');

    expect(grid.style.getPropertyValue('--layout-columns')).toBe(
      'repeat(auto-fill, minmax(min(240px, 100%), 1fr))',
    );
  });

  it('accepts a CSS length for minChildWidth', () => {
    render(<Grid data-testid='grid' minChildWidth='16rem' />);

    expect(
      screen.getByTestId('grid').style.getPropertyValue('--layout-columns'),
    ).toBe('repeat(auto-fill, minmax(min(16rem, 100%), 1fr))');
  });

  it('applies rows, gaps, alignment and flow', () => {
    render(
      <Grid
        align='center'
        data-testid='grid'
        flow='row-dense'
        gapX={4}
        justify='stretch'
        rows={2}
      />,
    );

    const grid = screen.getByTestId('grid');

    expect(grid).toHaveClass(
      'items-center',
      'justify-items-stretch',
      'grid-flow-row-dense',
      'grid-rows-(--layout-rows)',
      'gap-x-(--layout-column-gap)',
    );
  });

  it('renders as another element and forwards the ref', () => {
    const ref = createRef<HTMLUListElement>();

    render(<Grid as='ul' ref={ref} />);

    expect(screen.getByRole('list')).toBe(ref.current);
  });
});

describe('GridItem', () => {
  it('renders a plain div by default', () => {
    render(<GridItem data-testid='item' />);

    const item = screen.getByTestId('item');

    expect(item).not.toHaveAttribute('class');
    expect(item).not.toHaveAttribute('style');
  });

  it('spans columns and rows per breakpoint', () => {
    render(
      <GridItem
        colSpan={{ base: 'full', md: 2 }}
        data-testid='item'
        rowSpan={3}
      />,
    );

    const item = screen.getByTestId('item');

    expect(item).toHaveClass(
      'col-(--layout-column)',
      'md:col-(--layout-column-md)',
      'row-(--layout-row)',
    );
    expect(item.style.getPropertyValue('--layout-column')).toBe('1 / -1');
    expect(item.style.getPropertyValue('--layout-column-md')).toBe(
      'span 2 / span 2',
    );
    expect(item.style.getPropertyValue('--layout-row')).toBe('span 3 / span 3');
  });
});
