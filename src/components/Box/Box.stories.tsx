import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from './Box';
import type { BoxProps, LayoutSpace } from './types';

const spaces: LayoutSpace[] = [0, 1, 2, 3, 4, 6, 8, 12, 16];

const tileClassName =
  'rounded-md border border-default bg-default-hovered text-center text-sm font-medium text-default';

const meta: Meta<BoxProps> = {
  title: 'Components/Layout/Box',
  component: Box,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      sort: 'none',
    },
    docs: {
      description: {
        component: `
Box is the base layout element: any HTML element (\`as\`) with padding from the theme spacing scale. Flex, Stack, Grid and Container accept the same \`as\` and padding props.

Spacing values are steps of the theme scale (\`4\` = \`calc(var(--spacing) * 4)\`, 1rem by default). Every spacing prop is responsive: pass one value, or one per breakpoint, mobile first.

\`\`\`tsx
<Box as='section' padding={{ base: 4, md: 8 }} paddingY={12}>…</Box>
\`\`\`

Responsive values are set as inline CSS variables read by fixed classes, so any value works at any breakpoint and \`className\` can still override them.
        `,
      },
    },
  },
  argTypes: {
    as: {
      control: 'select',
      options: ['div', 'section', 'article', 'main', 'aside'],
      table: {
        category: 'Element',
      },
    },
    padding: {
      control: 'select',
      options: spaces,
      table: {
        category: 'Spacing',
      },
    },
    paddingX: {
      control: 'select',
      options: spaces,
      table: {
        category: 'Spacing',
      },
    },
    paddingY: {
      control: 'select',
      options: spaces,
      table: {
        category: 'Spacing',
      },
    },
  },
  args: {
    padding: 6,
    className: tileClassName,
    children: 'Box with padding 6',
  },
};

export default meta;
type Story = StoryObj<BoxProps>;

export const Default: Story = {
  name: 'Playground',
};

export const Responsive: Story = {
  name: 'Responsive Padding',
  args: {
    padding: { base: 2, md: 6, xl: 12 },
    children: 'padding={{ base: 2, md: 6, xl: 12 }}: resize the canvas',
  },
};

export const AsElement: Story = {
  name: 'As Element',
  render: () => (
    <Box as='article' className={tileClassName} padding={4}>
      Rendered as an article element
    </Box>
  ),
};
