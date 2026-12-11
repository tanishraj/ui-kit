import { type MouseEvent, type ReactNode, useCallback, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Check, ChevronDown } from 'lucide-react';

import { cn } from '@/utils/classNames';

import { Calendar } from '../Calendar';
import { Input } from '../Input';
import { Rating } from '../Rating';
import { useFormField } from './context';
import { FieldError } from './FieldError';
import { FieldHint } from './FieldHint';
import { FormField } from './FormField';
import type { FormFieldProps } from './types';

const sizes = ['sm', 'md', 'lg'] as const;

const nativeSelectClassName =
  'h-8 w-full appearance-none rounded border border-default bg-base px-2.5 text-sm text-default outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50';

// Inline because these spacing values aren't used elsewhere in the library,
// so Storybook's Tailwind build would not generate them as classes.
const nativeSelectStyle = { paddingRight: '2rem' };
const nativeSelectChevronStyle = { right: '0.625rem' };

// A native select with the browser arrow replaced by a chevron that sits
// inside the field's padding. It connects itself to FormField via the hook,
// because the wrapper div means the select is not FormField's direct child.
function NativeSelect({
  children,
  defaultValue,
}: {
  children: ReactNode;
  defaultValue: string;
}) {
  const { controlProps, invalid, disabled } = useFormField();

  return (
    <div className='relative w-64'>
      <select
        {...controlProps}
        defaultValue={defaultValue}
        className={cn(nativeSelectClassName, invalid && 'border-danger')}
        style={nativeSelectStyle}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden='true'
        className={cn(
          'pointer-events-none absolute top-1/2 size-4 -translate-y-1/2',
          disabled ? 'text-disabled' : 'text-caption',
        )}
        style={nativeSelectChevronStyle}
      />
    </div>
  );
}

const meta: Meta<FormFieldProps> = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
FormField adds a label, helper text and an error message to a control, and wires them up for assistive technology.

