import { createRef, type Key, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Table, TableCell, TableRow } from './Table';
import type { TableColumn, TableSortState } from './types';

interface InvoiceRow {
  amount: number;
  id: string;
  status: string;
}

const columns: TableColumn<InvoiceRow>[] = [
  { accessorKey: 'id', header: 'Invoice', className: 'font-medium' },
  { accessorKey: 'status', header: 'Status', sortable: true },
  { accessorKey: 'amount', header: 'Amount', align: 'right', sortable: true },
];

const rows: InvoiceRow[] = [
  { id: 'INV001', status: 'Paid', amount: 250 },
  { id: 'INV002', status: 'Pending', amount: 150 },
  { id: 'INV003', status: 'Unpaid', amount: 350 },
];

const manyRows: InvoiceRow[] = Array.from({ length: 25 }, (_, index) => ({
  id: `INV${`00${index + 1}`.slice(-3)}`,
  status: index % 2 === 0 ? 'Paid' : 'Pending',
  amount: (index + 1) * 10,
}));

const getInvoiceLabel = (row: InvoiceRow) => row.id;
const isNotUnpaid = (row: InvoiceRow) => row.status !== 'Unpaid';

const getBodyRows = () =>
  within(screen.getAllByRole('rowgroup')[1] as HTMLElement).getAllByRole('row');

const getColumnText = (columnIndex: number) =>
  getBodyRows().map(
    row => within(row).getAllByRole('cell')[columnIndex]?.textContent,
  );

function ControlledSelection() {
  const [selected, setSelected] = useState<Key[]>(['INV002']);

  return (
    <>
      <Table
        columns={columns}
        data={rows}
        onSelectionChange={setSelected}
        rowKey='id'
        selectable
        selectedKeys={selected}
      />
      <output>{selected.join(',')}</output>
    </>
  );
}

describe('Table', () => {
  it('renders a semantic table from columns and data', () => {
    render(
      <Table
        caption='Invoice summary'
        columns={columns}
        data={rows}
        rowKey='id'
      />,
    );

    expect(screen.getByText('Invoice summary')).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(
      screen.getByRole('columnheader', { name: 'Invoice' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '250' })).toBeInTheDocument();
  });

  it('applies sticky header and striped body variants', () => {
    render(
      <Table columns={columns} data={rows} rowKey='id' stickyHeader striped />,
    );

    expect(screen.getAllByRole('columnheader')[0]).toHaveClass(
      'sticky',
      'bg-default',
      'border-subtle',
      'text-caption',
    );
    expect(screen.getAllByRole('rowgroup')[1]).toHaveClass(
      '[&>tr:nth-child(even)]:bg-default/60',
    );
  });

  it('supports aligned cells and footer summaries', () => {
    render(
      <Table
        columns={columns}
        data={rows}
        footer={
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell />
            <TableCell align='right'>750</TableCell>
          </TableRow>
        }
        rowKey='id'
        showColumnBorder
      />,
    );

    expect(screen.getByRole('cell', { name: '250' })).toHaveClass(
      'text-right',
      'tabular-nums',
    );
    expect(screen.getByText('Total').closest('td')).toHaveClass('border-r');
    expect(screen.getByText('Total').closest('tfoot')).toHaveClass(
      'font-medium',
    );
  });

  it('draws a bordered surface by default and none when plain', () => {
    const { rerender } = render(
      <Table columns={columns} data={rows} rowKey='id' />,
    );
    const container = () =>
      screen.getByRole('table').parentElement?.parentElement;

    expect(container()).toHaveClass('border', 'border-subtle', 'bg-base');

    rerender(
      <Table appearance='plain' columns={columns} data={rows} rowKey='id' />,
    );

    expect(container()).not.toHaveClass('border');
  });

  it('renders the empty state when no rows are provided', () => {
    render(
      <Table columns={columns} data={[]} emptyMessage='No invoices found.' />,
    );

    expect(
      screen.getByRole('cell', { name: 'No invoices found.' }),
    ).toHaveAttribute('colspan', '3');
  });

  it('renders falsy caption content and accessor values', () => {
    render(
      <Table
        caption={0}
        columns={[
          { accessorKey: 'id', header: 'Invoice' },
          { accessorKey: 'amount', header: 'Amount' },
        ]}
        data={[{ id: 'INV001', amount: 0 }]}
      />,
    );

    expect(screen.getAllByText('0')).toHaveLength(2);
    expect(screen.getByRole('cell', { name: '0' })).toBeInTheDocument();
  });

  it('forwards the ref to the table element', () => {
    const ref = createRef<HTMLTableElement>();

    render(<Table columns={columns} data={rows} ref={ref} rowKey='id' />);

    expect(ref.current).toBe(screen.getByRole('table'));
  });

  it('applies column widths to header cells', () => {
    render(
      <Table
        columns={[{ accessorKey: 'id', header: 'Invoice', width: 120 }]}
        data={rows}
        rowKey='id'
      />,
    );

    expect(screen.getByRole('columnheader', { name: 'Invoice' })).toHaveStyle({
      width: '120px',
    });
  });
});

