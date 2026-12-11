import { cva } from 'class-variance-authority';

const sizePadding = {
  sm: 'px-3 py-2',
  md: 'px-4 py-3',
  lg: 'px-5 py-4',
} as const;

const alignText = {
  left: 'text-left',
  center: 'text-center',
  // Figures line up when every digit is the same width.
  right: 'text-right tabular-nums',
} as const;

export const tableContainerStyles = cva(
  'relative flex w-full flex-col text-default',
  {
    variants: {
      appearance: {
        outline:
          'overflow-hidden rounded-lg border border-subtle bg-base shadow-xs',
        plain: 'bg-transparent',
      },
    },
    defaultVariants: {
      appearance: 'outline',
    },
  },
);

/** Scrolls the table on its own so the pager stays put below it. */
export const tableScrollAreaStyles = 'min-h-0 w-full flex-1 overflow-auto';

export const tableRootStyles = cva(
  'w-full min-w-full border-separate border-spacing-0 text-default',
  {
    variants: {
      size: {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const tableCaptionStyles = cva('px-4 text-left text-caption', {
  variants: {
    size: {
      sm: 'py-2 text-xs',
      md: 'py-3 text-sm',
      lg: 'py-3.5 text-sm',
    },
    side: {
      top: 'caption-top border-b border-subtle',
      bottom: 'caption-bottom border-t border-subtle',
    },
  },
  defaultVariants: {
    size: 'md',
    side: 'bottom',
  },
});

export const tableHeaderStyles = cva('');

export const tableBodyStyles = cva('[&>tr:last-child>td]:border-b-0', {
  variants: {
    striped: {
      true: '[&>tr:nth-child(even)]:bg-default/60',
      false: '',
    },
    interactive: {
      true: '[&>tr]:transition-colors [&>tr:hover]:bg-default-hovered/60',
      false: '',
    },
  },
  defaultVariants: {
    striped: false,
    interactive: false,
  },
});

export const tableFooterStyles = cva(
  'font-medium text-default [&>tr>td]:bg-default/60 [&>tr:first-child>td]:border-t [&>tr:first-child>td]:border-subtle [&>tr:last-child>td]:border-b-0',
);

// Selected styling sits on the cells so it wins over row hover and stripes.
export const tableRowStyles = cva(
  'data-[state=selected]:[&>td]:bg-primary/15 data-[state=selected]:hover:[&>td]:bg-primary/20',
);

export const tableHeadStyles = cva(
  'whitespace-nowrap border-b border-subtle bg-default font-medium text-caption',
  {
    variants: {
      size: {
        sm: 'px-3 py-2',
        md: 'px-4 py-2.5',
        lg: 'px-5 py-3',
      },
      align: alignText,
      stickyHeader: {
        true: 'sticky top-0 z-10',
        false: '',
      },
      showColumnBorder: {
        true: 'border-r border-subtle last:border-r-0',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      align: 'left',
      stickyHeader: false,
      showColumnBorder: false,
    },
  },
);

export const tableCellStyles = cva(
  'border-b border-subtle align-middle text-default',
  {
    variants: {
      size: sizePadding,
      align: alignText,
      showColumnBorder: {
        true: 'border-r border-subtle last:border-r-0',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      align: 'left',
      showColumnBorder: false,
    },
  },
);

/**
 * Shrinks the checkbox column to its content. `flex` takes the checkbox off
 * the text baseline so it centres in the row.
 */
export const tableSelectionCellStyles = 'w-px pr-0 [&>label]:flex';

export const tableEmptyCellStyles = 'py-12 text-center text-caption';

export const tableSortButtonStyles = cva(
  'group/sort -mx-1.5 inline-flex cursor-pointer items-center gap-1.5 rounded px-1.5 py-0.5 font-medium outline-none transition-colors hover:text-default focus-visible:ring-2 focus-visible:ring-primary',
  {
    variants: {
      active: {
        true: 'text-default',
        false: 'text-inherit',
      },
      align: {
        left: '',
        center: '',
        // Icon on the inside edge keeps right-aligned labels flush.
        right: 'flex-row-reverse',
      },
    },
    defaultVariants: {
      active: false,
      align: 'left',
    },
  },
);

export const tableSortIconStyles = cva('size-3.5 shrink-0', {
  variants: {
    active: {
      true: '',
      false: 'opacity-40 transition-opacity group-hover/sort:opacity-100',
    },
  },
  defaultVariants: {
    active: false,
  },
});

/** Varied widths so loading rows don't look like a grid of identical bars. */
export const tableSkeletonWidths = [
  'w-3/4',
  'w-1/2',
  'w-2/3',
  'w-5/6',
  'w-2/5',
];

export const tablePaginationStyles = cva(
  'flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-subtle text-caption',
  {
    variants: {
      size: {
        sm: 'px-3 py-2 text-xs',
        md: 'px-4 py-2.5 text-sm',
        lg: 'px-5 py-3 text-sm',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

// The native arrow is hidden and drawn as an icon so it lines up the same in
// every browser.
export const tablePageSizeSelectWrapperStyles = 'relative inline-flex';

export const tablePageSizeSelectStyles =
  'h-8 cursor-pointer appearance-none rounded-md border border-default bg-base py-0 pl-2.5 pr-7 text-sm text-default tabular-nums outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[var(--border-color-ring)]';

export const tablePageSizeSelectIconStyles =
  'pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-caption';
