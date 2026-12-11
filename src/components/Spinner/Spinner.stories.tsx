import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../Button';
import { Spinner } from './Spinner';
import type { SpinnerProps } from './types';

const variants = [
  'default',
  'primary',
  'info',
  'success',
  'warning',
  'danger',
] as const;
const appearances = ['ring', 'dots', 'pulse'] as const;
const sizes = ['sm', 'md', 'lg'] as const;
const labelPositions = ['end', 'bottom'] as const;

const meta: Meta<SpinnerProps> = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Spinner signals that content or an action is loading when progress cannot be measured. Use ProgressBar when it can.

Behaviour:

- \`appearance\` picks the visual form: \`ring\`, \`dots\` or \`pulse\`.
- \`variant\` sets the semantic color, shared by the indicator and its label.
- Set \`showLabel\` to render \`label\` next to the indicator, or below it with \`labelPosition="bottom"\`.

Accessibility:
- Renders \`role="status"\` with \`aria-live="polite"\` and announces \`label\` (default "Loading").
- The label stays in the DOM as screen-reader-only text when it is not shown.
- Pass \`aria-hidden="true"\` when a parent already announces the busy state, e.g. a button with \`aria-busy\`.
- With reduced motion, the ring slows down and the dots and pulse stop animating.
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
        <div className='w-full min-h-screen flex items-center justify-center'>
          <Story />
        </div>
      );
    },
  ],
  argTypes: {
    appearance: {
      description: 'Visual form of the loading indicator.',
      control: { type: 'radio' },
      options: appearances,
      table: {
        category: 'Appearance',
      },
    },
    variant: {
      description: 'Semantic color of the indicator and label.',
      control: { type: 'select' },
      options: variants,
      table: {
        category: 'Appearance',
      },
    },
    size: {
      description: 'Size scale for the indicator and label.',
      control: { type: 'radio' },
      options: sizes,
      table: {
        category: 'Appearance',
      },
    },
    inverted: {
      description: 'Inverted color mode for dark surfaces.',
      control: 'boolean',
      table: {
        category: 'Appearance',
      },
    },
    label: {
      description:
        'Text announced to assistive technology, and shown when `showLabel` is set.',
      control: 'text',
      table: {
        category: 'Content',
      },
    },
    showLabel: {
      description: 'Renders the label visibly.',
      control: 'boolean',
      table: {
        category: 'Content',
      },
    },
    labelPosition: {
      description: 'Placement of the visible label.',
      control: { type: 'radio' },
      options: labelPositions,
      table: {
        category: 'Content',
      },
    },
    role: {
      control: 'text',
      table: {
        category: 'Accessibility',
      },
    },
    'aria-hidden': {
      control: 'boolean',
      table: {
        category: 'Accessibility',
      },
    },
    className: {
      control: 'text',
      table: {
        category: 'Layout',
      },
    },
    indicatorClassName: {
      control: 'text',
      table: {
        category: 'Layout',
      },
    },
    labelClassName: {
      control: 'text',
      table: {
        category: 'Layout',
      },
    },
  },
  args: {
    appearance: 'ring',
    variant: 'primary',
    size: 'md',
    inverted: false,
    label: 'Loading',
    showLabel: false,
    labelPosition: 'end',
  },
};

export default meta;
type Story = StoryObj<SpinnerProps>;

export const Default: Story = {
  name: 'Playground',
  render: args => <Spinner {...args} />,
  args: {
    showLabel: true,
  },
};

export const Appearance: Story = {
  name: 'Appearances',
  render: () => (
    <div className='flex flex-wrap items-center justify-center gap-10'>
      {appearances.map(appearance => (
        <div
          key={appearance}
          className='flex flex-col items-center gap-3 text-center'
        >
          <Spinner appearance={appearance} />
          <span className='min-h-4 text-xs text-slate-500 capitalize'>
            {appearance}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Variant: Story = {
  name: 'Variants',
  render: () => (
    <div className='flex flex-col items-center gap-8'>
      {appearances.map(appearance => (
        <div
          key={appearance}
          className='flex flex-wrap items-center justify-center gap-8'
        >
          {variants.map(variant => (
            <div
              key={variant}
              className='flex w-16 flex-col items-center gap-3 text-center'
            >
              <Spinner appearance={appearance} variant={variant} />
              <span className='min-h-4 text-xs text-slate-500 capitalize'>
                {variant}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Size: Story = {
  name: 'Sizes',
  render: () => (
    <div className='flex flex-col items-center gap-8'>
      {appearances.map(appearance => (
        <div
          key={appearance}
          className='flex flex-wrap items-end justify-center gap-10'
        >
          {sizes.map(size => (
            <div
              key={size}
              className='flex w-12 flex-col items-center gap-3 text-center'
            >
              <Spinner appearance={appearance} size={size} />
              <span className='min-h-4 text-xs text-slate-500'>{size}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const WithLabel: Story = {
  name: 'With Label',
  render: () => (
    <div className='flex flex-wrap items-start justify-center gap-12'>
      {labelPositions.map(labelPosition => (
        <div
          key={labelPosition}
          className='flex flex-col items-center gap-3 text-center'
        >
          <Spinner
            showLabel
            label='Loading data'
            labelPosition={labelPosition}
          />
          <span className='min-h-4 text-xs text-slate-500'>
            labelPosition=&quot;{labelPosition}&quot;
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Inverted: Story = {
  name: 'Inverted',
  render: () => (
    <div className='flex flex-wrap items-center justify-center gap-8 rounded-lg bg-slate-900 p-8'>
      {variants.map(variant => (
        <Spinner key={variant} variant={variant} inverted />
      ))}
    </div>
  ),
};

export const InContext: Story = {
  name: 'In Context',
  render: () => (
    <div className='flex flex-col items-center gap-6'>
      <div className='flex h-40 w-72 items-center justify-center rounded-lg border border-base'>
        <Spinner showLabel label='Loading report' labelPosition='bottom' />
      </div>
      <Button variant='primary' aria-busy='true' disabled>
        <span className='inline-flex items-center gap-2'>
          <Spinner size='sm' className='text-current' aria-hidden='true' />
          Saving
        </span>
      </Button>
    </div>
  ),
};
