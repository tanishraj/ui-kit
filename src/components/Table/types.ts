import type {
  ComponentPropsWithRef,
  CSSProperties,
  Key,
  ReactNode,
} from 'react';

import type { InputSizes } from '../Input/types';

export type TableSizes = InputSizes;
export type TableAlign = 'left' | 'center' | 'right';
export type TableAppearance = 'outline' | 'plain';
export type TableSortDirection = 'asc' | 'desc';

export interface TableSortState {
  columnId: string;
  direction: TableSortDirection;
}

/** Values the built-in comparator understands. `null`/`undefined` sort last. */
export type TableSortValue =
  | string
  | number
  | boolean
  | Date
  | null
  | undefined;

export interface TableColumn<RowData> {
  accessorKey?: keyof RowData;
  align?: TableAlign;
  cell?: (row: RowData, rowIndex: number) => ReactNode;
  className?: string;
  header: ReactNode;
  headerClassName?: string;
  /** Identifies the column in sort state. Defaults to `accessorKey`. */
  id?: string;
  /** Makes the header a button that cycles ascending, descending and unsorted. */
  sortable?: boolean;
  /** Value to sort by, when it differs from `row[accessorKey]` (e.g. a date string). */
  sortValue?: (row: RowData) => TableSortValue;
  /** Full ascending comparator; overrides `sortValue`. */
  sortFn?: (a: RowData, b: RowData) => number;
  width?: CSSProperties['width'];
}

export interface TableProps<
  RowData extends object = Record<string, unknown>,
> extends Omit<ComponentPropsWithRef<'table'>, 'children'> {
  /** `outline` draws a bordered surface; `plain` drops it, e.g. inside a Card. */
  appearance?: TableAppearance;
  caption?: ReactNode;
  captionSide?: 'top' | 'bottom';
  columns: TableColumn<RowData>[];
  containerClassName?: string;
  data: RowData[];
  emptyMessage?: ReactNode;
  footer?: ReactNode;
  interactive?: boolean;
  /** Identifies rows for React keys and selection. Defaults to the row's index in `data`. */
  rowKey?: keyof RowData | ((row: RowData, index: number) => Key);
  showColumnBorder?: boolean;
  size?: TableSizes;
  stickyHeader?: boolean;
  striped?: boolean;

  /** Shows skeleton rows and sets `aria-busy`. */
  loading?: boolean;
  /** Skeleton rows while loading. Defaults to the page size, or 5. */
  loadingRowCount?: number;

  /** Current sort, or `null` for none. Pair with `onSortChange` to control it. */
  sort?: TableSortState | null;
  defaultSort?: TableSortState | null;
  onSortChange?: (sort: TableSortState | null) => void;
  /** `data` is already sorted (e.g. by the server); only report sort changes. */
  manualSorting?: boolean;

  /** Adds a checkbox column with select-all for the visible rows. */
  selectable?: boolean;
  selectedKeys?: ReadonlyArray<Key>;
  defaultSelectedKeys?: ReadonlyArray<Key>;
  onSelectionChange?: (keys: Key[]) => void;
  isRowSelectable?: (row: RowData) => boolean;
  /** Accessible name for a row's checkbox, e.g. the invoice number. */
  getRowLabel?: (row: RowData, index: number) => string;

  /** Shows a pager below the table. */
  pagination?: boolean;
  /** 1-based page. Pair with `onPageChange` to control it. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  pageSize?: number;
  defaultPageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: ReadonlyArray<number>;
  /** `data` is already the current page (e.g. from the server); pass `rowCount`. */
  manualPagination?: boolean;
  /** Total rows across all pages, for `manualPagination`. */
  rowCount?: number;
}

export interface TablePaginationProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children'
> {
  /** 1-based current page. */
  page: number;
  pageSize: number;
  rowCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: ((pageSize: number) => void) | undefined;
  pageSizeOptions?: ReadonlyArray<number> | undefined;
  /** Shows "n of total selected" on the left. */
  selectedCount?: number | undefined;
  size?: TableSizes | undefined;
}

export interface TableCaptionProps extends ComponentPropsWithRef<'caption'> {
  side?: 'top' | 'bottom';
}

export interface TableCellProps extends ComponentPropsWithRef<'td'> {
  align?: TableAlign | undefined;
}

export interface TableHeadProps extends ComponentPropsWithRef<'th'> {
  align?: TableAlign | undefined;
}

export interface TableContextValue {
  interactive: boolean;
  showColumnBorder: boolean;
  size: TableSizes;
  stickyHeader: boolean;
  striped: boolean;
}

export interface TableSectionProps extends ComponentPropsWithRef<'tbody'> {
  children: ReactNode;
}
