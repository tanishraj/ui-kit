import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowUpRight, MoreHorizontal } from 'lucide-react';

import { Avatar } from '../Avatar';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Card } from './Card';
import { CardBody } from './CardBody';
import { CardDescription } from './CardDescription';
import { CardFooter } from './CardFooter';
import { CardHeader } from './CardHeader';
import { CardMedia } from './CardMedia';
import { CardTitle } from './CardTitle';
import type { CardProps } from './types';

const appearances = ['outline', 'filled', 'elevated'] as const;
const variants = [
  'default',
  'primary',
  'info',
  'success',
  'warning',
  'danger',
] as const;
const sizes = ['sm', 'md', 'lg'] as const;

const coverImage =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 140"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4338ca"/><stop offset="1" stop-color="#0ea5e9"/></linearGradient></defs><rect width="320" height="140" fill="url(#g)"/></svg>`,
  );

const meta: Meta<CardProps> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Card groups related content and actions on one surface.

Compose it from sections: \`CardHeader\` (with \`CardTitle\`, \`CardDescription\` and an optional \`action\`), \`CardBody\`, \`CardFooter\` and \`CardMedia\`. Sections read the card's \`size\`, so spacing stays consistent.

Behaviour:

- \`appearance\` sets the surface: \`outline\`, \`filled\` or \`elevated\`.
- \`variant\` adds semantic color: a tinted border on \`outline\` and \`elevated\`, a tinted fill on \`filled\`.
- \`CardMedia\` bleeds to the card edges when it is the first or last section.
- \`as\` renders a different element: \`article\`, \`section\`, \`li\`, or \`a\` / \`button\` for a clickable card. Add \`interactive\` for hover and focus styles.

Accessibility:
- \`CardTitle\` renders an \`h3\` by default. Use \`as\` to pick the level that fits the page outline.
- For a clickable card, render the card itself as \`a\` or \`button\` rather than adding \`onClick\` to a \`div\`, and avoid nesting other interactive elements inside it.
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
    appearance: {
      description: 'Surface treatment.',
      control: { type: 'radio' },
      options: appearances,
      table: {
        category: 'Appearance',
      },
    },
    variant: {
      description:
        'Semantic color: tinted border on outline/elevated, tinted fill on filled.',
      control: { type: 'select' },
      options: variants,
      table: {
        category: 'Appearance',
      },
    },
    size: {
      description: 'Spacing scale, shared with every section.',
      control: { type: 'radio' },
      options: sizes,
      table: {
        category: 'Appearance',
      },
    },
    interactive: {
      description: 'Hover and focus-visible styles for clickable cards.',
      control: 'boolean',
      table: {
        category: 'Behaviour',
      },
    },
    as: {
      description: 'Element to render.',
      control: { type: 'select' },
      options: ['div', 'article', 'section', 'li'],
      table: {
        category: 'Semantics',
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
    appearance: 'outline',
    variant: 'default',
    size: 'md',
    interactive: false,
  },
};

export default meta;
type Story = StoryObj<CardProps>;

export const Default: Story = {
  name: 'Playground',
  render: args => (
    <Card {...args} className='w-80'>
      <CardHeader
        action={
          <Button
            size='sm'
            appearance='ghost'
            aria-label='More options'
            leadingIcon={MoreHorizontal}
          />
        }
      >
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Billed monthly · renews Jan 12</CardDescription>
      </CardHeader>
      <CardBody>
        Unlimited projects, 20 seats and priority support for your whole
        workspace.
      </CardBody>
      <CardFooter>
        <Button size='sm' appearance='outline'>
          Cancel
        </Button>
        <Button size='sm' variant='primary'>
          Upgrade
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Appearance: Story = {
  name: 'Appearances',
  render: () => (
    <div className='flex flex-wrap items-start justify-center gap-6'>
      {appearances.map(appearance => (
        <Card key={appearance} appearance={appearance} className='w-56'>
          <CardHeader>
            <CardTitle className='capitalize'>{appearance}</CardTitle>
            <CardDescription>Surface treatment</CardDescription>
          </CardHeader>
          <CardBody>Cards group related content and actions.</CardBody>
        </Card>
      ))}
    </div>
  ),
};

export const Variant: Story = {
  name: 'Variants',
  render: () => (
    <div className='flex flex-col gap-6'>
      {appearances.map(appearance => (
        <div
          key={appearance}
          className='flex flex-wrap items-start justify-center gap-4'
        >
          {variants.map(variant => (
            <Card
              key={variant}
              appearance={appearance}
              variant={variant}
              size='sm'
              className='w-36'
            >
              <CardHeader>
                <CardTitle className='capitalize'>{variant}</CardTitle>
                <CardDescription>{appearance}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Size: Story = {
  name: 'Sizes',
  render: () => (
    <div className='flex flex-wrap items-start justify-center gap-6'>
      {sizes.map(size => (
        <Card key={size} size={size} className='w-64'>
          <CardHeader>
            <CardTitle>Size {size}</CardTitle>
            <CardDescription>Spacing and type scale</CardDescription>
          </CardHeader>
          <CardBody>Every section reads the size from the card.</CardBody>
          <CardFooter>
            <Button size='sm'>Action</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
};

export const WithMedia: Story = {
  name: 'With Media',
  render: () => (
    <Card as='article' className='w-80'>
      <CardMedia>
        <img src={coverImage} alt='' className='h-36' />
      </CardMedia>
      <CardHeader action={<Badge variant='success'>New</Badge>}>
        <CardTitle>Release 2.7</CardTitle>
        <CardDescription>Skeleton, Spinner and Card</CardDescription>
      </CardHeader>
      <CardBody>
        Three new components and a fix for surfaces that rendered without a
        background.
      </CardBody>
      <CardFooter justify='start'>
        <Button size='sm' appearance='outline' trailingIcon={ArrowUpRight}>
          Read notes
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Interactive: Story = {
  name: 'Interactive',
  render: () => (
    <div className='flex flex-wrap items-start justify-center gap-6'>
      {appearances.map(appearance => (
        <Card
          key={appearance}
          as='a'
          href='#card-link'
          appearance={appearance}
          interactive
          className='w-60 no-underline'
        >
          <CardHeader>
            <CardTitle className='capitalize'>{appearance} link</CardTitle>
            <CardDescription>Hover, or focus with Tab</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  ),
};

export const ProfileExample: Story = {
  name: 'Profile Example',
  render: () => (
    <Card appearance='elevated' className='w-80'>
      <CardHeader
        action={
          <Button size='sm' appearance='outline'>
            Follow
          </Button>
        }
      >
        <div className='flex items-center gap-3'>
          <Avatar initials='AL' variant='primary' />
          <div className='flex min-w-0 flex-col gap-0.5'>
            <CardTitle>Ada Lovelace</CardTitle>
            <CardDescription>Lead engineer · London</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardBody>
        Works on the analytics engine and mentors the platform team.
      </CardBody>
      <CardFooter justify='between'>
        <span className='text-xs text-caption'>128 contributions</span>
        <Badge variant='info' size='sm'>
          Available
        </Badge>
      </CardFooter>
    </Card>
  ),
};
