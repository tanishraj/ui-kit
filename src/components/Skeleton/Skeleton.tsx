import { cn } from '@/utils/classNames';

import {
  skeletonContentStyles,
  skeletonGroupStyles,
  skeletonLastLineStyles,
  skeletonStyles,
} from './Skeleton.styles';
import type { SkeletonProps } from './types';

const getLineKeys = (count: number) =>
  Array.from({ length: count }, (_, index) => `line-${index + 1}`);

export function Skeleton({
  ref,
  appearance = 'text',
  variant = 'default',
  size = 'md',
  animation = 'pulse',
  inverted = false,
  lines = 1,
  width,
  height,
  loading = true,
  children,
  className,
  style,
  'aria-hidden': ariaHidden = true,
  ...restProps
}: SkeletonProps) {
  if (!loading) {
    return <>{children}</>;
  }

  const hasChildren =
    children !== undefined && children !== null && children !== false;
  const safeLines = Number.isFinite(lines) ? Math.floor(lines) : 1;
  const lineCount =
    appearance === 'text' && !hasChildren ? Math.max(1, safeLines) : 1;
  const resolvedStyle =
    width === undefined && height === undefined
      ? style
      : { width, height, ...style };
  const blockClassName = skeletonStyles({
    appearance,
    variant,
    size,
    animation,
    inverted,
  });

  if (lineCount > 1) {
    const lineKeys = getLineKeys(lineCount);

    return (
      <span
        {...restProps}
        ref={ref}
        aria-hidden={ariaHidden}
        data-slot='skeleton'
        data-appearance={appearance}
        className={cn(skeletonGroupStyles({ size }), className)}
        style={resolvedStyle}
      >
        {lineKeys.map((key, position) => (
          <span
            key={key}
            data-slot='skeleton-line'
            className={cn(
              blockClassName,
              position === lineCount - 1 && skeletonLastLineStyles,
            )}
          />
        ))}
      </span>
    );
  }

  return (
    <span
      {...restProps}
      ref={ref}
      aria-hidden={ariaHidden}
      data-slot='skeleton'
      data-appearance={appearance}
      className={cn(
        blockClassName,
        hasChildren && skeletonContentStyles,
        className,
      )}
      style={resolvedStyle}
    >
      {hasChildren ? (
        <span data-slot='skeleton-content' className='invisible'>
          {children}
        </span>
      ) : null}
    </span>
  );
}
