import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useControllableState } from '../useControllableState';

describe('useControllableState', () => {
  it('keeps its own value when uncontrolled', () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState({ value: undefined, defaultValue: 1, onChange }),
    );

    act(() => result.current[1](2));

    expect(result.current[0]).toBe(2);
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it('follows the value when controlled, including null', () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState<string | null>({
        value: null,
        defaultValue: 'a',
        onChange,
      }),
    );

    act(() => result.current[1]('b'));

    expect(result.current[0]).toBeNull();
    expect(onChange).toHaveBeenCalledWith('b');
  });
});
