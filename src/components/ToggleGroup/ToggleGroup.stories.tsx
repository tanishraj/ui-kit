import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Grid2x2,
  Italic,
  List,
  Strikethrough,
  Underline,
} from 'lucide-react';
import { useCallback, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';

import { Stack } from '../Stack';
import { Text } from '../Text';
import { ToggleGroup } from './ToggleGroup';
import { ToggleGroupItem } from './ToggleGroupItem';
import type { ToggleGroupSingleProps } from './types';

const variants = [
  'default',
  'primary',
  'info',
  'success',
  'warning',
  'danger',
] as const;
const appearances = ['ghost', 'outline', 'dashed', 'filled'] as const;

const AlignmentItems = () => (
  <>
    <ToggleGroupItem leadingIcon={AlignLeft} value='left'>
      Left
    </ToggleGroupItem>
    <ToggleGroupItem leadingIcon={AlignCenter} value='center'>
      Center
    </ToggleGroupItem>
    <ToggleGroupItem leadingIcon={AlignRight} value='right'>
      Right
    </ToggleGroupItem>
  </>
);

const ToggleGroupPlayground = (args: ToggleGroupSingleProps) => {
  const [, updateArgs] = useArgs<ToggleGroupSingleProps>();
  const handleValueChange = useCallback(
    (value: string | null) => updateArgs({ value }),
    [updateArgs],
  );

  return (
    <ToggleGroup {...args} onValueChange={handleValueChange}>
      <AlignmentItems />
    </ToggleGroup>
  );
};

const meta: Meta<ToggleGroupSingleProps> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A set of toggle buttons. `type="single"` is a radio group: one item pressed, and arrow keys move the selection. `type="multiple"` is a group of independent toggles: arrow keys move focus and Space or Enter toggles. Only one item is in the tab order. Items join into one segmented control by default; set `attached={false}` for spaced buttons.',
      },
    },
  },
  argTypes: {
    value: {
      control: 'inline-radio',
      options: ['left', 'center', 'right'],
      table: { category: 'State' },
    },
    allowDeselect: { control: 'boolean', table: { category: 'State' } },
    disabled: { control: 'boolean', table: { category: 'State' } },
    loop: { control: 'boolean', table: { category: 'Behaviour' } },
    orientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
      table: { category: 'Layout' },
    },
    attached: { control: 'boolean', table: { category: 'Layout' } },
    fullWidth: { control: 'boolean', table: { category: 'Layout' } },
    variant: {
      control: 'select',
      options: variants,
      table: { category: 'Appearance' },
    },
    appearance: {
      control: 'select',
      options: appearances,
      table: { category: 'Appearance' },
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      table: { category: 'Appearance' },
    },
    shape: {
      control: 'inline-radio',
      options: ['squared', 'rounded'],
      table: { category: 'Appearance' },
    },
  },
  args: {
    'aria-label': 'Text alignment',
    value: 'left',
    allowDeselect: false,
    disabled: false,
    loop: true,
    orientation: 'horizontal',
    attached: true,
    fullWidth: false,
    variant: 'default',
    appearance: 'ghost',
    size: 'md',
    shape: 'squared',
  },
};

export default meta;

type Story = StoryObj<ToggleGroupSingleProps>;

export const Playground: Story = {
  render: ToggleGroupPlayground,
};

const FormattingExample = () => {
  const [value, setValue] = useState<string[]>(['bold']);

  return (
    <Stack gap={2}>
      <ToggleGroup
        aria-label='Text formatting'
        onValueChange={setValue}
        type='multiple'
        value={value}
      >
        <ToggleGroupItem aria-label='Bold' leadingIcon={Bold} value='bold' />
        <ToggleGroupItem
          aria-label='Italic'
          leadingIcon={Italic}
          value='italic'
        />
        <ToggleGroupItem
          aria-label='Underline'
          leadingIcon={Underline}
          value='underline'
        />
        <ToggleGroupItem
          aria-label='Strikethrough'
          leadingIcon={Strikethrough}
          value='strikethrough'
        />
      </ToggleGroup>
      <Text className='text-caption'>
        Pressed: {value.length > 0 ? value.join(', ') : 'none'}
      </Text>
    </Stack>
  );
};

