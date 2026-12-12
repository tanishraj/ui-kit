import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { Portal } from './Portal';

describe('Portal Component', () => {
  it('renders into document body by default', () => {
    render(
      <Portal>
        <span>Portal content</span>
      </Portal>,
    );

    expect(screen.getByText('Portal content')).toBeInTheDocument();
    expect(screen.getByText('Portal content').parentElement).toBe(
      document.body,
    );
  });

  it('renders into a container id', () => {
    const target = document.createElement('div');
    target.id = 'drawer-root';
    document.body.appendChild(target);

    render(<Portal containerId='drawer-root'>Inside id</Portal>);

    expect(target).toHaveTextContent('Inside id');
  });

  it('renders into a container ref', () => {
    const target = document.createElement('div');
    const ref = createRef<HTMLDivElement>();
    ref.current = target;

    render(<Portal containerRef={ref}>Inside ref</Portal>);

    expect(target).toHaveTextContent('Inside ref');
  });

  it('renders inline when disabled', () => {
    render(
      <div data-testid='wrapper'>
        <Portal disabled>Inline content</Portal>
      </div>,
    );

    expect(screen.getByTestId('wrapper')).toHaveTextContent('Inline content');
  });
});

describe('Portal hydration', () => {
  it('renders nothing on the server', () => {
    expect(renderToString(<Portal>Server content</Portal>)).toBe('');
  });

  it('hydrates without a mismatch, then portals into the body', async () => {
    const tree = (
      <main>
        <Portal>
          <span>Hydrated portal</span>
        </Portal>
      </main>
    );
    const container = document.createElement('div');
    container.innerHTML = renderToString(tree);
    document.body.appendChild(container);
    const errors: unknown[] = [];

    await act(async () => {
      hydrateRoot(container, tree, {
        onRecoverableError: error => errors.push(error),
      });
    });

    expect(errors).toEqual([]);
    expect(screen.getByText('Hydrated portal').parentElement).toBe(
      document.body,
    );
    container.remove();
  });
});
