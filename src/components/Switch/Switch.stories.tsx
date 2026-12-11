import { useCallback, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box';
import { Divider } from '../Divider';
import { Stack } from '../Stack';
import { Text } from '../Text';
import { Switch } from './Switch';
import type { SwitchProps } from './types';

const sizes = ['sm', 'md', 'lg'] as const;
const variants = ['primary', 'info', 'success', 'warning', 'danger'] as const;

const meta: Meta<SwitchProps> = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      sort: 'none',
    },
    docs: {
      description: {
        component: `
Switch turns a setting on or off, usually taking effect immediately. Use a Checkbox instead when the choice is submitted later with a form, or is one of several options.

Behaviour:

- A native \`<input type="checkbox" role="switch">\`: uncontrolled with \`defaultChecked\`, or controlled with \`checked\` and \`onCheckedChange\` (\`onChange\` still receives the event). It submits with forms like a checkbox.
- \`labelPosition="start"\` with \`fullWidth\` makes a settings row: label on the left, switch on the right.
- \`loading\` shows a spinner in the thumb and ignores toggles while a change is saved. The switch stays focusable and is announced as busy.

Accessibility:

- Announced as a switch with its on/off state; Space toggles it, and clicking the label toggles it too.
- The off track meets 3:1 contrast against light and dark backgrounds. \`showIcons\` adds a check or cross so the state isn't shown by colour and position alone.
- \`description\` and \`error\` are linked with \`aria-describedby\`; an error also sets \`aria-invalid\` and \`aria-errormessage\`.
- The thumb slides the other way in right-to-left layouts, and the animation turns off with reduced motion.
        `,
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    description: {
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    error: {
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    variant: {
      control: 'select',
      options: variants,
      table: {
        category: 'Appearance',
      },
    },
    size: {
      control: { type: 'radio' },
      options: sizes,
      table: {
        category: 'Appearance',
      },
    },
    labelPosition: {
      control: { type: 'radio' },
      options: ['end', 'start'],
      table: {
        category: 'Appearance',
      },
    },
    fullWidth: {
      control: 'boolean',
      table: {
        category: 'Appearance',
      },
    },
    showIcons: {
      control: 'boolean',
      table: {
        category: 'Appearance',
      },
    },
    defaultChecked: {
      control: 'boolean',
      table: {
        category: 'State',
      },
    },
    loading: {
      control: 'boolean',
      table: {
        category: 'State',
      },
    },
    disabled: {
      control: 'boolean',
      table: {
        category: 'State',
      },
    },
    required: {
      control: 'boolean',
      table: {
        category: 'State',
      },
    },
  },
  args: {
    label: 'Email notifications',
    variant: 'primary',
    size: 'md',
    labelPosition: 'end',
    fullWidth: false,
    showIcons: false,
    defaultChecked: false,
    loading: false,
    disabled: false,
    required: false,
  },
};

export default meta;
type Story = StoryObj<SwitchProps>;

export const Default: Story = {
  name: 'Playground',
};

export const WithDescription: Story = {
  name: 'With Description',
  args: {
    label: 'Weekly digest',
    description: 'A summary of activity in your projects, every Monday.',
    defaultChecked: true,
  },
};

export const Variants: Story = {
  name: 'Variants',
  render: () => (
    <Stack gap={3}>
      {variants.map(variant => (
        <Switch
          key={variant}
          defaultChecked
          label={variant}
          variant={variant}
        />
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <Stack gap={3}>
      {sizes.map(size => (
        <Switch
          key={size}
          defaultChecked
          description='Description text'
          label={`Size ${size}`}
          size={size}
        />
      ))}
    </Stack>
  ),
};

export const WithIcons: Story = {
  name: 'With Icons',
  render: () => (
    <Stack direction='row' gap={6}>
      <Switch label='Off' showIcons />
      <Switch defaultChecked label='On' showIcons />
      <Switch defaultChecked label='Large' showIcons size='lg' />
    </Stack>
  ),
};

const settings = [
  {
    label: 'Push notifications',
    description: 'Alerts on your phone for mentions and replies.',
    defaultChecked: true,
  },
  {
    label: 'Email notifications',
    description: 'A copy of every alert, sent to your inbox.',
    defaultChecked: false,
  },
  {
    label: 'Marketing emails',
    description: 'Product news and offers, about once a month.',
    defaultChecked: false,
  },
];

export const SettingsList: Story = {
  name: 'Settings List',
  render: () => (
    <Box style={{ width: 420 }}>
      <Stack divider={<Divider />} gap={4}>
        {settings.map(setting => (
          <Switch
            key={setting.label}
            fullWidth
            labelPosition='start'
            {...setting}
          />
        ))}
      </Stack>
    </Box>
  ),
};

function LoadingExample() {
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);
  const handleCheckedChange = useCallback((next: boolean) => {
    setChecked(next);
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  }, []);

  return (
    <Stack gap={2}>
      <Switch
        checked={checked}
        description={saving ? 'Saving…' : 'Saved'}
        label='Two-factor authentication'
        loading={saving}
        onCheckedChange={handleCheckedChange}
      />
      <Text color='caption' size='sm'>
        Toggling simulates a 1.5s save; further toggles are ignored meanwhile.
      </Text>
    </Stack>
  );
}

export const Loading: Story = {
  name: 'Loading',
  render: () => <LoadingExample />,
};

export const WithError: Story = {
  name: 'With Error',
  args: {
    label: 'Share usage data',
    description: 'Helps us improve the product.',
    error: 'Your organisation requires this setting.',
    required: true,
  },
};

export const Disabled: Story = {
  name: 'Disabled',
  render: () => (
    <Stack gap={3}>
      <Switch disabled label='Disabled off' />
      <Switch defaultChecked disabled label='Disabled on' />
    </Stack>
  ),
};
