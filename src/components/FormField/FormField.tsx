import {
  cloneElement,
  isValidElement,
  type ReactElement,
  useId,
  useMemo,
} from 'react';

import { cn } from '@/utils/classNames';

import { FormFieldContext } from './context';
import { FieldError } from './FieldError';
import { FieldHint } from './FieldHint';
import {
  fieldLabelStyles,
  fieldRequiredStyles,
  formFieldStyles,
} from './FormField.styles';
import type {
  FormFieldContextValue,
  FormFieldControlProps,
  FormFieldProps,
} from './types';

type ControlElementProps = {
  id?: unknown;
  disabled?: unknown;
  'aria-describedby'?: unknown;
  'aria-labelledby'?: unknown;
};

const hasContent = (value: unknown) =>
  value !== undefined && value !== null && value !== false && value !== '';

const joinIds = (...ids: unknown[]) =>
  ids.filter(id => typeof id === 'string' && id.length > 0).join(' ') ||
  undefined;

export function FormField({
  children,
  label,
  hint,
  error,
  invalid: invalidProp = false,
  required = false,
  disabled = false,
  size = 'md',
  id: idProp,
  className,
  labelClassName,
  textClassName,
  ...restProps
}: FormFieldProps) {
  const generatedId = useId();
  const control = isValidElement<ControlElementProps>(children)
    ? (children as ReactElement<ControlElementProps>)
    : null;
  const childId = control?.props.id;
  const id =
    idProp ??
    (typeof childId === 'string' ? childId : undefined) ??
    generatedId;

  const hasLabel = hasContent(label);
  const hasError = hasContent(error);
  const hasHint = !hasError && hasContent(hint);
  const invalid = hasError || invalidProp;
  const labelId = `${id}-label`;
  const textId = hasError ? `${id}-error` : hasHint ? `${id}-hint` : undefined;

  const controlProps = useMemo(() => {
    const props: FormFieldControlProps = { id };
    if (hasLabel) props['aria-labelledby'] = labelId;
    if (textId) props['aria-describedby'] = textId;
    if (invalid) props['aria-invalid'] = true;
    if (required) props['aria-required'] = true;
    if (disabled) props.disabled = true;
    return props;
  }, [disabled, hasLabel, id, invalid, labelId, required, textId]);

  const contextValue = useMemo<FormFieldContextValue>(
    () => ({ id, invalid, required, disabled, size, controlProps }),
    [controlProps, disabled, id, invalid, required, size],
  );

  let renderedControl = children;

  if (control) {
    // Merge with the control's own ARIA ids instead of replacing them, and let
    // an explicit `disabled` on the control win over the field's.
    const injectedProps: Record<string, unknown> = { ...controlProps };
    const labelledBy = joinIds(
      controlProps['aria-labelledby'],
      control.props['aria-labelledby'],
    );
    const describedBy = joinIds(control.props['aria-describedby'], textId);

    if (labelledBy) injectedProps['aria-labelledby'] = labelledBy;
    if (describedBy) injectedProps['aria-describedby'] = describedBy;
    if (control.props.disabled !== undefined) {
      injectedProps['disabled'] = control.props.disabled;
    }

    renderedControl = cloneElement(control, injectedProps);
  }

  return (
    <FormFieldContext value={contextValue}>
      <div
        {...restProps}
        data-slot='form-field'
        data-invalid={invalid || undefined}
        data-disabled={disabled || undefined}
        className={cn(formFieldStyles(), className)}
      >
        {hasLabel ? (
          <label
            id={labelId}
            htmlFor={id}
            data-slot='field-label'
            className={cn(fieldLabelStyles({ size, disabled }), labelClassName)}
          >
            {label}
            {required ? (
              <span aria-hidden='true' className={fieldRequiredStyles()}>
                *
              </span>
            ) : null}
          </label>
        ) : null}

        {renderedControl}

        {hasError ? (
          <FieldError id={textId} size={size} className={textClassName}>
            {error}
          </FieldError>
        ) : null}
        {hasHint ? (
          <FieldHint
            id={textId}
            size={size}
            disabled={disabled}
            className={textClassName}
          >
            {hint}
          </FieldHint>
        ) : null}
      </div>
    </FormFieldContext>
  );
}
