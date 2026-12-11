import type { Meta, StoryObj } from '@storybook/react-vite';

import type { LayoutSpace } from '../Box';
import { Box } from '../Box';
import { Grid } from './Grid';
import { GridItem } from './GridItem';
import type { GridProps } from './types';

const spaces: LayoutSpace[] = [0, 1, 2, 3, 4, 6, 8];

const tileClassName =
  'rounded-md border border-default bg-default-hovered text-center text-sm font-medium text-default';

const tiles = Array.from({ length: 8 }, (_, index) => `Item ${index + 1}`);

const meta: Meta<GridProps> = {
  title: 'Components/Layout/Grid',
  component: Grid,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      sort: 'none',
    },
    docs: {
      description: {
        component: `
Grid lays children out in rows and columns. \`GridItem\` spans several columns or rows.

- \`columns\` sets equal-width columns and is responsive: \`columns={{ base: 1, sm: 2, lg: 4 }}\`.
- \`minChildWidth\` fits as many columns as there is room for, each at least that wide. No breakpoints needed. It overrides \`columns\`.
- \`GridItem\` takes \`colSpan\` and \`rowSpan\` (a number, or \`'full'\` for the whole row), also responsive.
- \`gap\`, \`gapX\` and \`gapY\` use the theme spacing scale.
        `,
      },
    },
  },
  argTypes: {
    columns: {
      control: { type: 'range', min: 1, max: 12 },
      table: {
        category: 'Layout',
      },
    },
    minChildWidth: {
      control: 'text',
      table: {
        category: 'Layout',
      },
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch', 'baseline'],
      table: {
        category: 'Layout',
      },
    },
    flow: {
      control: 'select',
      options: ['row', 'column', 'row-dense', 'column-dense'],
      table: {
        category: 'Layout',
      },
    },
    gap: {
      control: 'select',
      options: spaces,
      table: {
        category: 'Spacing',
      },
    },
  },
  args: {
    columns: 4,
    gap: 4,
  },
  render: args => (
    <Grid {...args}>
      {tiles.map(tile => (
        <Box key={tile} className={tileClassName} padding={4}>
          {tile}
        </Box>
      ))}
    </Grid>
  ),
};

export default meta;
type Story = StoryObj<GridProps>;

export const Default: Story = {
  name: 'Playground',
};

export const Responsive: Story = {
  name: 'Responsive Columns',
  args: {
    columns: { base: 1, sm: 2, lg: 4 },
  },
  parameters: {
    docs: {
      description: {
        story:
          '`columns={{ base: 1, sm: 2, lg: 4 }}`: resize the canvas to see 1, 2 and 4 columns.',
      },
    },
  },
};

export const AutoFill: Story = {
  name: 'Auto Fill',
  args: {
    minChildWidth: '12rem',
  },
  parameters: {
    docs: {
      description: {
        story:
          "`minChildWidth='12rem'`: as many columns as fit, each at least 12rem wide.",
      },
    },
  },
};

export const Spans: Story = {
  name: 'Spans',
  render: () => (
    <Grid columns={4} gap={4}>
      <GridItem className={tileClassName} colSpan='full' padding={4}>
        colSpan=&quot;full&quot;
      </GridItem>
      <GridItem
        className={tileClassName}
        colSpan={{ base: 'full', md: 3 }}
        padding={4}
      >
        {"colSpan={{ base: 'full', md: 3 }}"}
      </GridItem>
      <GridItem
        className={tileClassName}
        colSpan={{ base: 'full', md: 1 }}
        padding={4}
        rowSpan={2}
      >
        rowSpan=&#123;2&#125;
      </GridItem>
      <GridItem className={tileClassName} colSpan={2} padding={4}>
        colSpan=&#123;2&#125;
      </GridItem>
      <GridItem className={tileClassName} padding={4}>
        1
      </GridItem>
    </Grid>
  ),
};
