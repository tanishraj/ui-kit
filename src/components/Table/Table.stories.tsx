import { FileText } from 'lucide-react';
import { type Key, useCallback, useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '../Badge';
import { Card, CardBody, CardHeader, CardTitle } from '../Card';
import { EmptyState } from '../EmptyState';
import { Table, TableCell, TableRow } from './Table';
import type { TableColumn, TableProps } from './types';

type InvoiceStatus = 'Paid' | 'Pending' | 'Overdue' | 'Draft';

interface Invoice {
  amount: number;
  customer: string;
  email: string;
  id: string;
  issued: string;
  method: string;
  status: InvoiceStatus;
}

interface CountryRow {
  code: string;
  name: string;
  population: number;
}

const customers = [
  ['Ava Patel', 'ava@northwind.io'],
  ['Liam Chen', 'liam@acme.co'],
  ['Sofia Rossi', 'sofia@lumen.studio'],
  ['Noah Kim', 'noah@foundry.dev'],
  ['Mia Johnson', 'mia@harbor.app'],
  ['Ethan Müller', 'ethan@kraftwerk.de'],
  ['Zara Ahmed', 'zara@oasis.ae'],
] as const;
const statuses: InvoiceStatus[] = [
  'Paid',
  'Pending',
  'Paid',
  'Overdue',
  'Draft',
];
const methods = ['Card', 'Bank transfer', 'PayPal', 'ACH'];

const invoices: Invoice[] = Array.from({ length: 42 }, (_, index) => {
  const [customer, email] = customers[index % customers.length] ?? customers[0];

  return {
    id: `INV-${2040 + index}`,
    customer,
    email,
    status: statuses[(index * 3) % statuses.length] ?? 'Paid',
    method: methods[index % methods.length] ?? 'Card',
    issued: new Date(2026, 10, 28 - ((index * 5) % 60)).toISOString(),
    amount: Math.round(((index * 7919) % 4800) + 120) + (index % 4) * 0.25,
  };
});

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const statusVariant = {
  Paid: 'success',
  Pending: 'warning',
  Overdue: 'danger',
  Draft: 'default',
} as const;

// A status dot inside a quiet outlined pill reads well in dense rows.
function StatusPill({ status }: { status: InvoiceStatus }) {
  return (
    <span className='inline-flex items-center gap-1.5 rounded-full border border-subtle px-2 py-0.5 text-xs font-medium whitespace-nowrap'>
      <Badge
        role='presentation'
        size='sm'
        variant={statusVariant[status]}
        className={
          status === 'Draft' ? 'border-0 bg-default-pressed' : 'border-0'
        }
      />
      {status}
    </span>
  );
}

const invoiceColumns: TableColumn<Invoice>[] = [
  {
    accessorKey: 'id',
    header: 'Invoice',
    className: 'font-medium',
    sortable: true,
  },
  {
    accessorKey: 'customer',
    header: 'Customer',
    sortable: true,
    cell: row => (
      <span className='flex flex-col'>
        <span className='font-medium'>{row.customer}</span>
        <span className='text-xs text-caption'>{row.email}</span>
      </span>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    sortable: true,
    cell: row => <StatusPill status={row.status} />,
  },
  { accessorKey: 'method', header: 'Method' },
  {
    accessorKey: 'issued',
    header: 'Issued',
    sortable: true,
    sortValue: row => new Date(row.issued),
    cell: row => dateFormat.format(new Date(row.issued)),
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    align: 'right',
    sortable: true,
    cell: row => currency.format(row.amount),
  },
];

const simpleColumns: TableColumn<Invoice>[] = [
  { accessorKey: 'id', header: 'Invoice', className: 'font-medium' },
  { accessorKey: 'status', header: 'Status' },
  { accessorKey: 'method', header: 'Method' },
  {
    accessorKey: 'amount',
    header: 'Amount',
    align: 'right',
    cell: row => currency.format(row.amount),
  },
];

const countries: CountryRow[] = [
  ['India', 'IN', 1428627663],
  ['China', 'CN', 1425671352],
  ['United States', 'US', 339996563],
  ['Indonesia', 'ID', 277534122],
  ['Pakistan', 'PK', 240485658],
  ['Nigeria', 'NG', 223804632],
  ['Brazil', 'BR', 216422446],
  ['Bangladesh', 'BD', 172954319],
  ['Russia', 'RU', 144444359],
  ['Mexico', 'MX', 128455567],
  ['Ethiopia', 'ET', 126527060],
  ['Japan', 'JP', 123294513],
  ['Philippines', 'PH', 117337368],
  ['Egypt', 'EG', 112716598],
].map(([name, code, population]) => ({
  name: String(name),
  code: String(code),
  population: Number(population),
}));

const countryColumns: TableColumn<CountryRow>[] = [
  { accessorKey: 'name', header: 'Country', className: 'font-medium' },
  { accessorKey: 'code', header: 'ISO code' },
  {
    accessorKey: 'population',
    header: 'Population',
    align: 'right',
    cell: row => row.population.toLocaleString('en-US'),
  },
];

const getInvoiceLabel = (row: Invoice) => row.id;
const isPayable = (row: Invoice) => row.status !== 'Draft';
const recentInvoices = invoices.slice(0, 5);

const meta: Meta<TableProps<Invoice>> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A data table. Pass `columns` and `data`; add `sortable` columns, `selectable` rows with select-all, `pagination`, and a `loading` state. Each feature works controlled or uncontrolled, and `manualSorting`/`manualPagination` hand the work to a server. The `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` and `TablePagination` parts build custom tables.',
      },
    },
  },
  args: {
    caption: 'Recent invoices.',
    columns: simpleColumns,
    data: recentInvoices,
    size: 'md',
    appearance: 'outline',
    striped: false,
    interactive: false,
    stickyHeader: false,
    showColumnBorder: false,
    loading: false,
    rowKey: 'id',
  },
  argTypes: {
    caption: { control: 'text', table: { category: 'Content' } },
    captionSide: {
      control: 'inline-radio',
      options: ['top', 'bottom'],
      table: { category: 'Content' },
    },
    columns: { control: false, table: { category: 'Content' } },
    data: { control: false, table: { category: 'Content' } },
    emptyMessage: { control: 'text', table: { category: 'Content' } },
    footer: { control: false, table: { category: 'Content' } },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      table: { category: 'Appearance' },
    },
    appearance: {
      control: 'inline-radio',
      options: ['outline', 'plain'],
      table: { category: 'Appearance' },
    },
    striped: { control: 'boolean', table: { category: 'Appearance' } },
    interactive: { control: 'boolean', table: { category: 'Appearance' } },
    stickyHeader: { control: 'boolean', table: { category: 'Appearance' } },
    showColumnBorder: { control: 'boolean', table: { category: 'Appearance' } },
    loading: { control: 'boolean', table: { category: 'State' } },
    rowKey: { control: false, table: { category: 'Behavior' } },
  },
};

