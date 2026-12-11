import { useCallback, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

import { Input } from './Input';
import type { PasswordInputProps } from './types';

export function PasswordInput({
  visible: visibleProp,
  defaultVisible = false,
  onVisibleChange,
  showPasswordLabel = 'Show password',
  hidePasswordLabel = 'Hide password',
  shownMessage = 'Password shown',
  hiddenMessage = 'Password hidden',
  autoComplete = 'current-password',
  disabled = false,
  ...restProps
}: PasswordInputProps) {
  const [uncontrolledVisible, setUncontrolledVisible] =
    useState(defaultVisible);
  // Empty until the first toggle, so nothing is announced on mount.
  const [announcement, setAnnouncement] = useState('');
  const isControlled = visibleProp !== undefined;
  const visible = isControlled ? visibleProp : uncontrolledVisible;

  const toggleVisibility = useCallback(() => {
    const nextVisible = !visible;

    if (!isControlled) {
      setUncontrolledVisible(nextVisible);
    }

    setAnnouncement(nextVisible ? shownMessage : hiddenMessage);
    onVisibleChange?.(nextVisible);
  }, [hiddenMessage, isControlled, onVisibleChange, shownMessage, visible]);

  return (
    <>
      <Input
        {...restProps}
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        // Revealed passwords must not be capitalised, corrected or spell-checked.
        autoCapitalize='none'
        autoCorrect='off'
        spellCheck={false}
        disabled={disabled}
        trailingIcon={visible ? EyeOff : Eye}
        trailingIconLabel={visible ? hidePasswordLabel : showPasswordLabel}
        // Without a click handler, Input renders the icon as decoration only.
        {...(disabled ? {} : { onTrailingIconClick: toggleVisibility })}
      />
      <span className='sr-only' aria-live='polite'>
        {announcement}
      </span>
    </>
  );
}