describe('Table sorting', () => {
  it('cycles a sortable column through ascending, descending and unsorted', async () => {
    const user = userEvent.setup();
    const onSortChange = vi.fn();

    render(
      <Table
        columns={columns}
        data={rows}
        onSortChange={onSortChange}
        rowKey='id'
      />,
    );

    const amountButton = screen.getByRole('button', { name: 'Amount' });
    const amountHeader = screen.getByRole('columnheader', { name: 'Amount' });

    expect(amountHeader).not.toHaveAttribute('aria-sort');

    await user.click(amountButton);
    expect(amountHeader).toHaveAttribute('aria-sort', 'ascending');
    expect(getColumnText(2)).toEqual(['150', '250', '350']);
    expect(onSortChange).toHaveBeenLastCalledWith({
      columnId: 'amount',
      direction: 'asc',
    });

    await user.click(amountButton);
    expect(amountHeader).toHaveAttribute('aria-sort', 'descending');
    expect(getColumnText(2)).toEqual(['350', '250', '150']);

    await user.click(amountButton);
    expect(amountHeader).not.toHaveAttribute('aria-sort');
    expect(getColumnText(2)).toEqual(['250', '150', '350']);
    expect(onSortChange).toHaveBeenLastCalledWith(null);
  });

  it('does not make non-sortable headers buttons', () => {
    render(<Table columns={columns} data={rows} rowKey='id' />);

    expect(
      screen.queryByRole('button', { name: 'Invoice' }),
    ).not.toBeInTheDocument();
  });

  it('sorts by sortValue and keeps empty values last', async () => {
    const user = userEvent.setup();

    render(
      <Table
        columns={[
          { accessorKey: 'id', header: 'Invoice' },
          {
            id: 'due',
            header: 'Due',
            sortable: true,
            sortValue: row => (row.due ? new Date(row.due) : null),
            cell: row => row.due ?? '—',
          },
        ]}
        data={[
          { id: 'A', due: '2026-03-01' },
          { id: 'B', due: null },
          { id: 'C', due: '2026-01-15' },
        ]}
        rowKey='id'
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Due' }));
    expect(getColumnText(0)).toEqual(['C', 'A', 'B']);

    await user.click(screen.getByRole('button', { name: 'Due' }));
    expect(getColumnText(0)).toEqual(['A', 'C', 'B']);
  });

  it('follows a controlled sort and leaves data alone with manualSorting', async () => {
    const user = userEvent.setup();
    const onSortChange = vi.fn();
    const sort: TableSortState = { columnId: 'amount', direction: 'desc' };

    render(
      <Table
        columns={columns}
        data={rows}
        manualSorting
        onSortChange={onSortChange}
        rowKey='id'
        sort={sort}
      />,
    );

    expect(
      screen.getByRole('columnheader', { name: 'Amount' }),
    ).toHaveAttribute('aria-sort', 'descending');
    expect(getColumnText(2)).toEqual(['250', '150', '350']);

    await user.click(screen.getByRole('button', { name: 'Amount' }));
    expect(onSortChange).toHaveBeenCalledWith(null);
  });
});

describe('Table selection', () => {
  it('selects rows and reports keys', async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();

    render(
      <Table
        columns={columns}
        data={rows}
        onSelectionChange={onSelectionChange}
        rowKey='id'
        selectable
      />,
    );

    const rowCheckbox = screen.getByRole('checkbox', {
      name: 'Select row INV002',
    });

    await user.click(rowCheckbox);

    expect(onSelectionChange).toHaveBeenLastCalledWith(['INV002']);
    expect(rowCheckbox).toBeChecked();
    expect(rowCheckbox.closest('tr')).toHaveAttribute('data-state', 'selected');
  });

  it('selects all, shows a mixed state, and clears all', async () => {
    const user = userEvent.setup();

    render(<Table columns={columns} data={rows} rowKey='id' selectable />);

    const selectAll = screen.getByRole('checkbox', { name: 'Select all rows' });

    await user.click(
      screen.getByRole('checkbox', { name: 'Select row INV001' }),
    );
    expect(selectAll).toHaveProperty('indeterminate', true);

    await user.click(selectAll);
    expect(selectAll).toBeChecked();
    screen
      .getAllByRole('checkbox', { name: /^Select row/ })
      .forEach(checkbox => expect(checkbox).toBeChecked());

    await user.click(selectAll);
    screen
      .getAllByRole('checkbox', { name: /^Select row/ })
      .forEach(checkbox => expect(checkbox).not.toBeChecked());
  });

  it('skips rows that cannot be selected', async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();

    render(
      <Table
        columns={columns}
        data={rows}
        getRowLabel={getInvoiceLabel}
        isRowSelectable={isNotUnpaid}
        onSelectionChange={onSelectionChange}
        rowKey='id'
        selectable
      />,
    );

    expect(
      screen.getByRole('checkbox', { name: 'Select INV003' }),
    ).toBeDisabled();

    await user.click(screen.getByRole('checkbox', { name: 'Select all rows' }));
    expect(onSelectionChange).toHaveBeenLastCalledWith(['INV001', 'INV002']);
  });

  it('works controlled', async () => {
    const user = userEvent.setup();

    render(<ControlledSelection />);

    expect(
      screen.getByRole('checkbox', { name: 'Select row INV002' }),
    ).toBeChecked();

    await user.click(
      screen.getByRole('checkbox', { name: 'Select row INV003' }),
    );
    expect(screen.getByText('INV002,INV003')).toBeInTheDocument();
  });
});

