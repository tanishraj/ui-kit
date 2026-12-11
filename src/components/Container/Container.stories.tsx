import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box';
import { Button } from '../Button';
import { Card, CardBody, CardDescription, CardTitle } from '../Card';
import { Flex } from '../Flex';
import { Grid } from '../Grid';
import { Stack } from '../Stack';
import { Text } from '../Text';
import { Container } from './Container';
import type { ContainerProps } from './types';

const sizes = ['sm', 'md', 'lg', 'xl', '2xl', 'prose', 'full'] as const;

const tileClassName =
  'rounded-md border border-default bg-default-hovered text-center text-sm font-medium text-default';

const meta: Meta<ContainerProps> = {
  title: 'Components/Layout/Container',
  component: Container,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: {
      sort: 'none',
    },
    docs: {
      description: {
        component: `
Container centres page content and caps its width.

- \`size\` is a breakpoint width (\`sm\` 640px … \`2xl\` 1536px), \`prose\` (about 65 characters, for reading) or \`full\`. Defaults to \`lg\` (1024px).
- The gutter adds side padding that grows with the screen: 1rem, 1.5rem from \`sm\`, 2rem from \`lg\`. Turn it off with \`gutter={false}\`; \`padding\` or \`paddingX\` replace it.
- Render it as \`main\`, \`header\` or \`footer\` with \`as\`.
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: sizes,
      table: {
        category: 'Layout',
      },
    },
    gutter: {
      control: 'boolean',
      table: {
        category: 'Layout',
      },
    },
  },
  args: {
    size: 'lg',
    gutter: true,
  },
  render: args => (
    <Box paddingY={8}>
      <Container {...args}>
        <Box className={tileClassName} padding={6}>
          Content capped at the container width
        </Box>
      </Container>
    </Box>
  ),
};

export default meta;
type Story = StoryObj<ContainerProps>;

export const Default: Story = {
  name: 'Playground',
};

export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <Stack gap={3} paddingY={8}>
      {sizes.map(size => (
        <Container key={size} size={size}>
          <Box className={tileClassName} padding={3}>
            size=&quot;{size}&quot;
          </Box>
        </Container>
      ))}
    </Stack>
  ),
};

const features = [
  ['Responsive props', 'Gap, padding, direction and columns per breakpoint.'],
  ['Any element', 'Render a nav, list, section or link with as.'],
  ['Theme spacing', 'Every space value comes from the theme scale.'],
];

export const PageLayout: Story = {
  name: 'Page Layout',
  render: () => (
    <Container as='main' paddingY={12} size='xl'>
      <Stack gap={10}>
        <Flex
          align='center'
          direction={{ base: 'column', md: 'row' }}
          gap={4}
          justify='between'
        >
          <Stack gap={1}>
            <Text as='h1'>Layout primitives</Text>
            <Text color='caption'>
              Box, Flex, Stack, Grid and Container, composed into a page.
            </Text>
          </Stack>
          <Button variant='primary'>Get started</Button>
        </Flex>
        <Grid columns={{ base: 1, md: 3 }} gap={6}>
          {features.map(([title, description]) => (
            <Card key={title}>
              <CardBody>
                <Stack gap={1}>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </Stack>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </Stack>
    </Container>
  ),
};
