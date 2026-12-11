import { useCallback, useState } from 'react';

interface UseControllableStateOptions<T> {
  /** Controlled value. `undefined` means uncontrolled; `null` is a value. */
  value: T | undefined;
  defaultValue: T;
  onChange?: ((value: T) => void) | undefined;
}

/**
 * State that follows `value` when it is defined and keeps its own copy
 * otherwise. The setter always calls `onChange`.
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>): [T, (next: T) => void] {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : uncontrolledValue;

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) {
        setUncontrolledValue(next);
      }

      onChange?.(next);
    },
    [isControlled, onChange],
  );

  return [currentValue, setValue];
}