describe('Table pagination', () => {
  it('pages through rows and announces the range', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    render(
      <Table
        columns={columns}
        data={manyRows}
        onPageChange={onPageChange}
        pagination
        rowKey='id'
      />,
    );

    expect(getBodyRows()).toHaveLength(10);
    expect(screen.getByText('1–10 of 25')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Previous page' }),
    ).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Next page' }));
    await user.click(screen.getByRole('button', { name: 'Next page' }));

    expect(onPageChange).toHaveBeenLastCalledWith(3);
    expect(screen.getByText('21–25 of 25')).toBeInTheDocument();
    expect(getBodyRows()).toHaveLength(5);
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  });

  it('changes the page size and returns to the first page', async () => {
    const user = userEvent.setup();

    render(
      <Table
        columns={columns}
        data={manyRows}
        defaultPage={2}
        pagination
        rowKey='id'
      />,
    );

    expect(screen.getByText('11–20 of 25')).toBeInTheDocument();

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Rows per page' }),
      '20',
    );

    expect(screen.getByText('1–20 of 25')).toBeInTheDocument();
    expect(getBodyRows()).toHaveLength(20);
  });

  it('returns to the first page when the sort changes', async () => {
    const user = userEvent.setup();

    render(
      <Table
        columns={columns}
        data={manyRows}
        defaultPage={3}
        pagination
        rowKey='id'
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Amount' }));

    expect(screen.getByText('1–10 of 25')).toBeInTheDocument();
    expect(getColumnText(2)[0]).toBe('10');
  });

  it('selects all on the current page only and reports the count', async () => {
    const user = userEvent.setup();

    render(
      <Table
        columns={columns}
        data={manyRows}
        pagination
        rowKey='id'
        selectable
      />,
    );

    await user.click(screen.getByRole('checkbox', { name: 'Select all rows' }));

    expect(screen.getByText('10 of 25 selected')).toBeInTheDocument();
  });

  it('uses rowCount and leaves data alone with manualPagination', () => {
    render(
      <Table
        columns={columns}
        data={rows}
        manualPagination
        page={4}
        pageSize={3}
        pagination
        rowCount={30}
        rowKey='id'
      />,
    );

    expect(getBodyRows()).toHaveLength(3);
    expect(screen.getByText('10–12 of 30')).toBeInTheDocument();
  });
});

describe('Table loading', () => {
  it('shows skeleton rows and marks the table busy', () => {
    render(
      <Table
        columns={columns}
        data={rows}
        loading
        loadingRowCount={4}
        rowKey='id'
        selectable
      />,
    );

    expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true');
    expect(screen.queryByText('INV001')).not.toBeInTheDocument();
    expect(
      screen.getByRole('checkbox', { name: 'Select all rows' }),
    ).toBeDisabled();
    expect(
      screen.getByRole('table').querySelectorAll('tbody > tr'),
    ).toHaveLength(4);
  });
});
