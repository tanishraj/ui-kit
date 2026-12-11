import { cn } from '@/utils/classNames';

import {
  spinnerDotDelays,
  spinnerDotStyles,
  spinnerIndicatorStyles,
  spinnerLabelStyles,
  spinnerPulseCoreStyles,
  spinnerPulseRingStyles,
  spinnerStyles,
} from './Spinner.styles';
import type { SpinnerProps } from './types';

export function Spinner({
  ref,
  appearance = 'ring',
  variant = 'primary',
  size = 'md',
  inverted = false,
  label = 'Loading',
  showLabel = false,
  labelPosition = 'end',
  className,
  labelClassName,
  indicatorClassName,
  role,
  'aria-hidden': ariaHidden,
  'aria-live': ariaLive,
  ...restProps
}: SpinnerProps) {
  // A hidden spinner (e.g. inside a busy button) must not announce itself.
  const isHidden = ariaHidden === true || ariaHidden === 'true';

  return (
    <span
      {...restProps}
      ref={ref}
      role={isHidden ? role : (role ?? 'status')}
      aria-live={isHidden ? ariaLive : (ariaLive ?? 'polite')}
      aria-hidden={ariaHidden}
      data-appearance={appearance}
      className={cn(
        spinnerStyles({ variant, size, labelPosition, inverted }),
        className,
      )}
    >
      <span
        aria-hidden='true'
        data-slot='spinner-indicator'
        className={cn(
          spinnerIndicatorStyles({ appearance, size }),
          indicatorClassName,
        )}
      >
        {appearance === 'dots'
          ? spinnerDotDelays.map(delay => (
              <span
                key={delay}
                data-slot='spinner-dot'
                className={cn(spinnerDotStyles({ size }), delay)}
              />
            ))
          : null}
        {appearance === 'pulse' ? (
          <>
            <span className={spinnerPulseRingStyles()} />
            <span className={spinnerPulseCoreStyles()} />
          </>
        ) : null}
      </span>
      {isHidden ? null : (
        <span
          data-slot='spinner-label'
          className={cn(
            showLabel ? spinnerLabelStyles({ size }) : 'sr-only',
            labelClassName,
          )}
        >
          {label}
        </span>
      )}
    </span>
  );
}
