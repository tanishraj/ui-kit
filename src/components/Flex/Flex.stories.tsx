import type { Meta, StoryObj } from '@storybook/react-vite';

import type { LayoutSpace } from '../Box';
import { Box } from '../Box';
import { Button } from '../Button';
import { Text } from '../Text';
import { Flex } from './Flex';
import type { FlexProps } from './types';

const spaces: LayoutSpace[] = [0, 1, 2, 3, 4, 6, 8, 12];
const items = ['One', 'Two', 'Three', 'Four'];

const tileClassName =
  'rounded-md border border-default bg-default-hovered text-center text-sm font-medium text-default';

const Tile = ({ label }: { label: string }) => (
  <Box className={tileClassName} paddingX={4} paddingY={3}>
    {label}
  </Box>
);

const meta: Meta<FlexProps> = {
  title: 'Components/Layout/Flex',
  component: Flex,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      sort: 'none',
    },
    docs: {
      description: {
        component: `
Flex lays children out in a row (or column) with gap, alignment and wrapping. It's the general-purpose flexbox primitive: use Stack for evenly spaced vertical lists and Grid for two-dimensional layouts.

- \`direction\`, \`gap\`, \`gapX\`, \`gapY\` and padding are responsive: \`direction={{ base: 'column', md: 'row' }}\` stacks on mobile and lines up from \`md\`.
- \`align\` sets \`align-items\`, \`justify\` sets \`justify-content\`.
- \`inline\` renders \`inline-flex\`; \`as\` renders any element (\`nav\`, \`ul\`, \`header\`…).
        `,
      },
    },
  },
  argTypes: {
    direction: {
      control: { type: 'radio' },
      options: ['row', 'column', 'row-reverse', 'column-reverse'],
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
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between', 'around', 'evenly'],
      table: {
        category: 'Layout',
      },
    },
    wrap: {
      control: { type: 'radio' },
      options: ['nowrap', 'wrap', 'wrap-reverse'],
      table: {
        category: 'Layout',
      },
    },
    inline: {
      control: 'boolean',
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
    padding: {
      control: 'select',
      options: spaces,
      table: {
        category: 'Spacing',
      },
    },
  },
  args: {
    direction: 'row',
    gap: 3,
  },
  render: args => (
    <Flex {...args}>
      {items.map(item => (
        <Tile key={item} label={item} />
      ))}
    </Flex>
  ),
};

export default meta;
type Story = StoryObj<FlexProps>;

export const Default: Story = {
  name: 'Playground',
};

export const Responsive: Story = {
  name: 'Responsive Direction',
  args: {
    direction: { base: 'column', md: 'row' },
    gap: { base: 2, md: 6 },
  },
  parameters: {
    docs: {
      description: {
        story:
          "`direction={{ base: 'column', md: 'row' }}`: a column below 768px, a row from there up.",
      },
    },
  },
};

export const Wrapping: Story = {
  name: 'Wrapping',
  render: () => (
    <Box style={{ width: 260 }}>
      <Flex gap={2} wrap='wrap'>
        {['React', 'TypeScript', 'Tailwind', 'Vitest', 'Storybook', 'Vite'].map(
          item => (
            <Tile key={item} label={item} />
          ),
        )}
      </Flex>
    </Box>
  ),
};

export const Toolbar: Story = {
  name: 'Toolbar',
  render: () => (
    <Box style={{ width: 560 }}>
      <Flex align='center' as='header' gap={4} justify='between'>
        <Text as='h2' size='lg' weight='semibold'>
          Invoices
        </Text>
        <Flex gap={2}>
          <Button appearance='outline'>Export</Button>
          <Button variant='primary'>New invoice</Button>
        </Flex>
      </Flex>
    </Box>
  ),
};
