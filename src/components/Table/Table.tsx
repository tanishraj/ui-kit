import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';
import { type Key, useCallback, useMemo } from 'react';

import { cn } from '@/utils/classNames';
import { hasContent } from '@/utils/hasContent';
import { useControllableState } from '@/utils/useControllableState';

import { Checkbox } from '../Checkbox';
import { Skeleton } from '../Skeleton';
import { TableContext, useTable } from './context';
import {
  clampPage,
  getCellValue,
  getColumnId,
  getNextSort,
  getPageCount,
  getRowKey,
  sortRowEntries,
  type TableRowEntry,
} from './Table.helpers';
import {
  tableBodyStyles,
  tableCaptionStyles,
  tableCellStyles,
  tableContainerStyles,
  tableEmptyCellStyles,
  tableFooterStyles,
  tableHeaderStyles,
  tableHeadStyles,
  tableRootStyles,
  tableRowStyles,
  tableScrollAreaStyles,
  tableSelectionCellStyles,
  tableSkeletonWidths,
  tableSortButtonStyles,
  tableSortIconStyles,
} from './Table.styles';
import { TablePagination } from './TablePagination';
import type {
  TableCaptionProps,
  TableCellProps,
  TableColumn,
  TableHeadProps,
  TableProps,
  TableSectionProps,
  TableSizes,
  TableSortState,
} from './types';

const EMPTY_KEYS: ReadonlyArray<Key> = [];

type Size = NonNullable<TableSizes>;

const checkboxSizes = { sm: 'sm', md: 'sm', lg: 'md' } as const;

export function TableCaption({
  className,
  side = 'bottom',
  ...props
}: TableCaptionProps) {
  const { size } = useTable();

  return (
    <caption
      {...props}
      className={cn(tableCaptionStyles({ side, size }), className)}
    />
  );
}

export function TableHeader({ className, ...props }: TableSectionProps) {
  return <thead {...props} className={cn(tableHeaderStyles(), className)} />;
}

export function TableBody({ className, ...props }: TableSectionProps) {
  const { interactive, striped } = useTable();

  return (
    <tbody
      {...props}
      className={cn(tableBodyStyles({ interactive, striped }), className)}
    />
  );
}

export function TableFooter({ className, ...props }: TableSectionProps) {
  return <tfoot {...props} className={cn(tableFooterStyles(), className)} />;
}

export function TableRow({
  className,
  ...props
}: React.ComponentPropsWithRef<'tr'>) {
  return <tr {...props} className={cn(tableRowStyles(), className)} />;
}

export function TableHead({
  align = 'left',
  className,
  ...props
}: TableHeadProps) {
  const { showColumnBorder, size, stickyHeader } = useTable();

  return (
    <th
      {...props}
      className={cn(
        tableHeadStyles({ align, showColumnBorder, size, stickyHeader }),
        className,
      )}
    />
  );
}

export function TableCell({
  align = 'left',
  className,
  ...props
}: TableCellProps) {
  const { showColumnBorder, size } = useTable();

  return (
    <td
      {...props}
      className={cn(
        tableCellStyles({ align, showColumnBorder, size }),
        className,
      )}
    />
  );
}

interface ColumnHeaderProps<RowData> {
  column: TableColumn<RowData>;
  columnId: string;
  sort: TableSortState | null;
  onSort: (columnId: string) => void;
}

function ColumnHeader<RowData extends object>({
  column,
  columnId,
  sort,
  onSort,
}: ColumnHeaderProps<RowData>) {
  const direction = sort?.columnId === columnId ? sort.direction : undefined;
  const isSorted = direction !== undefined;
  const align = column.align ?? 'left';
  const style = useMemo(
    () => (column.width === undefined ? undefined : { width: column.width }),
    [column.width],
  );
  const handleClick = useCallback(() => onSort(columnId), [columnId, onSort]);

  let ariaSort: 'ascending' | 'descending' | undefined;
  let SortIcon = ChevronsUpDown;

  if (direction === 'asc') {
    ariaSort = 'ascending';
    SortIcon = ArrowUp;
  } else if (direction === 'desc') {
    ariaSort = 'descending';
    SortIcon = ArrowDown;
  }

  return (
    <TableHead
      align={column.align}
      aria-sort={ariaSort}
      className={column.headerClassName}
      style={style}
    >
      {column.sortable ? (
        <button
          className={tableSortButtonStyles({ active: isSorted, align })}
          onClick={handleClick}
          type='button'
        >
          {column.header}
          <SortIcon
            aria-hidden='true'
            className={tableSortIconStyles({ active: isSorted })}
          />
        </button>
      ) : (
        column.header
      )}
    </TableHead>
  );
}

interface SelectionCellProps {
  checked: boolean;
  disabled: boolean;
  label: string;
  onToggle: (key: Key) => void;
  rowKey: Key;
  size: Size;
}

