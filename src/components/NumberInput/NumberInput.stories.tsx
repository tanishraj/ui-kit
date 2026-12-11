import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Text } from '../Text';
import { NumberInput } from './NumberInput';
import type { NumberInputProps } from './types';

const sizes = ['sm', 'md', 'lg'] as const;
const controlOptions = ['stacked', 'split', 'none'] as const;

const meta: Meta<NumberInputProps> = {
  title: 'Components/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      sort: 'none',
    },
    docs: {
      description: {
        component: `
NumberInput is a text field for numbers with stepper buttons. It accepts the Input props for label, caption, error, size, variant, fullWidth and leading icon. The value is a \`number\` (or \`null\` when empty), not a string.

Behaviour:

- Typed text is committed on blur and on Enter: it is parsed, clamped to \`min\`/\`max\`, rounded to what the format shows, and reported through \`onValueChange\`. Text that isn't a number reverts; Escape discards the edit.
- Arrow keys and the stepper buttons move by \`step\` and snap to its grid (counted from \`min\`). Page Up/Down and Shift+Arrow move by \`largeStep\` (default \`step × 10\`). Home and End jump to \`min\` and \`max\` when set.
- Holding a stepper button repeats; buttons disable at the bounds.
- \`formatOptions\` takes \`Intl.NumberFormat\` options (currency, percent, fraction digits), and \`locale\` sets the separators for display and typing.
- With \`name\`, a hidden input submits the raw number, so forms receive \`1234.5\` rather than \`$1,234.50\`.

Accessibility:

- The field is a \`spinbutton\` with \`aria-valuenow\`, \`aria-valuemin\`, \`aria-valuemax\` and the formatted text as \`aria-valuetext\`.
- Stepper buttons are skipped by Tab (the arrow keys do the same job) and stay usable with a pointer or screen reader. Their labels can be translated.
- On mobile, a numeric or decimal keypad opens when negative values aren't allowed. Otherwise the full keyboard opens, because keypads have no minus key.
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
    min: {
      control: 'number',
      table: {
        category: 'Behaviour',
      },
    },
    max: {
      control: 'number',
      table: {
        category: 'Behaviour',
      },
    },
    step: {
      control: 'number',
      table: {
        category: 'Behaviour',
      },
    },
    largeStep: {
      control: 'number',
      table: {
        category: 'Behaviour',
      },
    },
    locale: {
      control: 'text',
      table: {
        category: 'Behaviour',
      },
    },
    controls: {
      control: { type: 'radio' },
      options: controlOptions,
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
    readOnly: {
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
    incrementLabel: {
      control: 'text',
      table: {
        category: 'Accessibility',
      },
    },
    decrementLabel: {
      control: 'text',
      table: {
        category: 'Accessibility',
      },
    },
  },
  args: {
    label: 'Quantity',
    defaultValue: 1,
    step: 1,
    controls: 'stacked',
    size: 'md',
    fullWidth: false,
    required: false,
    readOnly: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<NumberInputProps>;

export const Default: Story = {
  name: 'Playground',
  args: {
    min: 0,
    max: 99,
  },
};

export const Controls: Story = {
  name: 'Controls',
  render: () => (
    <div className='flex flex-col gap-4'>
      {controlOptions.map(controls => (
        <NumberInput
          key={controls}
          controls={controls}
          defaultValue={3}
          label={`controls="${controls}"`}
          min={0}
        />
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <div className='flex flex-col gap-4'>
      {sizes.map(size => (
        <div key={size} className='flex gap-4'>
          <NumberInput
            defaultValue={12}
            label={`Stacked (${size})`}
            size={size}
          />
          <NumberInput
            controls='split'
            defaultValue={12}
            label={`Split (${size})`}
            size={size}
          />
        </div>
      ))}
    </div>
  ),
};

export const Currency: Story = {
  name: 'Currency',
  args: {
    label: 'Price',
    defaultValue: 1234.5,
    min: 0,
    step: 0.5,
    locale: 'en-US',
    formatOptions: { style: 'currency', currency: 'USD' },
    caption: 'Type 1234.567: it is rounded to cents on blur',
  },
};

export const Percent: Story = {
  name: 'Percent',
  args: {
    label: 'Discount',
    defaultValue: 0.15,
    min: 0,
    max: 1,
    step: 0.05,
    formatOptions: { style: 'percent' },
    caption: 'Stored as 0–1; shown as a percentage',
  },
};

export const Locale: Story = {
  name: 'Locale',
  args: {
    label: 'Betrag (de-DE)',
    defaultValue: 1234.56,
    step: 0.01,
    locale: 'de-DE',
    formatOptions: { style: 'currency', currency: 'EUR' },
    caption: 'Uses "." for thousands and "," for decimals',
  },
};

export const WithError: Story = {
  name: 'With Error',
  args: {
    defaultValue: 0,
    min: 0,
    error: 'Choose at least one',
  },
};

export const Disabled: Story = {
  name: 'Disabled',
  args: {
    defaultValue: 4,
    caption: 'Locked while the order is processing',
    disabled: true,
  },
};

function ControlledExample() {
  const [value, setValue] = useState<number | null>(8);

  return (
    <div className='flex flex-col gap-2'>
      <NumberInput
        label='Guests'
        max={12}
        min={1}
        onValueChange={setValue}
        value={value}
      />
      <Text size='sm'>value: {value === null ? 'null' : value}</Text>
    </div>
  );
}

export const Controlled: Story = {
  name: 'Controlled',
  render: () => <ControlledExample />,
};
