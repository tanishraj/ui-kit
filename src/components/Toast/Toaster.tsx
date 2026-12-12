import { createPortal } from 'react-dom';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

import { cn } from '@/utils/classNames';
import { useIsClient } from '@/utils/useIsClient';

import './Toaster.css';

const defaultToastClassName = 'w-full rounded-md border-none p-0 shadow-lg';

export function Toaster({
  className,
  position = 'bottom-right',
  toastOptions,
  ...restProps
}: ToasterProps) {
  const isClient = useIsClient();
  const toasterContent = (
    <Sonner
      {...restProps}
      position={position}
      className={cn('toast', className)}
      toastOptions={{
        ...toastOptions,
        className: cn(defaultToastClassName, toastOptions?.className),
      }}
    />
  );

  // Toasts only exist on the client. Rendering nothing on the server and
  // during hydration keeps the first client render in step with the HTML.
  if (!isClient) {
    return null;
  }

  return createPortal(toasterContent, document.body);
}