function SelectionCell({
  checked,
  disabled,
  label,
  onToggle,
  rowKey,
  size,
}: SelectionCellProps) {
  const handleChange = useCallback(() => onToggle(rowKey), [onToggle, rowKey]);

  return (
    <TableCell className={tableSelectionCellStyles}>
      <Checkbox
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        size={checkboxSizes[size]}
      />
    </TableCell>
  );
}

interface SkeletonRowProps<RowData> {
  columns: TableColumn<RowData>[];
  rowIndex: number;
  selectable: boolean;
  size: Size;
}

function SkeletonRow<RowData extends object>({
  columns,
  rowIndex,
  selectable,
  size,
}: SkeletonRowProps<RowData>) {
  return (
    <TableRow aria-hidden='true'>
      {selectable ? <TableCell className={tableSelectionCellStyles} /> : null}
      {columns.map((column, columnIndex) => (
        <TableCell
          key={getColumnId(column, columnIndex)}
          align={column.align}
          className={column.className}
        >
          <Skeleton
            appearance='text'
            className={cn(
              tableSkeletonWidths[
                (rowIndex + columnIndex) % tableSkeletonWidths.length
              ],
              column.align === 'right' && 'ml-auto',
              column.align === 'center' && 'mx-auto',
            )}
            size={size}
          />
        </TableCell>
      ))}
    </TableRow>
  );
}

const getRowCheckboxLabel = <RowData extends object>(
  entry: TableRowEntry<RowData>,
  hasRowKey: boolean,
  getRowLabel: TableProps<RowData>['getRowLabel'],
) => {
  if (getRowLabel) {
    return `Select ${getRowLabel(entry.row, entry.index)}`;
  }

  return `Select row ${hasRowKey ? String(entry.key) : entry.index + 1}`;
};