export default meta;

type Story = StoryObj<TableProps<Invoice>>;

export const Playground: Story = {};

export const DataTable: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Sorting, selection and pagination together. Sorting returns to the first page; select-all covers the visible page; draft invoices cannot be selected.',
      },
    },
  },
  args: {
    caption: undefined,
    columns: invoiceColumns,
    data: invoices,
    getRowLabel: getInvoiceLabel,
    interactive: true,
    isRowSelectable: isPayable,
    pagination: true,
    selectable: true,
    defaultSort: { columnId: 'issued', direction: 'desc' },
  },
};

export const Sorting: Story = {
  args: {
    caption:
      'Click a header to sort; click again to reverse, a third time to reset.',
    columns: invoiceColumns,
    data: invoices.slice(0, 8),
  },
};

const SelectionExample = () => {
  const [selected, setSelected] = useState<Key[]>(['INV-2041']);

  return (
    <Table
      caption={`${selected.length} selected: ${selected.join(', ') || 'none'}`}
      captionSide='top'
      columns={simpleColumns}
      data={invoices.slice(0, 6)}
      getRowLabel={getInvoiceLabel}
      isRowSelectable={isPayable}
      onSelectionChange={setSelected}
      rowKey='id'
      selectable
      selectedKeys={selected}
    />
  );
};

