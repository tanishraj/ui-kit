# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.8.2] - 2026-12-12

### Fixed

- Server-rendered pages (Next.js App Router) no longer fail hydration when a `Modal`, `Drawer` or other `Portal` content starts open, or when a `Toaster` is rendered. `Portal` and `Toaster` now render nothing on the server and during hydration, then mount their portal straight after, so consumers no longer need `next/dynamic` with `ssr: false`.

## [2.8.1] - 2026-12-12

### Fixed

- The bundle now starts with `'use client'`, so React Server Components frameworks such as the Next.js App Router can import components straight into server files. Before, the build failed with `createContext is not a function` unless the importing file had its own `'use client'`. Exported helpers (`cn`, `mergeRefs`) are now client-only too; Server Components that call them directly need their own copy.

## [2.8.0] - 2026-12-11

### Added

- `Table` sorting, row selection, pagination and loading: `sortable` columns with `sortValue`/`sortFn` and `aria-sort` on the sorted header; a checkbox column with select-all (mixed state), `isRowSelectable` and `getRowLabel`; a pager with rows per page and an announced range; skeleton rows with `aria-busy`. Each works controlled or uncontrolled, with `manualSorting` and `manualPagination` + `rowCount` for server-side data. Also `appearance="plain"`, column `width`, and the standalone `TablePagination`.
- `--border-color-subtle` theme token (`border-subtle`): a light divider colour for dense layouts, in every theme and in dark mode.

### Changed

- `Table` look: white surface with light row dividers, a quiet sentence-case header, stripes on even rows that differ from the hover colour, tinted selected rows, tabular figures in right-aligned columns, and more room around the empty message. The table now scrolls inside its own area so the pager stays below it. Table parts take `ref` as a prop (React 19) instead of `forwardRef`.

### Fixed

- The Forest theme was missing `--background-color-base`, so `bg-base` rendered no background with it.

## [2.7.0] - 2026-12-11

### Added

- Standardized README structure for installation, usage, API, accessibility, CI, and release workflow.
- Documented component catalog and versioning policy.
- Added `Spinner` component with `ring`, `dots` and `pulse` appearances, semantic variants, inverted mode, optional visible label, and reduced-motion support.
- Added `Skeleton` component with `text`, `circle` and `rect` appearances, multi-line text, semantic tints, inverted mode, `pulse`/`wave`/`none` animations, and a `loading` wrapper that sizes the placeholder to its children.
- Added `Card` with `CardHeader`, `CardTitle`, `CardDescription`, `CardBody`, `CardFooter` and `CardMedia`: `outline`/`filled`/`elevated` appearances, semantic variants, `sm`/`md`/`lg` spacing shared by every section, polymorphic `as`, and `interactive` hover/focus styles.
- Added `FormField`, `FieldHint`, `FieldError` and the `useFormField` hook: label, helper text and error message for any control, with `id` and ARIA attributes wired into the child and styling shared with the built-in fields.
- Added `PasswordInput`: an `Input` with a show/hide toggle, controlled or uncontrolled visibility, `current-password` autocomplete by default, focus kept in the field when toggling, and screen reader announcements.
- Added `NumberInput`: a `spinbutton` with a `number | null` value, commit on blur/Enter, `min`/`max` clamping, step snapping, arrow/Page/Home/End keys, press-and-hold `stacked` or `split` stepper buttons, `Intl.NumberFormat` formatting and locale-aware parsing, and a hidden input that submits the raw number.
- Added layout primitives `Box`, `Flex`, `Stack`, `Grid`, `GridItem` and `Container`: polymorphic `as`, theme-scale spacing, and responsive `gap`, padding, `direction`, `columns` and spans (`{ base, sm, md, lg, xl, '2xl' }`). `Stack` adds dividers between children, `Grid` adds `minChildWidth` auto-fill columns, and `Container` caps width at a breakpoint size with a responsive gutter.
- Added `Switch`: a native checkbox with `role="switch"` and Checkbox-style `label`, `description` and `error`, plus `onCheckedChange`, semantic `variant`s, `sm`/`md`/`lg` sizes, `labelPosition` and `fullWidth` for settings rows, `showIcons`, and a focusable `loading` state that ignores toggles. The off track meets 3:1 contrast in light and dark themes, the thumb mirrors in right-to-left layouts, and motion respects reduced-motion settings.
- Added `FileUpload`, `Dropzone` and `FileUploadItem`: drag-and-drop or click-to-browse around a native file input, `accept`/size/count validation with listed rejection reasons, duplicate detection, image previews, per-file upload progress and errors through `getFileState`, live-region announcements, focus kept in place when removing files, and a named hidden input for form submission.
- Added `ToggleButton`, `ToggleGroup` and `ToggleGroupItem`: a pressed-state `Button` with `aria-pressed`, and a group that is either a single-choice radio group (arrow keys select, optional `allowDeselect`) or a multiple-choice group of toggles. Controlled or uncontrolled, roving tabindex with Home/End and wrapping arrow keys (right-to-left aware), horizontal or vertical, attached segmented or spaced layout, `fullWidth`, and pressed colours from the semantic `variant`s.

### Fixed

- Added the missing `--background-color-base` theme token (white in light mode, gray-950 in dark mode). `bg-base` previously generated no CSS, so `Accordion`, `Calendar`, `ConfirmationPopup` and `Radio` rendered with a transparent background.
- An empty `error` (`''`, `null` or `false`) no longer hides helper text. `Input`, `TextArea`, `Select` (and its variants), `Slider`, `Checkbox`, `CheckboxGroup`, `Radio` and `RadioGroup` now fall back to the caption or description (then `errorMsg`, hint or character count where they apply), and don't mark the field invalid. Previously `error=''` replaced the caption with nothing, which commonly happens with form libraries that reset errors to an empty string.

### Changed

- `Text` rendered as `h1`–`h6` now applies a default heading scale (h1 `4xl` bold → h6 `md` medium). Explicit `size` and `weight` still override. Existing `<Text as="h1">`–`<Text as="h6">` usages without `size`/`weight` will render larger and bolder than before.

## [1.0.7] - 2026-06-13

### Added

- Added Storybook deployment workflow for GitHub Pages.
- Added deployment-friendly Storybook base-path configuration.
- Added AvatarGroup overflow and overlap behavior refinements across variants.

### Changed

- Updated publish/release guidance and repository documentation to align with standard UI library layout.

### Fixed

- Improved Storybook + package documentation consistency.

## [1.0.6]

### Fixed

- Release/tag flow clarifications and workflow stability improvements for npm publishing.

## [1.0.5]

### Added

- Refined Badge component variants and accessibility behavior.
- Introduced CI coverage and lint/type check enforcement updates.

