# @tanishraj/ui-kit

[![npm version](https://img.shields.io/npm/v/@tanishraj/ui-kit.svg)](https://www.npmjs.com/package/@tanishraj/ui-kit)
[![npm downloads](https://img.shields.io/npm/dm/@tanishraj/ui-kit.svg)](https://www.npmjs.com/package/@tanishraj/ui-kit)
[![license](https://img.shields.io/github/license/tanishraj/ui-kit.svg)](https://github.com/tanishraj/ui-kit/blob/develop/LICENSE)
[![storybook](https://img.shields.io/badge/storybook-live-purple)](https://tanishraj.github.io/ui-kit/)

A React + TypeScript component library for product UIs, built with Vite, Storybook, Tailwind CSS, CVA, Floating UI, and strict CI quality gates.

## Why this library

- TypeScript-first component APIs
- Consistent visual variants and sizing patterns
- Storybook-backed documentation and examples
- Accessibility-minded defaults
- Unit tests, coverage checks, linting, and type checks

## Installation

```bash
npm install @tanishraj/ui-kit
```

or

```bash
yarn add @tanishraj/ui-kit
```

or

```bash
pnpm add @tanishraj/ui-kit
```

## Quick Start

```tsx
import { Button, Input, Modal } from '@tanishraj/ui-kit';
import { useState } from 'react';

export function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <div className='flex flex-col gap-4'>
      <Input label='Workspace name' placeholder='Enter a name' />

      <Button variant='primary' onClick={() => setOpen(true)}>
        Open modal
      </Button>

      <Modal
        open={open}
        title='Create workspace'
        onClose={() => setOpen(false)}
        footer={
          <Button variant='primary' onClick={() => setOpen(false)}>
            Done
          </Button>
        }
      >
        Your content goes here.
      </Modal>
    </div>
  );
}
```

## Styling

Styles are included by the package entrypoint. If your app needs explicit stylesheet imports, use:

```ts
import '@tanishraj/ui-kit/globals.css';
```

Optional theme entrypoints:

```ts
import '@tanishraj/ui-kit/base.css';
import '@tanishraj/ui-kit/theme-indigo.css';
import '@tanishraj/ui-kit/theme-violet.css';
import '@tanishraj/ui-kit/theme-forest.css';

// or
import '@tanishraj/ui-kit/themes/indigo.css';
import '@tanishraj/ui-kit/themes/violet.css';
import '@tanishraj/ui-kit/themes/forest.css';
```

## Documentation

- Live Storybook: https://tanishraj.github.io/ui-kit/
- Repository: https://github.com/tanishraj/ui-kit
- Package: https://www.npmjs.com/package/@tanishraj/ui-kit

Storybook is the source of truth for public component usage, variants, and examples.

## Included Components

### Layout and overlays

- `Box`
- `Flex`
- `Stack`
- `Grid`
- `GridItem`
- `Container`
- `Accordion`
- `AnimatePresence`
- `AnimatePresenceChild`
- `Card`
- `CardHeader`
- `CardTitle`
- `CardDescription`
- `CardBody`
- `CardFooter`
- `CardMedia`
- `ConfirmationPopup`
- `Divider`
- `Drawer`
- `Modal`
- `Popover`
- `Portal`
- `Table`
- `TablePagination`
- `Tabs`
- `TabsList`
- `Tab`
- `TabPanel`

### Actions and navigation

- `Breadcrumb`
- `Button`
- `ButtonGroup`
- `ToggleButton`
- `ToggleGroup`
- `ToggleGroupItem`
- `Dropdown`
- `Link`

### Inputs and selection

- `FormField`
- `FieldHint`
- `FieldError`
- `Calendar`
- `Checkbox`
- `CheckboxGroup`
- `FileUpload`
- `Dropzone`
- `FileUploadItem`
- `Input`
- `PasswordInput`
- `NumberInput`
- `Radio`
- `RadioGroup`
- `Select`
- `AsyncSelect`
- `CheckboxSelect`
- `GroupedSelect`
- `MultiSelectCompact`
- `SelectWithApply`
- `Slider`
- `Switch`
- `TextArea`

### Feedback and status

- `Alert`
- `Badge`
- `Chip`
- `Feedback`
- `ProgressBar`
- `Rating`
- `Skeleton`
- `Spinner`
- `Tooltip`
- `TrendIndicator`
- `Toaster`
- `useToast`

### Data display

- `CompactList`
- `CountryFlag`
- `Label`
- `ListBox`
- `ListItem`
- `MetricCard`
- `MetricValueItem`
- `OrganizationChart`

### Identity

- `Avatar`
- `AvatarGroup`

## API Conventions

Most components follow a shared set of prop patterns where relevant:

- `size`: typically `sm`, `md`, `lg`
- `variant`: semantic or visual intent
- `appearance`: surface treatment such as `filled`, `outline`, or `ghost`
- `disabled`: disabled interaction state
- `fullWidth`: expands to parent width where supported

Not every component supports every prop. Use Storybook or the exported TypeScript types for the exact API.

`Text` renders any element through `as`. For `h1`–`h6` it applies a default heading scale (h1 `4xl` bold, h2 `3xl` semibold, h3 `2xl` semibold, h4 `xl` semibold, h5 `lg` medium, h6 `md` medium); pass `size` or `weight` to override, e.g. `<Text as="h2" size="lg">` keeps the heading level with a smaller look.

`FormField` adds a label, helper text and an error message to controls without built-in field props (`Rating`, `Calendar`, native elements, third-party or custom controls) and wires `id`, `aria-labelledby`, `aria-describedby`, `aria-invalid` and `aria-required` into its child. Custom controls nested deeper can call `useFormField()` and spread `controlProps`. `Input`, `TextArea`, `Select`, `Slider`, `Checkbox` and the group controls already take `label`, `caption`/`description` and `error` directly.

`PasswordInput` is an `Input` with a show/hide toggle. It accepts every Input prop except the trailing icon and clear options, supports controlled visibility (`visible` / `onVisibleChange`), defaults `autoComplete` to `current-password` (use `new-password` on sign-up), and announces visibility changes to screen readers.

`NumberInput` is a `spinbutton` field whose value is a `number` (or `null`). Typed text commits on blur or Enter, clamped to `min`/`max`. Arrow keys and stepper buttons (`controls`: `stacked`, `split` or `none`) move by `step`, and Page Up/Down by `largeStep`. `formatOptions` and `locale` take `Intl.NumberFormat` settings for currency, percent and separators, and `name` submits the raw number through a hidden input.

`Box`, `Flex`, `Stack`, `Grid`, `GridItem` and `Container` render any element through `as` and take padding from the theme spacing scale (`4` = `calc(var(--spacing) * 4)`). Spacing, `direction`, `columns` and spans are responsive: pass one value or one per breakpoint, mobile first, e.g. `<Grid columns={{ base: 1, md: 3 }} gap={6}>` or `<Stack direction={{ base: 'column', md: 'row' }}>`. `Stack` defaults to a column with `gap={4}` and can place a `divider` between children; `Grid` takes `minChildWidth` for auto-fill columns; `Container` caps width at a breakpoint size with a responsive side gutter.

`FileUpload` is a file field with a drop zone and a list of selected files. Its value is a `File[]`; `accept` (native syntax), `minSize`, `maxSize` and `maxFiles` validate additions, rejected files are listed with the reason and passed to `onReject`, and `getFileState(file)` shows upload progress or errors per file. It doesn't upload anything itself. `Dropzone` is the drop area on its own, for custom file lists.

`Switch` is a native checkbox with `role="switch"`, for settings that take effect immediately. It takes the same `label`, `description` and `error` props as `Checkbox`, adds `onCheckedChange(checked)`, `labelPosition="start"` with `fullWidth` for settings rows, `showIcons` so state isn't shown by colour alone, and `loading` to ignore toggles while a change is saved.

`ToggleButton` is a `Button` that stays pressed (`aria-pressed`), with `pressed`/`defaultPressed` and `onPressedChange`. Unpressed toggles stay neutral; `variant` colours the pressed state. `ToggleGroup` with `ToggleGroupItem` children holds a set of them: `type="single"` is a radio group with a `string | null` value (arrow keys move the selection, `allowDeselect` lets the pressed item unpress), and `type="multiple"` is a group of independent toggles with a `string[]` value. One item is in the tab order at a time. Items join into a segmented control unless `attached={false}`.

`Table` renders `columns` and `data` as a data table. Mark columns `sortable` (with `sortValue` or `sortFn` for custom order), add `selectable` for a checkbox column with select-all, `pagination` for a pager, and `loading` for skeleton rows. Sort, selection, page and page size each work controlled or uncontrolled; `manualSorting` and `manualPagination` with `rowCount` leave the work to a server. `appearance="plain"` drops the bordered surface for use inside a `Card`, and `TablePagination` is the pager on its own for tables built from the `TableHeader`/`TableBody`/`TableRow`/`TableHead`/`TableCell` parts.

`Calendar` wraps `react-day-picker` with ui-kit styling, supports Day Picker selection modes such as `single`, `multiple`, and `range`, includes `shape="squared" | "circle"` for day cells, and can show month/year selectors with `captionLayout="dropdown"` plus optional `startMonth`/`endMonth` bounds.

## Development

Prerequisites:

- Node.js 20+
- `yarn.lock` is used in CI installs

Common scripts:

```bash
npm run build
npm run lint
npm run type-check
npm run test
npm run test:coverage
npm run storybook
npm run storybook:build
```

## Quality Gates

The repository validates changes with:

- ESLint
- TypeScript type-checking
- Vitest unit tests
- coverage thresholds
- GitHub Actions workflows for CI, releases, and Storybook deployment

## Publishing

Publishing is handled through GitHub Actions.

- npm publish workflow: `.github/workflows/npm-publish.yml`
- required secret: `NPM_TOKEN`
- release guide: [`release.md`](release.md)

Quick release flow:

1. Update the version with `npm version patch|minor|major`
2. Create a release tag such as `v1.2.0`
3. Let CI validate and publish

## Repository Structure

```text
src/
  components/      # React component implementations
  themes/          # exported theme files
  utils/           # shared helpers and utilities
.storybook/        # Storybook configuration
.github/workflows/ # CI and publishing workflows
```

## Contributing

Contributions should include:

- implementation updates
- matching Storybook examples when behavior changes
- tests for new or changed behavior
- lint-safe and type-safe code

## Changelog

See [`CHANGELOG.md`](CHANGELOG.md).

## License

MIT © Tanishraj
