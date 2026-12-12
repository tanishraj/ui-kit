import { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { useIsClient } from '../useIsClient';

function Probe() {
  return <span>{useIsClient() ? 'client' : 'server'}</span>;
}

describe('useIsClient', () => {
  it('is false on the server', () => {
    expect(renderToString(<Probe />)).toBe('<span>server</span>');
  });

  it('is true on a client render that is not hydrating', () => {
    render(<Probe />);

    expect(screen.getByText('client')).toBeInTheDocument();
  });

  it('matches the server during hydration, then becomes true', async () => {
    const container = document.createElement('div');
    container.innerHTML = renderToString(<Probe />);
    document.body.appendChild(container);
    const errors: unknown[] = [];

    await act(async () => {
      hydrateRoot(container, <Probe />, {
        onRecoverableError: error => errors.push(error),
      });
    });

    expect(errors).toEqual([]);
    expect(container).toHaveTextContent('client');
    container.remove();
  });
});
