import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Box } from './Box';

describe('Box', () => {
  it('renders a div with no layout attributes by default', () => {
    render(<Box data-testid='box'>Content</Box>);

    const box = screen.getByTestId('box');

    expect(box.tagName).toBe('DIV');
    expect(box).not.toHaveAttribute('class');
    expect(box).not.toHaveAttribute('style');
  });

  it('renders the element given by `as` with its own props', () => {
    render(
      <Box as='a' href='/docs'>
        Docs
      </Box>,
    );

    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute(
      'href',
      '/docs',
    );
  });

  it('applies responsive padding through variables', () => {
    render(
      <Box data-testid='box' padding={4} paddingX={{ base: 2, md: 6 }}>
        Content
      </Box>,
    );

    const box = screen.getByTestId('box');

    expect(box).toHaveClass(
      'p-(--layout-padding)',
      'px-(--layout-padding-x)',
      'md:px-(--layout-padding-x-md)',
    );
    expect(box.style.getPropertyValue('--layout-padding')).toBe(
      'calc(var(--spacing) * 4)',
    );
    expect(box.style.getPropertyValue('--layout-padding-x-md')).toBe(
      'calc(var(--spacing) * 6)',
    );
  });

  it('merges className and style', () => {
    render(
      <Box
        className='bg-base'
        data-testid='box'
        padding={2}
        style={{ color: 'red' }}
      >
        Content
      </Box>,
    );

    const box = screen.getByTestId('box');

    expect(box).toHaveClass('bg-base', 'p-(--layout-padding)');
    expect(box).toHaveStyle({ color: 'rgb(255, 0, 0)' });
  });

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>();

    render(<Box as='section' ref={ref} />);

    expect(ref.current?.tagName).toBe('SECTION');
  });
});
