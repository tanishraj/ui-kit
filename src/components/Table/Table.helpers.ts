import type { Key, ReactNode } from 'react';

import type {
  TableColumn,
  TableSortDirection,
  TableSortState,
  TableSortValue,
} from './types';

export interface TableRowEntry<RowData> {
  row: RowData;
  /** Index in the original `data` array. */
  index: number;
  key: Key;
}

export const getColumnId = <RowData extends object>(
  column: TableColumn<RowData>,
  index: number,
) => {
  if (column.id) {
    return column.id;
  }

  if (typeof column.accessorKey === 'string') {
    return column.accessorKey;
  }

  return `column-${index}`;
};

export const getRowKey = <RowData extends object>(
  row: RowData,
  rowIndex: number,
  rowKey?: keyof RowData | ((row: RowData, index: number) => Key),
): Key => {
  if (typeof rowKey === 'function') {
    return rowKey(row, rowIndex);
  }

  if (rowKey) {
    return row[rowKey] as Key;
  }

  return rowIndex;
};

export const getCellValue = <RowData extends object>(
  row: RowData,
  column: TableColumn<RowData>,
  rowIndex: number,
) => {
  if (column.cell) {
    return column.cell(row, rowIndex);
  }

  if (column.accessorKey) {
    return row[column.accessorKey] as ReactNode;
  }

  return null;
};

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: 'base',
});

const isEmpty = (value: TableSortValue) =>
  value === null || value === undefined || value === '';

const toComparable = (value: TableSortValue) => {
  if (value instanceof Date) {
    return value.getTime();
  }

  if (typeof value === 'boolean') {
    return value ? 1 : 0;
  }

  return value;
};

/** Ascending comparison: numbers and dates numerically, text with natural order. */
export const compareSortValues = (a: TableSortValue, b: TableSortValue) => {
  const left = toComparable(a);
  const right = toComparable(b);

  if (typeof left === 'number' && typeof right === 'number') {
    return left - right;
  }

  return collator.compare(String(left), String(right));
};

const getSortValue = <RowData extends object>(
  row: RowData,
  column: TableColumn<RowData>,
): TableSortValue => {
  if (column.sortValue) {
    return column.sortValue(row);
  }

  if (column.accessorKey) {
    return row[column.accessorKey] as TableSortValue;
  }

  return undefined;
};

/**
 * Stable sort of row entries. Empty values stay last in both directions so
 * they never crowd the top of a descending sort.
 */
export const sortRowEntries = <RowData extends object>(
  entries: TableRowEntry<RowData>[],
  column: TableColumn<RowData> | undefined,
  direction: TableSortDirection,
) => {
  if (!column) {
    return entries;
  }

  const factor = direction === 'asc' ? 1 : -1;

  return entries
    .map((entry, position) => ({ entry, position }))
    .sort((a, b) => {
      let result: number;

      if (column.sortFn) {
        result = column.sortFn(a.entry.row, b.entry.row) * factor;
      } else {
        const left = getSortValue(a.entry.row, column);
        const right = getSortValue(b.entry.row, column);
        const leftEmpty = isEmpty(left);
        const rightEmpty = isEmpty(right);

        if (leftEmpty || rightEmpty) {
          result = Number(leftEmpty) - Number(rightEmpty);
        } else {
          result = compareSortValues(left, right) * factor;
        }
      }

      return result === 0 ? a.position - b.position : result;
    })
    .map(({ entry }) => entry);
};

/** Header click: a new column starts ascending; the same column goes asc → desc → none. */
export const getNextSort = (
  current: TableSortState | null,
  columnId: string,
): TableSortState | null => {
  if (!current || current.columnId !== columnId) {
    return { columnId, direction: 'asc' };
  }

  if (current.direction === 'asc') {
    return { columnId, direction: 'desc' };
  }

  return null;
};

export const getPageCount = (rowCount: number, pageSize: number) =>
  Math.max(1, Math.ceil(rowCount / Math.max(1, pageSize)));

export const clampPage = (page: number, pageCount: number) =>
  Math.min(Math.max(1, Math.floor(page)), pageCount);
