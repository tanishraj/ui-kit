import { useCallback, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { Skeleton } from './Skeleton';
import type { SkeletonProps } from './types';

const appearances = ['text', 'circle', 'rect'] as const;
const variants = [
  'default',
  'primary',
  'info',
  'success',
  'warning',
  'danger',
] as const;
const sizes = ['sm', 'md', 'lg'] as const;
const animations = ['pulse', 'wave', 'none'] as const;

const meta: Meta<SkeletonProps> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Skeleton is a placeholder that keeps the shape of content while it loads, so the layout doesn't jump when data arrives.

Behaviour:

- \`appearance\` picks the shape: \`text\`, \`circle\` or \`rect\`.
- \`lines\` stacks several text lines, with a shorter last line.
- \`width\` and \`height\` set explicit dimensions; otherwise \`size\` and the parent width apply.
- Wrap real content and toggle \`loading\`: while loading, the content stays invisible inside the placeholder so it takes the same size.

Accessibility:
- Skeletons are \`aria-hidden\` by default because they carry no information.
- Put \`aria-busy="true"\` on the region that is loading, and announce completion there if needed.
- With reduced motion, the pulse and wave animations stop.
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
      description: 'Shape of the placeholder.',
      control: { type: 'radio' },
      options: appearances,
      table: {
        category: 'Appearance',
      },
    },
    variant: {
      description: 'Tint of the placeholder. `default` is neutral.',
      control: { type: 'select' },
      options: variants,
      table: {
        category: 'Appearance',
      },
    },
    size: {
      description:
        'Line height for text, diameter for circle, height for rect.',
      control: { type: 'radio' },
      options: sizes,
      table: {
        category: 'Appearance',
      },
    },
    animation: {
      description: 'Loading animation.',
      control: { type: 'radio' },
      options: animations,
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
    lines: {
      description: 'Number of lines for the text appearance.',
      control: { type: 'number', min: 1, max: 10 },
      table: {
        category: 'Content',
      },
    },
    loading: {
      description:
        'Shows the placeholder while true; renders children when false.',
      control: 'boolean',
      table: {
        category: 'Content',
      },
    },
    width: {
      control: 'text',
      table: {
        category: 'Layout',
      },
    },
    height: {
      control: 'text',
      table: {
        category: 'Layout',
      },
    },
    className: {
      control: 'text',
      table: {
        category: 'Layout',
      },
    },
  },
  args: {
    appearance: 'text',
    variant: 'default',
    size: 'md',
    animation: 'pulse',
    inverted: false,
    lines: 1,
    loading: true,
  },
};

export default meta;
type Story = StoryObj<SkeletonProps>;

export const Default: Story = {
  name: 'Playground',
  render: args => (
    <div className='w-72'>
      <Skeleton {...args} />
    </div>
  ),
  args: {
    lines: 3,
  },
};

export const Appearance: Story = {
  name: 'Appearances',
  render: () => (
    <div className='flex flex-wrap items-end justify-center gap-10'>
      {appearances.map(appearance => (
        <div
          key={appearance}
          className='flex w-40 flex-col items-center gap-3 text-center'
        >
          <Skeleton appearance={appearance} />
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
    <div className='flex flex-wrap items-center justify-center gap-6'>
      {variants.map(variant => (
        <div
          key={variant}
          className='flex w-24 flex-col items-center gap-3 text-center'
        >
          <Skeleton appearance='circle' variant={variant} />
          <Skeleton variant={variant} lines={2} size='sm' />
          <span className='min-h-4 text-xs text-slate-500 capitalize'>
            {variant}
          </span>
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
          className='flex flex-wrap items-end justify-center gap-8'
        >
          {sizes.map(size => (
            <div
              key={size}
              className='flex w-32 flex-col items-center gap-3 text-center'
            >
              <Skeleton appearance={appearance} size={size} />
              <span className='min-h-4 text-xs text-slate-500'>
                {appearance} · {size}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Animation: Story = {
  name: 'Animations',
  render: () => (
    <div className='flex flex-wrap items-start justify-center gap-10'>
      {animations.map(animation => (
        <div
          key={animation}
          className='flex w-48 flex-col items-center gap-3 text-center'
        >
          <Skeleton appearance='rect' size='sm' animation={animation} />
          <span className='min-h-4 text-xs text-slate-500 capitalize'>
            {animation}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Inverted: Story = {
  name: 'Inverted',
  render: () => (
    <div className='flex w-80 flex-col gap-4 rounded-lg bg-slate-900 p-6'>
      <div className='flex items-center gap-3'>
        <Skeleton appearance='circle' inverted animation='wave' />
        <Skeleton inverted animation='wave' width='50%' />
      </div>
      <Skeleton inverted animation='wave' lines={3} size='sm' />
    </div>
  ),
};

export const CardPlaceholder: Story = {
  name: 'Card Placeholder',
  render: () => (
    <div
      aria-busy='true'
      className='flex w-80 flex-col gap-4 rounded-lg border border-default p-4'
    >
      <Skeleton appearance='rect' size='lg' />
      <div className='flex items-center gap-3'>
        <Skeleton appearance='circle' />
        <div className='flex flex-1 flex-col gap-2'>
          <Skeleton width='70%' />
          <Skeleton size='sm' width='40%' />
        </div>
      </div>
      <Skeleton lines={3} size='sm' />
    </div>
  ),
};

function WrappedContentExample() {
  const [loading, setLoading] = useState(true);
  const toggleLoading = useCallback(() => {
    setLoading(value => !value);
  }, []);

  return (
    <div className='flex w-80 flex-col items-start gap-6'>
      <div aria-busy={loading} className='flex items-center gap-3'>
        <Skeleton appearance='circle' loading={loading}>
          <Avatar initials='AL' variant='primary' />
        </Skeleton>
        <div className='flex flex-col gap-1'>
          <Skeleton loading={loading}>
            <span className='text-sm font-medium'>Ada Lovelace</span>
          </Skeleton>
          <Skeleton loading={loading}>
            <span className='text-xs text-slate-500'>Lead engineer</span>
          </Skeleton>
        </div>
      </div>
      <Button size='sm' onClick={toggleLoading}>
        {loading ? 'Show content' : 'Show skeleton'}
      </Button>
    </div>
  );
}

export const WrappedContent: Story = {
  name: 'Wrapped Content',
  render: () => <WrappedContentExample />,
};