Use it for controls that have no built-in field props: \`Rating\`, \`Calendar\`, native elements, third-party components and your own controls. \`Input\`, \`TextArea\`, \`Select\`, \`Slider\`, \`Checkbox\` and the group controls already accept \`label\`, \`caption\`/\`description\` and \`error\` directly.

Behaviour:

- A single element child receives \`id\`, \`aria-labelledby\`, \`aria-describedby\`, \`aria-invalid\`, \`aria-required\` and \`disabled\`. Its own ARIA ids are merged, not replaced.
- \`error\` replaces \`hint\` and marks the control invalid, matching the built-in fields. Use \`invalid\` to mark it without a message.
- For a control nested deeper, call \`useFormField()\` inside it and spread \`controlProps\`.
- \`FieldHint\` and \`FieldError\` are the same text parts, for custom layouts.

Accessibility:
- The label points at the control with \`htmlFor\` and is also referenced by \`aria-labelledby\`, so composite controls (e.g. a \`radiogroup\`) get a name too.
- The required asterisk is hidden from screen readers; \`aria-required\` carries the meaning.
        `,
      },
      layout: 'centered',
    },
  },
  decorators: [
    (Story, context) => {
      if (context.viewMode === 'docs') {
        return <Story />;
      }

      return (
        <div className='w-full min-h-screen flex items-center justify-center p-8'>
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
    hint: {
      description: 'Helper text. Replaced by `error` when present.',
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    error: {
      description: 'Error message. Marks the control invalid.',
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    invalid: {
      description: 'Marks the control invalid without a message.',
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
    disabled: {
      control: 'boolean',
      table: {
        category: 'State',
      },
    },
    size: {
      control: { type: 'radio' },
      options: sizes,
      table: {
        category: 'Appearance',
      },
    },
    children: {
      control: false,
      table: {
        category: 'Content',
      },
    },
  },
  args: {
    label: 'Overall rating',
    hint: 'How was your stay?',
    error: '',
    invalid: false,
    required: false,
    disabled: false,
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<FormFieldProps>;

export const Default: Story = {
  name: 'Playground',
  render: args => (
    <FormField {...args}>
      <Rating />
    </FormField>
  ),
};

export const States: Story = {
  name: 'States',
  render: () => (
    <div className='grid w-80 gap-6'>
      <FormField label='Plan' hint='You can change this later'>
        <NativeSelect defaultValue='team'>
          <option value='starter'>Starter</option>
          <option value='team'>Team</option>
          <option value='enterprise'>Enterprise</option>
        </NativeSelect>
      </FormField>
      <FormField
        label='Plan'
        hint='You can change this later'
        error='Enterprise needs an annual contract'
        required
      >
        <NativeSelect defaultValue='enterprise'>
          <option value='starter'>Starter</option>
          <option value='team'>Team</option>
          <option value='enterprise'>Enterprise</option>
        </NativeSelect>
      </FormField>
      <FormField label='Plan' hint='Managed by your admin' disabled>
        <NativeSelect defaultValue='team'>
          <option value='team'>Team</option>
        </NativeSelect>
      </FormField>
    </div>
  ),
};

export const Size: Story = {
  name: 'Sizes',
  render: () => (
    <div className='grid gap-6'>
      {sizes.map(size => (
        <FormField
          key={size}
          size={size}
          label={`Rating (${size})`}
          hint='Label and helper text follow the size'
        >
          <Rating size={size} />
        </FormField>
      ))}
    </div>
  ),
};

export const WithCalendar: Story = {
  name: 'With Calendar',
  render: () => (
    <FormField label='Check-in date' hint='Weekends are not available' required>
      <Calendar mode='single' />
    </FormField>
  ),
};

export const WithInput: Story = {
  name: 'With Input',
  render: () => (
    <FormField label='Workspace name' error='This name is already taken'>
      <Input placeholder='acme-inc' />
    </FormField>
  ),
};

function ColorSwatches() {
  const { controlProps, invalid } = useFormField();
  const [selected, setSelected] = useState('primary');
  const swatches = ['primary', 'info', 'success', 'danger'] as const;
  const swatchClassName = {
    primary: 'bg-primary',
    info: 'bg-info',
    success: 'bg-success',
    danger: 'bg-danger',
  } as const;
  const handleSelect = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    setSelected(event.currentTarget.dataset['swatch'] ?? 'primary');
  }, []);

  return (
    <div
      {...controlProps}
      role='radiogroup'
      className={cn(
        'flex gap-2 rounded border p-1',
        invalid ? 'border-danger' : 'border-transparent',
      )}
    >
      {swatches.map(swatch => (
        <button
          key={swatch}
          type='button'
          role='radio'
          aria-checked={selected === swatch}
          aria-label={swatch}
          data-swatch={swatch}
          onClick={handleSelect}
          className={cn(
            'inline-flex size-7 items-center justify-center rounded-full',
            swatchClassName[swatch],
          )}
        >
          {selected === swatch ? (
            <Check aria-hidden='true' className='size-4 text-white' />
          ) : null}
        </button>
      ))}
    </div>
  );
}

export const CustomControl: Story = {
  name: 'Custom Control (useFormField)',
  render: () => (
    <FormField label='Accent color' hint='Used for buttons and links'>
      <div className='flex flex-col gap-1'>
        <ColorSwatches />
      </div>
    </FormField>
  ),
};

export const StandaloneText: Story = {
  name: 'Standalone Hint & Error',
  render: () => (
    <div className='grid w-80 gap-2'>
      <label htmlFor='api-key' className='text-sm font-medium text-default'>
        API key
      </label>
      <input
        id='api-key'
        aria-describedby='api-key-hint api-key-error'
        aria-invalid
        className='h-8 rounded border border-danger bg-base px-2 text-sm'
        defaultValue='sk_live_'
      />
      <FieldHint id='api-key-hint'>
        Find it under Settings → Developers
      </FieldHint>
      <FieldError id='api-key-error'>This key has been revoked</FieldError>
    </div>
  ),
};
