import { type ChangeEvent, useCallback, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Checkbox } from '../Checkbox';
import { PasswordInput } from './PasswordInput';
import type { PasswordInputProps } from './types';

const sizes = ['sm', 'md', 'lg'] as const;

const meta: Meta<PasswordInputProps> = {
  title: 'Components/Input/PasswordInput',
  component: PasswordInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      sort: 'none',
    },
    docs: {
      description: {
        component: `
PasswordInput is an \`Input\` with a show/hide toggle. It accepts every Input prop (label, caption, error, size, variant, fullWidth) except the trailing icon and clear options, which the toggle replaces.

Behaviour:

- Uncontrolled by default; use \`defaultVisible\` for the initial state, or \`visible\` with \`onVisibleChange\` to control it.
- The toggle keeps focus in the field, so typing continues after revealing.
- \`autoComplete\` defaults to \`current-password\`. Use \`new-password\` on sign-up and change-password forms so password managers offer to generate one.
- When disabled, the icon stays visible but the toggle is removed.

Accessibility:
- The toggle's label switches between "Show password" and "Hide password".
- A polite live region announces "Password shown" / "Password hidden" after each toggle (never on mount).
- Revealed text is never auto-capitalised, auto-corrected or spell-checked.
- All labels and messages can be translated through props.
        `,
      },
    },
  },
  decorators: [
    (Story, context) => {
      if (context.viewMode === 'docs') {
        return <Story />;
      }

      return (
        <div className='flex min-h-screen w-full items-center justify-center p-12'>
          <Story />
        </div>
      );
    },
  ],
  argTypes: {
    label: {
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    placeholder: {
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    caption: {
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
    defaultVisible: {
      control: 'boolean',
      table: {
        category: 'Behaviour',
      },
    },
    autoComplete: {
      control: { type: 'radio' },
      options: ['current-password', 'new-password'],
      table: {
        category: 'Behaviour',
      },
    },
    size: {
      control: { type: 'radio' },
      options: sizes,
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
    required: {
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
    showPasswordLabel: {
      control: 'text',
      table: {
        category: 'Accessibility',
      },
    },
    hidePasswordLabel: {
      control: 'text',
      table: {
        category: 'Accessibility',
      },
    },
    shownMessage: {
      control: 'text',
      table: {
        category: 'Accessibility',
      },
    },
    hiddenMessage: {
      control: 'text',
      table: {
        category: 'Accessibility',
      },
    },
  },
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    defaultVisible: false,
    autoComplete: 'current-password',
    size: 'md',
    fullWidth: false,
    required: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<PasswordInputProps>;

export const Default: Story = {
  name: 'Playground',
};

export const NewPassword: Story = {
  name: 'New Password',
  args: {
    label: 'New password',
    placeholder: 'Create a password',
    caption: 'At least 12 characters, including a number',
    autoComplete: 'new-password',
    required: true,
  },
};

export const WithError: Story = {
  name: 'With Error',
  args: {
    defaultValue: 'hunter2',
    error: 'Password must be at least 12 characters',
  },
};

export const Disabled: Story = {
  name: 'Disabled',
  args: {
    defaultValue: 'locked-password',
    caption: 'Managed by your organisation',
    disabled: true,
  },
};

export const Size: Story = {
  name: 'Sizes',
  render: () => (
    <div className='flex flex-col gap-4'>
      {sizes.map(size => (
        <PasswordInput
          key={size}
          size={size}
          label={`Password (${size})`}
          defaultValue='correct-horse'
        />
      ))}
    </div>
  ),
};

function ControlledExample() {
  const [visible, setVisible] = useState(false);
  const handleCheckboxChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setVisible(event.currentTarget.checked);
    },
    [],
  );

  return (
    <div className='flex flex-col gap-4'>
      <PasswordInput
        label='Password'
        defaultValue='correct-horse-battery'
        visible={visible}
        onVisibleChange={setVisible}
      />
      <Checkbox
        label='Show password'
        checked={visible}
        onChange={handleCheckboxChange}
      />
    </div>
  );
}

export const Controlled: Story = {
  name: 'Controlled',
  render: () => <ControlledExample />,
};
