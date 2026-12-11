import type { Meta, StoryObj } from '@storybook/react-vite';

import type { LayoutSpace } from '../Box';
import { Box } from '../Box';
import { Divider } from '../Divider';
import { Text } from '../Text';
import { Stack } from './Stack';
import type { StackProps } from './types';

const spaces: LayoutSpace[] = [0, 1, 2, 3, 4, 6, 8, 12];
const items = ['One', 'Two', 'Three'];

const tileClassName =
  'rounded-md border border-default bg-default-hovered text-center text-sm font-medium text-default';

const Tile = ({ label }: { label: string }) => (
  <Box className={tileClassName} paddingX={4} paddingY={3}>
    {label}
  </Box>
);

const meta: Meta<StackProps> = {
  title: 'Components/Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      sort: 'none',
    },
    docs: {
      description: {
        component: `
Stack spaces its children evenly in a column (or a row). It's a Flex with \`direction='column'\` and \`gap={4}\` by default, plus an optional \`divider\` placed between children.

- Breakpoints without a \`direction\` or \`gap\` keep the defaults: \`direction={{ md: 'row' }}\` is a column below \`md\`.
- \`divider\` takes any node. Use \`<Divider />\` in a column and \`<Divider orientation='vertical' />\` in a row.
- Use \`as='ul'\` or \`as='ol'\` for lists so screen readers announce the item count.
        `,
      },
    },
  },
  argTypes: {
    direction: {
      control: { type: 'radio' },
      options: ['column', 'row', 'column-reverse', 'row-reverse'],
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
    gap: {
      control: 'select',
      options: spaces,
      table: {
        category: 'Spacing',
      },
    },
  },
  args: {
    direction: 'column',
    gap: 4,
  },
  render: args => (
    <Stack {...args}>
      {items.map(item => (
        <Tile key={item} label={item} />
      ))}
    </Stack>
  ),
};

export default meta;
type Story = StoryObj<StackProps>;

export const Default: Story = {
  name: 'Playground',
};

export const WithDivider: Story = {
  name: 'With Divider',
  render: () => (
    <Stack align='start' direction='row' gap={8}>
      <Box style={{ width: 220 }}>
        <Stack divider={<Divider />} gap={3}>
          <Text>Profile</Text>
          <Text>Notifications</Text>
          <Text>Billing</Text>
        </Stack>
      </Box>
      <Stack
        align='center'
        direction='row'
        divider={<Divider orientation='vertical' />}
        gap={3}
      >
        <Text>Docs</Text>
        <Text>Pricing</Text>
        <Text>Blog</Text>
      </Stack>
    </Stack>
  ),
};

export const Responsive: Story = {
  name: 'Responsive',
  args: {
    direction: { md: 'row' },
    gap: { base: 2, md: 6 },
  },
  parameters: {
    docs: {
      description: {
        story:
          "`direction={{ md: 'row' }}`: a column (the default) below 768px, a row from there up.",
      },
    },
  },
};

export const AsList: Story = {
  name: 'As List',
  render: () => (
    <Stack as='ol' gap={2}>
      <li>Create an account</li>
      <li>Verify your email</li>
      <li>Invite your team</li>
    </Stack>
  ),
};
