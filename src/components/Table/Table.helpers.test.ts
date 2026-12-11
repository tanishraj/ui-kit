import { describe, expect, it } from 'vitest';

import {
  clampPage,
  compareSortValues,
  getNextSort,
  getPageCount,
  sortRowEntries,
} from './Table.helpers';

const entries = ['b10', 'b2', null, 'a1'].map((name, index) => ({
  row: { name },
  index,
  key: index,
}));

describe('Table helpers', () => {
  it('compares numbers, dates and text in natural order', () => {
    expect(compareSortValues(2, 10)).toBeLessThan(0);
    expect(
      compareSortValues(new Date(2026, 0, 2), new Date(2026, 0, 1)),
    ).toBeGreaterThan(0);
    expect(compareSortValues('item 2', 'item 10')).toBeLessThan(0);
    expect(compareSortValues('apple', 'Apple')).toBe(0);
    expect(compareSortValues(false, true)).toBeLessThan(0);
  });

  it('sorts entries stably with empty values last in both directions', () => {
    const column = { accessorKey: 'name' as const, header: 'Name' };

    expect(sortRowEntries(entries, column, 'asc').map(e => e.row.name)).toEqual(
      ['a1', 'b2', 'b10', null],
    );
    expect(
      sortRowEntries(entries, column, 'desc').map(e => e.row.name),
    ).toEqual(['b10', 'b2', 'a1', null]);
  });

  it('uses sortFn when given and returns entries unchanged without a column', () => {
    const byLength = {
      header: 'Name',
      sortFn: (a: { name: string | null }, b: { name: string | null }) =>
        (a.name?.length ?? 0) - (b.name?.length ?? 0),
    };

    expect(sortRowEntries(entries, byLength, 'asc').map(e => e.key)).toEqual([
      2, 1, 3, 0,
    ]);
    expect(sortRowEntries(entries, undefined, 'asc')).toBe(entries);
  });

  it('cycles sort state per column', () => {
    expect(getNextSort(null, 'a')).toEqual({ columnId: 'a', direction: 'asc' });
    expect(getNextSort({ columnId: 'a', direction: 'asc' }, 'a')).toEqual({
      columnId: 'a',
      direction: 'desc',
    });
    expect(getNextSort({ columnId: 'a', direction: 'desc' }, 'a')).toBeNull();
    expect(getNextSort({ columnId: 'a', direction: 'desc' }, 'b')).toEqual({
      columnId: 'b',
      direction: 'asc',
    });
  });

  it('counts and clamps pages', () => {
    expect(getPageCount(0, 10)).toBe(1);
    expect(getPageCount(25, 10)).toBe(3);
    expect(clampPage(0, 3)).toBe(1);
    expect(clampPage(9, 3)).toBe(3);
  });
});
