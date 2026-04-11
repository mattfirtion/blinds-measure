# Blinds Measure

A React + TypeScript app for recording window measurements room-by-room and printing a clean summary sheet.

The app supports:

- Inside mount and outside mount workflows
- Fractional inch inputs to the nearest 1/8"
- Auto-calculated final inside measurements (narrowest width, tallest height)
- JSON import/export for saved measurements
- Print-friendly summary view
- Swappable interior-design-focused color themes via enum presets

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm

### Install

```bash
pnpm install
```

### Run Dev Server

```bash
pnpm dev
```

### Build

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

## Available Scripts

From package.json:

- `pnpm dev` - Start Vite dev server
- `pnpm build` - Type-check and create production build
- `pnpm preview` - Preview built app locally
- `pnpm deploy` - Build and deploy `dist` with gh-pages
- `pnpm release` - Run semantic-release

## Theming

Theme presets are defined as an enum in [src/theme.ts](src/theme.ts):

- `ThemePreset.LimestoneBrass`
- `ThemePreset.CharcoalTerracotta`
- `ThemePreset.TaupeOlive`
- `ThemePreset.InkRosewood`

The default preset is controlled by `DEFAULT_THEME` in [src/theme.ts](src/theme.ts).

At runtime, the app applies the selected value as a `data-theme` attribute in [src/App.tsx](src/App.tsx), and CSS variables are resolved from [src/index.css](src/index.css).

### How Theme Tokens Work

- Semantic surface/text tokens:
  - `--theme-canvas`
  - `--theme-panel`
  - `--theme-panel-alt`
  - `--theme-border`
  - `--theme-text`
  - `--theme-muted`
- Brand scale:
  - `--brand-50` through `--brand-900`

Tailwind color keys are mapped to these variables in [tailwind.config.js](tailwind.config.js):

- `brand.*` -> `var(--brand-*)`
- `theme.*` -> semantic tokens above

### Add a New Theme Preset

1. Add a new enum entry and label in [src/theme.ts](src/theme.ts).
2. Add a matching `[data-theme="..."]` block in [src/index.css](src/index.css) with all theme and brand variables.
3. The theme picker in [src/App.tsx](src/App.tsx) will include it automatically via `THEME_PRESETS`.

## Measurement Logic

Core types and calculations are in [src/types.ts](src/types.ts):

- `Measurement` (whole inches + eighths)
- `InsideMeasurements` / `OutsideMeasurements`
- `computeFinalInsideMeasurements(...)`
- `measurementToString(...)`

## Print Behavior

Print layout and print-only rules are in [src/components/PrintSummary.tsx](src/components/PrintSummary.tsx) and [src/index.css](src/index.css) under `@media print`.

## Project Structure

- [src/App.tsx](src/App.tsx): App shell, theme selection, room state, import/export
- [src/theme.ts](src/theme.ts): Theme preset enum and metadata
- [src/types.ts](src/types.ts): Domain model and measurement helpers
- [src/components](src/components): UI components and forms
- [src/index.css](src/index.css): Global styles and theme CSS variables
- [tailwind.config.js](tailwind.config.js): Tailwind config and token mapping