export const Multiple: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Any number of items can be pressed. Icon-only items need an `aria-label`.',
      },
    },
  },
  render: () => <FormattingExample />,
};

export const Variants: Story = {
  render: () => (
    <Stack gap={2}>
      {variants.map(variant => (
        <ToggleGroup
          aria-label={`${variant} alignment`}
          defaultValue='center'
          key={variant}
          variant={variant}
        >
          <AlignmentItems />
        </ToggleGroup>
      ))}
    </Stack>
  ),
};

export const Appearances: Story = {
  render: () => (
    <Stack gap={4}>
      {appearances.map(appearance => (
        <Stack direction='row' gap={4} key={appearance}>
          <ToggleGroup
            appearance={appearance}
            aria-label={`${appearance} attached`}
            defaultValue='left'
            variant='primary'
          >
            <AlignmentItems />
          </ToggleGroup>
          <ToggleGroup
            appearance={appearance}
            aria-label={`${appearance} spaced`}
            attached={false}
            defaultValue='left'
            variant='primary'
          >
            <AlignmentItems />
          </ToggleGroup>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Stack gap={2}>
      {(['sm', 'md', 'lg'] as const).map(size => (
        <ToggleGroup
          aria-label={`${size} alignment`}
          defaultValue='left'
          key={size}
          size={size}
        >
          <AlignmentItems />
        </ToggleGroup>
      ))}
    </Stack>
  ),
};

export const RoundedShape: Story = {
  render: () => (
    <Stack gap={2}>
      <ToggleGroup
        aria-label='View'
        defaultValue='list'
        shape='rounded'
        variant='primary'
      >
        <ToggleGroupItem leadingIcon={List} value='list'>
          List
        </ToggleGroupItem>
        <ToggleGroupItem leadingIcon={Grid2x2} value='grid'>
          Grid
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        appearance='outline'
        aria-label='View, spaced'
        attached={false}
        defaultValue='grid'
        shape='rounded'
        variant='primary'
      >
        <ToggleGroupItem leadingIcon={List} value='list'>
          List
        </ToggleGroupItem>
        <ToggleGroupItem leadingIcon={Grid2x2} value='grid'>
          Grid
        </ToggleGroupItem>
      </ToggleGroup>
    </Stack>
  ),
};

export const Vertical: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Up and Down arrows move between items.',
      },
    },
  },
  render: () => (
    <ToggleGroup
      aria-label='Alignment'
      defaultValue='left'
      orientation='vertical'
    >
      <AlignmentItems />
    </ToggleGroup>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div style={{ maxWidth: 480 }}>
      <ToggleGroup
        aria-label='Billing period'
        defaultValue='monthly'
        fullWidth
        variant='primary'
      >
        <ToggleGroupItem value='monthly'>Monthly</ToggleGroupItem>
        <ToggleGroupItem value='yearly'>Yearly</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
};

export const AllowDeselect: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'By default the pressed item stays pressed when clicked. With `allowDeselect`, clicking it leaves none pressed.',
      },
    },
  },
  render: () => (
    <ToggleGroup aria-label='Alignment' allowDeselect defaultValue='left'>
      <AlignmentItems />
    </ToggleGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Stack gap={2}>
      <ToggleGroup aria-label='Alignment' defaultValue='left'>
        <ToggleGroupItem leadingIcon={AlignLeft} value='left'>
          Left
        </ToggleGroupItem>
        <ToggleGroupItem disabled leadingIcon={AlignCenter} value='center'>
          Center
        </ToggleGroupItem>
        <ToggleGroupItem leadingIcon={AlignRight} value='right'>
          Right
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label='Alignment, disabled'
        defaultValue='left'
        disabled
      >
        <AlignmentItems />
      </ToggleGroup>
    </Stack>
  ),
};