export const Selection: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Controlled selection. Each checkbox is named by `getRowLabel` ("Select INV-2041"); `isRowSelectable` disables drafts.',
      },
    },
  },
  render: () => <SelectionExample />,
};

export const Pagination: Story = {
  args: {
    caption: undefined,
    columns: simpleColumns,
    data: invoices,
    pagination: true,
    pageSizeOptions: [5, 10, 25],
    defaultPageSize: 5,
  },
};

const fetchPage = (page: number, pageSize: number) =>
  new Promise<Invoice[]>(resolve => {
    setTimeout(
      () => resolve(invoices.slice((page - 1) * pageSize, page * pageSize)),
      700,
    );
  });

const ServerSideExample = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rows, setRows] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetchPage(page, pageSize).then(result => {
      if (active) {
        setRows(result);
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [page, pageSize]);

  const handlePageChange = useCallback((next: number) => {
    setLoading(true);
    setPage(next);
  }, []);
  const handlePageSizeChange = useCallback((next: number) => {
    setLoading(true);
    setPageSize(next);
  }, []);

  return (
    <Table
      columns={simpleColumns}
      data={rows}
      loading={loading}
      manualPagination
      onPageChange={handlePageChange}
      onPageSizeChange={handlePageSizeChange}
      page={page}
      pageSize={pageSize}
      pagination
      rowCount={invoices.length}
      rowKey='id'
    />
  );
};

export const ServerSide: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`manualPagination` with `rowCount`: the table shows `data` as the current page and asks for the next one. Skeleton rows hold the layout while it loads.',
      },
    },
  },
  render: () => <ServerSideExample />,
};

export const Loading: Story = {
  args: {
    columns: invoiceColumns,
    data: [],
    loading: true,
    selectable: true,
  },
};

export const Empty: Story = {
  args: {
    caption: undefined,
    columns: simpleColumns,
    data: [],
    emptyMessage: (
      <EmptyState
        description='Invoices you create or import will appear here.'
        icon={<FileText />}
        size='sm'
        title='No invoices yet'
      />
    ),
  },
};

export const StripedInteractive: Story = {
  args: {
    interactive: true,
    striped: true,
  },
};

export const WithFooter: Story = {
  args: {
    footer: (
      <TableRow>
        <TableCell colSpan={3}>Total</TableCell>
        <TableCell align='right'>
          {currency.format(
            recentInvoices.reduce((sum, invoice) => sum + invoice.amount, 0),
          )}
        </TableCell>
      </TableRow>
    ),
  },
};

export const StickyHeader: StoryObj<TableProps<CountryRow>> = {
  args: {
    caption: 'Most populous countries, 2023.',
    captionSide: 'top',
    columns: countryColumns,
    containerClassName: 'max-h-80',
    data: countries,
    rowKey: 'code',
    stickyHeader: true,
  },
};

export const Sizes: Story = {
  render: args => (
    <div className='flex flex-col gap-6'>
      {(['sm', 'md', 'lg'] as const).map(size => (
        <Table
          {...args}
          caption={`size="${size}"`}
          data={invoices.slice(0, 3)}
          key={size}
          size={size}
        />
      ))}
    </div>
  ),
};

export const PlainInCard: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`appearance="plain"` drops the table\'s own border so it sits inside a Card.',
      },
    },
  },
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Recent invoices</CardTitle>
      </CardHeader>
      <CardBody>
        <Table
          appearance='plain'
          columns={simpleColumns}
          data={recentInvoices}
          rowKey='id'
        />
      </CardBody>
    </Card>
  ),
};