function TableComponent<RowData extends object = Record<string, unknown>>({
  appearance = 'outline',
  caption,
  captionSide = 'bottom',
  className,
  columns,
  containerClassName,
  data,
  emptyMessage = 'No results.',
  footer,
  interactive = false,
  rowKey,
  showColumnBorder = false,
  size = 'md',
  stickyHeader = false,
  striped = false,
  loading = false,
  loadingRowCount,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  manualSorting = false,
  selectable = false,
  selectedKeys: selectedKeysProp,
  defaultSelectedKeys = EMPTY_KEYS,
  onSelectionChange,
  isRowSelectable,
  getRowLabel,
  pagination = false,
  page: pageProp,
  defaultPage = 1,
  onPageChange,
  pageSize: pageSizeProp,
  defaultPageSize = 10,
  onPageSizeChange,
  pageSizeOptions,
  manualPagination = false,
  rowCount,
  ...props
}: TableProps<RowData>) {
  const [sort, setSort] = useControllableState({
    value: sortProp,
    defaultValue: defaultSort,
    onChange: onSortChange,
  });
  const emitSelectionChange = useCallback(
    (keys: ReadonlyArray<Key>) => onSelectionChange?.([...keys]),
    [onSelectionChange],
  );
  const [selectedKeys, setSelectedKeys] = useControllableState({
    value: selectedKeysProp,
    defaultValue: defaultSelectedKeys,
    onChange: emitSelectionChange,
  });
  const [page, setPage] = useControllableState({
    value: pageProp,
    defaultValue: defaultPage,
    onChange: onPageChange,
  });
  const [pageSize, setPageSize] = useControllableState({
    value: pageSizeProp,
    defaultValue: defaultPageSize,
    onChange: onPageSizeChange,
  });

  const entries = useMemo<TableRowEntry<RowData>[]>(
    () =>
      data.map((row, index) => ({
        row,
        index,
        key: getRowKey(row, index, rowKey),
      })),
    [data, rowKey],
  );

  const sortedEntries = useMemo(() => {
    if (manualSorting || !sort) {
      return entries;
    }

    const sortColumn = columns.find(
      (column, index) => getColumnId(column, index) === sort.columnId,
    );

    return sortRowEntries(entries, sortColumn, sort.direction);
  }, [columns, entries, manualSorting, sort]);

  const totalRows = manualPagination
    ? (rowCount ?? data.length)
    : sortedEntries.length;
  const pageCount = getPageCount(totalRows, pageSize);
  const currentPage = clampPage(page, pageCount);
  const visibleEntries =
    pagination && !manualPagination
      ? sortedEntries.slice(
          (currentPage - 1) * pageSize,
          currentPage * pageSize,
        )
      : sortedEntries;

  const selectedSet = useMemo(() => new Set(selectedKeys), [selectedKeys]);
  const visibleSelectableKeys = visibleEntries
    .filter(entry => (isRowSelectable ? isRowSelectable(entry.row) : true))
    .map(entry => entry.key);
  const selectedVisibleCount = visibleSelectableKeys.filter(key =>
    selectedSet.has(key),
  ).length;
  const allVisibleSelected =
    visibleSelectableKeys.length > 0 &&
    selectedVisibleCount === visibleSelectableKeys.length;
  const someVisibleSelected = selectedVisibleCount > 0 && !allVisibleSelected;

  const handleSort = useCallback(
    (columnId: string) => {
      setSort(getNextSort(sort, columnId));

      if (pagination && currentPage !== 1) {
        setPage(1);
      }
    },
    [currentPage, pagination, setPage, setSort, sort],
  );

  const handleToggleAll = useCallback(() => {
    if (allVisibleSelected) {
      setSelectedKeys(
        selectedKeys.filter(key => visibleSelectableKeys.indexOf(key) === -1),
      );
    } else {
      setSelectedKeys([
        ...selectedKeys,
        ...visibleSelectableKeys.filter(key => !selectedSet.has(key)),
      ]);
    }
  }, [
    allVisibleSelected,
    selectedKeys,
    selectedSet,
    setSelectedKeys,
    visibleSelectableKeys,
  ]);

  const handleToggleRow = useCallback(
    (key: Key) => {
      setSelectedKeys(
        selectedSet.has(key)
          ? selectedKeys.filter(selected => selected !== key)
          : [...selectedKeys, key],
      );
    },
    [selectedKeys, selectedSet, setSelectedKeys],
  );

  const handlePageChange = useCallback(
    (nextPage: number) => setPage(clampPage(nextPage, pageCount)),
    [pageCount, setPage],
  );

  const handlePageSizeChange = useCallback(
    (nextPageSize: number) => {
      setPageSize(nextPageSize);

      if (currentPage !== 1) {
        setPage(1);
      }
    },
    [currentPage, setPage, setPageSize],
  );

  const contextValue = useMemo(
    () => ({ interactive, showColumnBorder, size, stickyHeader, striped }),
    [interactive, showColumnBorder, size, stickyHeader, striped],
  );

  const columnCount = columns.length + (selectable ? 1 : 0);
  const skeletonRowCount = loadingRowCount ?? (pagination ? pageSize : 5);

  let body;

  if (loading) {
    body = Array.from({ length: skeletonRowCount }, (_, rowIndex) => (
      <SkeletonRow
        key={`skeleton-${rowIndex}`}
        columns={columns}
        rowIndex={rowIndex}
        selectable={selectable}
        size={size}
      />
    ));
  } else if (visibleEntries.length === 0) {
    body = (
      <TableRow>
        <TableCell className={tableEmptyCellStyles} colSpan={columnCount}>
          {emptyMessage}
        </TableCell>
      </TableRow>
    );
  } else {
    body = visibleEntries.map(entry => {
      const isSelected = selectable && selectedSet.has(entry.key);

      return (
        <TableRow
          key={entry.key}
          data-state={isSelected ? 'selected' : undefined}
        >
          {selectable ? (
            <SelectionCell
              checked={isSelected}
              disabled={isRowSelectable ? !isRowSelectable(entry.row) : false}
              label={getRowCheckboxLabel(
                entry,
                rowKey !== undefined,
                getRowLabel,
              )}
              onToggle={handleToggleRow}
              rowKey={entry.key}
              size={size}
            />
          ) : null}
          {columns.map((column, columnIndex) => (
            <TableCell
              key={getColumnId(column, columnIndex)}
              align={column.align}
              className={column.className}
            >
              {getCellValue(entry.row, column, entry.index)}
            </TableCell>
          ))}
        </TableRow>
      );
    });
  }

  return (
    <TableContext value={contextValue}>
      <div
        className={cn(tableContainerStyles({ appearance }), containerClassName)}
      >
        <div className={tableScrollAreaStyles}>
          <table
            {...props}
            aria-busy={loading || undefined}
            className={cn(tableRootStyles({ size }), className)}
          >
            {hasContent(caption) ? (
              <TableCaption side={captionSide}>{caption}</TableCaption>
            ) : null}
            <TableHeader>
              <TableRow>
                {selectable ? (
                  <TableHead className={tableSelectionCellStyles}>
                    <Checkbox
                      aria-label='Select all rows'
                      checked={allVisibleSelected}
                      disabled={loading || visibleSelectableKeys.length === 0}
                      indeterminate={someVisibleSelected}
                      onChange={handleToggleAll}
                      size={checkboxSizes[size]}
                    />
                  </TableHead>
                ) : null}
                {columns.map((column, columnIndex) => {
                  const columnId = getColumnId(column, columnIndex);

                  return (
                    <ColumnHeader
                      key={columnId}
                      column={column}
                      columnId={columnId}
                      onSort={handleSort}
                      sort={sort}
                    />
                  );
                })}
              </TableRow>
            </TableHeader>
            <TableBody>{body}</TableBody>
            {hasContent(footer) ? <TableFooter>{footer}</TableFooter> : null}
          </table>
        </div>
        {pagination ? (
          <TablePagination
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            page={currentPage}
            pageSize={pageSize}
            pageSizeOptions={pageSizeOptions}
            rowCount={totalRows}
            selectedCount={selectable ? selectedKeys.length : undefined}
            size={size}
          />
        ) : null}
      </div>
    </TableContext>
  );
}

export const Table = TableComponent as <
  RowData extends object = Record<string, unknown>,
>(
  props: TableProps<RowData>,
) => React.JSX.Element;
