import {
  type ChangeEvent,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useId,
} from 'react';
import { Check, LoaderCircle, X } from 'lucide-react';

import { cn } from '@/utils/classNames';
import { firstWithContent, hasContent } from '@/utils/hasContent';

import {
  switchContentStyles,
  switchDescriptionStyles,
  switchIconStyles,
  switchInputStyles,
  switchLabelStyles,
  switchRequiredStyles,
  switchRootStyles,
  switchThumbStyles,
  switchTrackStyles,
} from './Switch.styles';
import type { SwitchProps } from './types';

/**
 * An on/off control: a native checkbox with `role="switch"`, so it submits
 * with forms, toggles with Space and is announced as a switch.
 */
export function Switch({
  id,
  label,
  description,
  error,
  size = 'md',
  variant = 'primary',
  labelPosition = 'end',
  fullWidth = false,
  showIcons = false,
  loading = false,
  disabled = false,
  required = false,
  className,
  onChange,
  onClick,
  onCheckedChange,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...restProps
}: SwitchProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperTextId = `${inputId}-description`;
  const invalid =
    hasContent(error) || ariaInvalid === true || ariaInvalid === 'true';
  const helperText = firstWithContent(error, description);
  const hasHelperText = hasContent(helperText);
  const describedBy =
    [ariaDescribedBy, hasHelperText ? helperTextId : undefined]
      .filter(Boolean)
      .join(' ') || undefined;

  const handleClick = useCallback(
    (event: MouseEvent<HTMLInputElement>) => {
      // Cancelling the click keeps a checkbox from toggling.
      if (loading) {
        event.preventDefault();
        return;
      }

      onClick?.(event);
    },
    [loading, onClick],
  );

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      // React derives checkbox onChange from click, so it fires even when the
      // click above was cancelled.
      if (loading) {
        return;
      }

      onChange?.(event);
      onCheckedChange?.(event.currentTarget.checked);
    },
    [loading, onChange, onCheckedChange],
  );

  let thumbContent: ReactNode = null;

  if (loading) {
    thumbContent = (
      <LoaderCircle
        aria-hidden='true'
        className={cn(switchIconStyles({ size, state: 'loading', variant }))}
        focusable='false'
        strokeWidth={3}
      />
    );
  } else if (showIcons) {
    thumbContent = (
      <>
        <Check
          aria-hidden='true'
          className={cn(switchIconStyles({ size, state: 'on', variant }))}
          focusable='false'
          strokeWidth={3}
        />
        <X
          aria-hidden='true'
          className={cn(switchIconStyles({ size, state: 'off', variant }))}
          focusable='false'
          strokeWidth={3}
        />
      </>
    );
  }

  const control = (
    <span className='relative inline-flex shrink-0'>
      <input
        {...restProps}
        aria-busy={loading || undefined}
        aria-describedby={describedBy}
        aria-errormessage={hasContent(error) ? helperTextId : undefined}
        aria-invalid={invalid || undefined}
        className={cn(switchInputStyles())}
        disabled={disabled}
        id={inputId}
        onChange={handleChange}
        onClick={handleClick}
        required={required}
        role='switch'
        type='checkbox'
      />
      <span
        aria-hidden='true'
        className={cn(
          switchTrackStyles({ size, variant, invalid, hasHelperText }),
        )}
      >
        <span className={cn(switchThumbStyles({ size }))}>{thumbContent}</span>
      </span>
    </span>
  );

  const content =
    label || hasHelperText ? (
      <span className={cn(switchContentStyles())}>
        {label && (
          <span className={cn(switchLabelStyles({ size }))}>
            {label}
            {required && (
              <span aria-hidden='true' className={cn(switchRequiredStyles())}>
                *
              </span>
            )}
          </span>
        )}
        {hasHelperText && (
          <span
            className={cn(switchDescriptionStyles({ size, invalid }))}
            id={helperTextId}
          >
            {helperText}
          </span>
        )}
      </span>
    ) : null;

  return (
    <label
      className={cn(
        switchRootStyles({ disabled, loading, hasHelperText, fullWidth }),
        className,
      )}
      htmlFor={inputId}
    >
      {labelPosition === 'start' ? (
        <>
          {content}
          {control}
        </>
      ) : (
        <>
          {control}
          {content}
        </>
      )}
    </label>
  );
}
