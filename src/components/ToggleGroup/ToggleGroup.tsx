import {
  type KeyboardEvent,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { cn } from '@/utils/classNames';
import { mergeRefs } from '@/utils/mergeRefs';

import { ToggleGroupContext } from './context';
import { toggleGroupStyles } from './ToggleGroup.styles';
import type {
  ToggleGroupContextValue,
  ToggleGroupMultipleProps,
  ToggleGroupProps,
  ToggleGroupSingleProps,
} from './types';

const ITEM_SELECTOR = '[data-toggle-group-item]';

const toValues = (value: string | string[] | null | undefined): string[] => {
  if (value === undefined || value === null) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
};

const getItems = (root: HTMLElement | null): HTMLButtonElement[] =>
  root
    ? Array.from(root.querySelectorAll<HTMLButtonElement>(ITEM_SELECTOR))
    : [];

const getEnabledItems = (root: HTMLElement | null) =>
  getItems(root).filter(item => !item.disabled);

/**
 * A set of toggle buttons. `type="single"` behaves like radio buttons (one
 * pressed, arrow keys select); `type="multiple"` like a toolbar of toggles
 * (arrow keys move focus, Space/Enter toggle). Only one item is in the tab
 * order at a time.
 */
export function ToggleGroup(props: ToggleGroupProps) {
  const {
    type = 'single',
    value,
    defaultValue,
    onValueChange,
    allowDeselect = false,
    size = 'md',
    variant = 'default',
    appearance = 'ghost',
    shape = 'squared',
    orientation = 'horizontal',
    attached = true,
    fullWidth = false,
    disabled = false,
    loop = true,
    className,
    children,
    onKeyDown,
    ref,
    ...restProps
  } = props;

  const rootRef = useRef<HTMLDivElement | null>(null);
  const lastFocusedValue = useRef<string | null>(null);
  const [uncontrolledValues, setUncontrolledValues] = useState(() =>
    toValues(defaultValue),
  );
  const isControlled = value !== undefined;
  const pressedValues = isControlled ? toValues(value) : uncontrolledValues;

  const setRootRef = useCallback(
    (node: HTMLDivElement | null) => mergeRefs(rootRef, ref)(node),
    [ref],
  );

  const commit = useCallback(
    (next: string[]) => {
      if (!isControlled) {
        setUncontrolledValues(next);
      }

      if (type === 'multiple') {
        (onValueChange as ToggleGroupMultipleProps['onValueChange'])?.(next);
      } else {
        (onValueChange as ToggleGroupSingleProps['onValueChange'])?.(
          next[0] ?? null,
        );
      }
    },
    [isControlled, onValueChange, type],
  );

  const toggle = useCallback(
    (itemValue: string) => {
      const isPressed = pressedValues.indexOf(itemValue) !== -1;

      if (type === 'multiple') {
        commit(
          isPressed
            ? pressedValues.filter(pressed => pressed !== itemValue)
            : [...pressedValues, itemValue],
        );
        return;
      }

      if (!isPressed) {
        commit([itemValue]);
      } else if (allowDeselect) {
        commit([]);
      }
    },
    [allowDeselect, commit, pressedValues, type],
  );

  // Roving tabindex: one item is tabbable — the last focused, else the first
  // pressed, else the first enabled one. Set on the DOM so it also follows
  // focus without a re-render.
  const syncTabStops = useCallback(() => {
    const items = getItems(rootRef.current);
    const enabled = items.filter(item => !item.disabled);
    const tabStop =
      enabled.find(
        item => item.dataset['value'] === lastFocusedValue.current,
      ) ??
      enabled.find(item => item.dataset['state'] === 'on') ??
      enabled[0];

    items.forEach(item => {
      item.tabIndex = item === tabStop ? 0 : -1;
    });
  }, []);

  useLayoutEffect(syncTabStops);

  const onItemFocus = useCallback(
    (itemValue: string) => {
      lastFocusedValue.current = itemValue;
      syncTabStops();
    },
    [syncTabStops],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);

      if (event.defaultPrevented) {
        return;
      }

      const root = rootRef.current;
      const items = getEnabledItems(root);
      const currentIndex = items.indexOf(event.target as HTMLButtonElement);

      if (!root || currentIndex === -1) {
        return;
      }

      const isRtl =
        orientation === 'horizontal' &&
        getComputedStyle(root).direction === 'rtl';
      const previousKey =
        orientation === 'vertical'
          ? 'ArrowUp'
          : isRtl
            ? 'ArrowRight'
            : 'ArrowLeft';
      const nextKey =
        orientation === 'vertical'
          ? 'ArrowDown'
          : isRtl
            ? 'ArrowLeft'
            : 'ArrowRight';
      const lastIndex = items.length - 1;
      let nextIndex: number;

      if (event.key === previousKey) {
        nextIndex = currentIndex - 1;
      } else if (event.key === nextKey) {
        nextIndex = currentIndex + 1;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = lastIndex;
      } else {
        return;
      }

      if (loop) {
        nextIndex = (nextIndex + items.length) % items.length;
      } else {
        nextIndex = Math.min(Math.max(nextIndex, 0), lastIndex);
      }

      event.preventDefault();

      const target = items[nextIndex];

      if (!target) {
        return;
      }

      target.focus();

      // Radio pattern: moving the focus selects.
      const targetValue = target.dataset['value'];

      if (
        type === 'single' &&
        targetValue !== undefined &&
        pressedValues.indexOf(targetValue) === -1
      ) {
        toggle(targetValue);
      }
    },
    [loop, onKeyDown, orientation, pressedValues, toggle, type],
  );

  const contextValue = useMemo<ToggleGroupContextValue>(
    () => ({
      type,
      size,
      variant,
      appearance,
      shape,
      orientation,
      attached,
      fullWidth,
      disabled,
      isPressed: itemValue => pressedValues.indexOf(itemValue) !== -1,
      toggle,
      onItemFocus,
    }),
    [
      appearance,
      attached,
      disabled,
      fullWidth,
      onItemFocus,
      orientation,
      pressedValues,
      shape,
      size,
      toggle,
      type,
      variant,
    ],
  );

  const isSingle = type === 'single';

  return (
    <div
      {...restProps}
      ref={setRootRef}
      role={isSingle ? 'radiogroup' : 'group'}
      aria-orientation={isSingle ? orientation : undefined}
      aria-disabled={disabled || undefined}
      className={cn(
        toggleGroupStyles({ orientation, attached, shape, fullWidth }),
        className,
      )}
      data-orientation={orientation}
      onKeyDown={handleKeyDown}
    >
      <ToggleGroupContext value={contextValue}>{children}</ToggleGroupContext>
    </div>
  );
}
