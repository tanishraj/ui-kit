import {
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ChevronDown, ChevronUp, Minus, Plus } from 'lucide-react';

import { cn } from '@/utils/classNames';
import { firstWithContent, hasContent } from '@/utils/hasContent';
import { mergeRefs } from '@/utils/mergeRefs';

import {
  clamp,
  countDecimals,
  createNumberParser,
  stepValue,
} from './NumberInput.helpers';
import {
  numberInputCaptionStyles,
  numberInputElementBaseStyles,
  numberInputElementStyles,
  numberInputFieldBaseStyles,
  numberInputFieldStyles,
  numberInputIconStyles,
  numberInputLabelStyles,
  numberInputRequiredStyles,
  numberInputRootStyles,
  numberInputStackStyles,
  numberInputStepperIconStyles,
  numberInputStepperStyles,
} from './NumberInput.styles';
import type { NumberInputProps } from './types';

type Direction = 1 | -1;

const REPEAT_DELAY = 400;
const REPEAT_INTERVAL = 60;

const getDirection = (element: HTMLElement): Direction =>
  element.dataset['direction'] === 'down' ? -1 : 1;

export function NumberInput({
  ref,
  id,
  label,
  caption,
  error,
  size = 'md',
  variant = 'default',
  fullWidth = false,
  leadingIcon: LeadingIcon,
  containerClassName,
  labelClassName,
  inputClassName,
  className,
  fieldRef,
  disabled = false,
  readOnly = false,
  required = false,
  name,
  form,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  min,
  max,
  step = 1,
  largeStep = step * 10,
  locale,
  formatOptions,
  controls = 'stacked',
  incrementLabel = 'Increase',
  decrementLabel = 'Decrease',
  onBlur,
  onKeyDown,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...restProps
}: NumberInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const captionId = `${inputId}-caption`;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  // Text being typed. `null` while not editing, so the formatted value shows.
  const [draft, setDraft] = useState<string | null>(null);

  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp : uncontrolledValue;
  const interactive = !disabled && !readOnly;
  const invalid =
    hasContent(error) || ariaInvalid === true || ariaInvalid === 'true';
  const helperText = firstWithContent(error, caption);
  const describedBy = [
    hasContent(helperText) ? captionId : undefined,
    ariaDescribedBy,
  ]
    .filter(Boolean)
    .join(' ');

  const stepPrecision = Math.max(countDecimals(step), countDecimals(min ?? 0));
  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(
        locale,
        formatOptions ?? { maximumFractionDigits: Math.max(3, stepPrecision) },
      ),
    [formatOptions, locale, stepPrecision],
  );
  const parse = useMemo(() => createNumberParser(formatter), [formatter]);
  const formattedValue = value === null ? '' : formatter.format(value);
  const atMin = value !== null && min !== undefined && value <= min;
  const atMax = value !== null && max !== undefined && value >= max;
  const allowsNegative = min === undefined || min < 0;
  let inputMode: 'decimal' | 'numeric' | 'text' = 'numeric';

  if (allowsNegative) {
    // Mobile numeric keypads have no minus key.
    inputMode = 'text';
  } else if (stepPrecision > 0 || formatOptions !== undefined) {
    inputMode = 'decimal';
  }

  /** Clamps, rounds to what the format shows, stores and reports a value. */
  const commitValue = useCallback(
    (next: number | null) => {
      let normalized = next;

      if (normalized !== null) {
        normalized = clamp(normalized, min, max);
        normalized = parse(formatter.format(normalized)) ?? normalized;
      }

      setDraft(null);

      if (!isControlled) {
        setUncontrolledValue(normalized);
      }

      if (normalized !== value) {
        onValueChange?.(normalized);
      }

      return normalized;
    },
    [formatter, isControlled, max, min, onValueChange, parse, value],
  );

  /** The number to step from: what's typed if it parses, else the value. */
  const getBaseValue = useCallback(() => {
    if (draft === null) {
      return value;
    }

    const parsed = parse(draft);

    return parsed === null || Number.isNaN(parsed) ? value : parsed;
  }, [draft, parse, value]);

  /** Steps once and reports whether the value moved. */
  const stepBy = useCallback(
    (direction: Direction, large = false) => {
      const base = getBaseValue();
      const next = commitValue(
        stepValue({
          value: base,
          direction,
          step,
          largeStep: large ? largeStep : undefined,
          min,
          max,
        }),
      );

      return next !== base;
    },
    [commitValue, getBaseValue, largeStep, max, min, step],
  );

  const commitDraft = useCallback(() => {
    if (draft === null) {
      return;
    }

    const parsed = parse(draft);

    if (parsed !== null && Number.isNaN(parsed)) {
      setDraft(null);
      return;
    }

    commitValue(parsed);
  }, [commitValue, draft, parse]);

  // Press-and-hold repeats with the latest stepBy, which changes every render.
  const stepByRef = useRef(stepBy);
  const repeatRef = useRef<{
    timer?: ReturnType<typeof setTimeout>;
    cleanup?: () => void;
  }>({});

  useEffect(() => {
    stepByRef.current = stepBy;
  }, [stepBy]);

  const stopRepeat = useCallback(() => {
    const { timer, cleanup } = repeatRef.current;

    if (timer !== undefined) {
      clearTimeout(timer);
    }

    cleanup?.();
    repeatRef.current = {};
  }, []);

  useEffect(() => stopRepeat, [stopRepeat]);

  const startRepeat = useCallback(
    (direction: Direction) => {
      stopRepeat();

      if (!stepByRef.current(direction)) {
        return;
      }

      const tick = (delay: number) => {
        repeatRef.current.timer = setTimeout(() => {
          if (stepByRef.current(direction)) {
            tick(REPEAT_INTERVAL);
          } else {
            stopRepeat();
          }
        }, delay);
      };

      window.addEventListener('pointerup', stopRepeat);
      window.addEventListener('pointercancel', stopRepeat);
      window.addEventListener('blur', stopRepeat);
      repeatRef.current.cleanup = () => {
        window.removeEventListener('pointerup', stopRepeat);
        window.removeEventListener('pointercancel', stopRepeat);
        window.removeEventListener('blur', stopRepeat);
      };
      tick(REPEAT_DELAY);
    },
    [stopRepeat],
  );

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.currentTarget.value);
  }, []);

  const handleBlur = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      commitDraft();
      onBlur?.(event);
    },
    [commitDraft, onBlur],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);

      if (event.defaultPrevented || !interactive) {
        return;
      }

      switch (event.key) {
        case 'ArrowUp':
          stepBy(1, event.shiftKey);
          break;
        case 'ArrowDown':
          stepBy(-1, event.shiftKey);
          break;
        case 'PageUp':
          stepBy(1, true);
          break;
        case 'PageDown':
          stepBy(-1, true);
          break;
        case 'Home':
          if (min === undefined) {
            return;
          }
          commitValue(min);
          break;
        case 'End':
          if (max === undefined) {
            return;
          }
          commitValue(max);
          break;
        case 'Enter':
          // Commit, but let Enter still submit the form.
          commitDraft();
          return;
        case 'Escape':
          if (draft === null) {
            return;
          }
          setDraft(null);
          break;
        default:
          return;
      }

      event.preventDefault();
    },
    [commitDraft, commitValue, draft, interactive, max, min, onKeyDown, stepBy],
  );

  const handleStepperPointerDown = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      // Keep focus (and the caret) in the input.
      event.preventDefault();

      if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
      }

      // Focusing on touch would open the on-screen keyboard.
      if (event.pointerType !== 'touch') {
        inputRef.current?.focus();
      }

      startRepeat(getDirection(event.currentTarget));
    },
    [startRepeat],
  );

  const handleStepperClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      // Screen readers activate buttons with a click that has no pointer down.
      if (event.detail === 0) {
        stepBy(getDirection(event.currentTarget));
      }
    },
    [stepBy],
  );

  const setInputRef = useMemo(() => mergeRefs(inputRef, ref), [ref]);

  const renderStepper = (
    direction: 'up' | 'down',
    position: 'stackTop' | 'stackBottom' | 'start' | 'end',
  ) => {
    const isUp = direction === 'up';
    let Icon = isUp ? Plus : Minus;
    let iconClassName = numberInputIconStyles({ size });

    if (controls === 'stacked') {
      Icon = isUp ? ChevronUp : ChevronDown;
      iconClassName = numberInputStepperIconStyles({ size });
    }

    return (
      <button
        aria-controls={inputId}
        aria-label={isUp ? incrementLabel : decrementLabel}
        className={cn(numberInputStepperStyles({ size, position }))}
        data-direction={direction}
        disabled={!interactive || (isUp ? atMax : atMin)}
        onClick={handleStepperClick}
        onPointerDown={handleStepperPointerDown}
        tabIndex={-1}
        type='button'
      >
        <Icon aria-hidden='true' className={iconClassName} focusable='false' />
      </button>
    );
  };

  return (
    <div
      className={cn(numberInputRootStyles({ fullWidth }), containerClassName)}
    >
      {label && (
        <label
          className={cn(
            numberInputLabelStyles({ size, disabled }),
            labelClassName,
          )}
          htmlFor={inputId}
        >
          {label}
          {required && (
            <span
              aria-hidden='true'
              className={cn(numberInputRequiredStyles())}
            >
              *
            </span>
          )}
        </label>
      )}

      <div
        className={cn(
          numberInputFieldBaseStyles({
            size,
            variant,
            disabled,
            invalid,
            fullWidth,
          }),
          numberInputFieldStyles({ size, fullWidth }),
          className,
        )}
        ref={fieldRef}
      >
        {controls === 'split' && renderStepper('down', 'start')}
        {LeadingIcon && (
          <LeadingIcon
            aria-hidden='true'
            className={cn(numberInputIconStyles({ size, muted: true }))}
            focusable='false'
          />
        )}
        <input
          autoComplete='off'
          autoCorrect='off'
          spellCheck={false}
          {...restProps}
          aria-describedby={describedBy || undefined}
          aria-invalid={invalid || undefined}
          aria-valuemax={max}
          aria-valuemin={min}
          aria-valuenow={value ?? undefined}
          aria-valuetext={formattedValue || undefined}
          className={cn(
            numberInputElementBaseStyles(),
            numberInputElementStyles({ controls }),
            inputClassName,
          )}
          disabled={disabled}
          id={inputId}
          inputMode={inputMode}
          onBlur={handleBlur}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          readOnly={readOnly}
          ref={setInputRef}
          required={required}
          role='spinbutton'
          type='text'
          value={draft ?? formattedValue}
        />
        {controls === 'split' && renderStepper('up', 'end')}
        {controls === 'stacked' && (
          <div className={cn(numberInputStackStyles({ size }))}>
            {renderStepper('up', 'stackTop')}
            {renderStepper('down', 'stackBottom')}
          </div>
        )}
      </div>

      {name && (
        <input
          disabled={disabled}
          form={form}
          name={name}
          type='hidden'
          value={value ?? ''}
        />
      )}

      {hasContent(helperText) && (
        <p
          className={cn(numberInputCaptionStyles({ size, invalid, disabled }))}
          id={captionId}
        >
          {helperText}
        </p>
      )}
    </div>
  );
}
