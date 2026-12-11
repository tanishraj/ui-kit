import { Bold, Italic, Mic, MicOff, Star, Underline } from 'lucide-react';
import { useCallback, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';

import { Stack } from '../Stack';
import { Text } from '../Text';
import { ToggleButton } from './ToggleButton';
import type { ToggleButtonProps } from './types';

const sizes = ['sm', 'md', 'lg'] as const;
const variants = [
  'default',
  'primary',
  'info',
  'success',
  'warning',
  'danger',
] as const;
const appearances = ['ghost', 'outline', 'dashed', 'filled'] as const;

const ToggleButtonPlayground = (args: ToggleButtonProps) => {
  const [, updateArgs] = useArgs<ToggleButtonProps>();
  const handlePressedChange = useCallback(
    (pressed: boolean) => updateArgs({ pressed }),
    [updateArgs],
  );

  return <ToggleButton {...args} onPressedChange={handlePressedChange} />;
};

const meta: Meta<ToggleButtonProps> = {
  title: 'Components/ToggleButton',
  component: ToggleButton,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A button that stays pressed, such as Bold or Mute. It exposes `aria-pressed`, so keep its label the same in both states. Unpressed toggles stay neutral; `variant` sets the colour of the pressed state. For a set of related toggles use `ToggleGroup`.',
      },
    },
  },
  argTypes: {
    pressed: { control: 'boolean', table: { category: 'State' } },
    disabled: { control: 'boolean', table: { category: 'State' } },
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
      options: sizes,
      table: { category: 'Appearance' },
    },
    shape: {
      control: 'inline-radio',
      options: ['squared', 'rounded'],
      table: { category: 'Appearance' },
    },
    children: { control: 'text', table: { category: 'Content' } },
  },
  args: {
    children: 'Bold',
    leadingIcon: Bold,
    pressed: false,
    variant: 'default',
    appearance: 'ghost',
    size: 'md',
    shape: 'squared',
  },
};

export default meta;

type Story = StoryObj<ToggleButtonProps>;

export const Playground: Story = {
  render: ToggleButtonPlayground,
};

export const Variants: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Each variant pressed, next to an unpressed toggle.',
      },
    },
  },
  render: () => (
    <Stack gap={2}>
      {variants.map(variant => (
        <Stack align='center' direction='row' gap={2} key={variant}>
          <ToggleButton leadingIcon={Star} variant={variant}>
            Off
          </ToggleButton>
          <ToggleButton defaultPressed leadingIcon={Star} variant={variant}>
            {variant}
          </ToggleButton>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Appearances: Story = {
  render: () => (
    <Stack gap={2}>
      {appearances.map(appearance => (
        <Stack align='center' direction='row' gap={2} key={appearance}>
          <ToggleButton appearance={appearance} variant='primary'>
            {appearance}
          </ToggleButton>
          <ToggleButton
            appearance={appearance}
            defaultPressed
            variant='primary'
          >
            {appearance} pressed
          </ToggleButton>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Stack align='center' direction='row' gap={2}>
      {sizes.map(size => (
        <ToggleButton defaultPressed key={size} leadingIcon={Bold} size={size}>
          {size}
        </ToggleButton>
      ))}
    </Stack>
  ),
};

export const IconOnly: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Icon-only toggles need an `aria-label`. These are three independent toggles; for keyboard navigation between them use `ToggleGroup type="multiple"`.',
      },
    },
  },
  render: () => (
    <Stack direction='row' gap={1}>
      <ToggleButton aria-label='Bold' defaultPressed leadingIcon={Bold} />
      <ToggleButton aria-label='Italic' leadingIcon={Italic} />
      <ToggleButton aria-label='Underline' leadingIcon={Underline} />
    </Stack>
  ),
};

const MuteExample = () => {
  const [muted, setMuted] = useState(false);

  return (
    <Stack align='center' direction='row' gap={2}>
      <ToggleButton
        appearance='outline'
        leadingIcon={muted ? MicOff : Mic}
        onPressedChange={setMuted}
        pressed={muted}
        variant='danger'
      >
        Mute
      </ToggleButton>
      <Text>{muted ? 'Microphone off' : 'Microphone on'}</Text>
    </Stack>
  );
};

export const Controlled: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The label stays "Mute" in both states; screen readers announce the pressed state instead.',
      },
    },
  },
  render: () => <MuteExample />,
};

export const Disabled: Story = {
  render: () => (
    <Stack direction='row' gap={2}>
      <ToggleButton disabled leadingIcon={Bold}>
        Bold
      </ToggleButton>
      <ToggleButton
        defaultPressed
        disabled
        leadingIcon={Bold}
        variant='primary'
      >
        Bold
      </ToggleButton>
    </Stack>
  ),
};
