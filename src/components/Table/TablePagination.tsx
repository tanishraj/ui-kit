import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { type ChangeEvent, useCallback, useId } from 'react';

import { cn } from '@/utils/classNames';

import { Button } from '../Button';
import { clampPage, getPageCount } from './Table.helpers';
import {
  tablePageSizeSelectIconStyles,
  tablePageSizeSelectStyles,
  tablePageSizeSelectWrapperStyles,
  tablePaginationStyles,
} from './Table.styles';
import type { TablePaginationProps } from './types';

const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50];

const numberFormat = new Intl.NumberFormat();

/**
 * Pager for a table: rows per page, the visible range and previous/next
 * buttons. `Table` renders it with `pagination`; use it directly with the
 * composable table parts.
 */
export function TablePagination({
  page,
  pageSize,
  rowCount,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  selectedCount,
  size = 'md',
  className,
  ...restProps
}: TablePaginationProps) {
  const selectId = useId();
  const pageCount = getPageCount(rowCount, pageSize);
  const currentPage = clampPage(page, pageCount);
  const firstRow = rowCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastRow = Math.min(currentPage * pageSize, rowCount);
  const options =
    pageSizeOptions.indexOf(pageSize) === -1
      ? [...pageSizeOptions, pageSize].sort((a, b) => a - b)
      : pageSizeOptions;

  const goToPrevious = useCallback(
    () => onPageChange(currentPage - 1),
    [currentPage, onPageChange],
  );
  const goToNext = useCallback(
    () => onPageChange(currentPage + 1),
    [currentPage, onPageChange],
  );
  const handlePageSizeChange = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) =>
      onPageSizeChange?.(Number(event.target.value)),
    [onPageSizeChange],
  );

  return (
    <div
      {...restProps}
      className={cn(tablePaginationStyles({ size }), className)}
    >
      <p aria-live='polite' className='min-w-0'>
        {selectedCount === undefined
          ? null
          : `${numberFormat.format(selectedCount)} of ${numberFormat.format(rowCount)} selected`}
      </p>
      <div className='flex flex-wrap items-center gap-x-6 gap-y-2'>
        {onPageSizeChange ? (
          <div className='flex items-center gap-2'>
            <label htmlFor={selectId}>Rows per page</label>
            <span className={tablePageSizeSelectWrapperStyles}>
              <select
                className={tablePageSizeSelectStyles}
                id={selectId}
                onChange={handlePageSizeChange}
                value={pageSize}
              >
                {options.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden='true'
                className={tablePageSizeSelectIconStyles}
              />
            </span>
          </div>
        ) : null}
        <p aria-live='polite' className='tabular-nums'>
          {rowCount === 0
            ? 'No rows'
            : `${numberFormat.format(firstRow)}–${numberFormat.format(lastRow)} of ${numberFormat.format(rowCount)}`}
        </p>
        <div className='flex items-center gap-1'>
          <Button
            appearance='outline'
            aria-label='Previous page'
            disabled={currentPage <= 1}
            leadingIcon={ChevronLeft}
            onClick={goToPrevious}
            size='sm'
          />
          <Button
            appearance='outline'
            aria-label='Next page'
            disabled={currentPage >= pageCount}
            leadingIcon={ChevronRight}
            onClick={goToNext}
            size='sm'
          />
        </div>
      </div>
    </div>
  );
}
