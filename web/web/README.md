# Cheerful Campaign – Codebase Guide

This document explains the structure of the Cheerful Campaign web app, the purpose of each module, and how the screens work together to deliver the campaign creation flow. It is intended to help future contributors maintain and extend the codebase confidently.

## Overview

The project is a Next.js (App Router) + React + TypeScript application that implements a multi‑step campaign creation wizard. The flow is driven by a centralized layout component which shows four steps stacked vertically (with dimmed neighboring screens visible behind the active one). Tailwind classes are used for styling and alignment.

Top‑level folders of interest:

- `src/app/` – application entry (App Router files)
- `src/components/` – all reusable and screen components
- `public/assets/` – image assets
- `src/app/globals.css` – global styles (Tailwind base + any project overrides)

## Application Entry

### `src/app/layout.tsx`
Defines the global HTML shell for all pages. Sets up the document `<html>` and `<body>` and wraps the app content. This is where global providers would be attached if introduced later.

### `src/app/page.tsx`
The only page in the project – renders the campaign wizard by mounting `CampaignCreationLayout`.

### `src/app/globals.css`
Tailwind base, plus any small global overrides used by the app. If you observe a style leaking into a component (for example text color), prefer to scope styles in the component via utility classes.

## Core Flow – The Wizard

### `src/components/CampaignCreationLayout.tsx`
The heart of the app. It:

- Owns the screen state:
  - `currentStep` – which of the four major steps is active (1..4)
  - `currentSubStep` – internal state for step 1 (selection vs. details)
  - `campaignData` – minimal shared state (type/goal/title) collected across steps

- Renders persistent chrome:
  - `VerticalSideBar` (left navigation bar)
  - `HorizontalBar` (top title bar that shows the campaign title)
  - `VerticalProgressBar` (left progress dots with dynamic arrow)

- Hosts a fixed viewport that shows the current step and dimmed neighbors beneath it. Steps are vertically stacked inside an absolutely‑positioned container which is translated via `transform: translateY(...)`. We explicitly keep the stacked container within the viewport (`top: 0; bottom: 0`) and prioritize the active step with a higher `z-index` so it is never clipped or hidden by the viewport.

- Provides navigation handlers:
  - `handleNext(data?)` and `handleBack()` move through steps while resetting any step‑local sub‑state.
  - Internal helpers drive step 1 behaviors (type selection & details collection).

- Renders the current step by delegating to `renderStep(step)`:
  1. `CampaignTypeSelection` or `CampaignTypeDetails` (sub‑step)
  2. `InformationDump`
  3. `AddIntegrations`
  4. `EmailSetup`

The viewport uses a fixed size of 891×541 px (expressed in rems) so visuals are consistent across screens.

## Shared UI

### `src/components/VerticalSideBar.tsx`
Left edge icon strip used across all screens.

### `src/components/HorizontalBar.tsx`
The sticky header showing the campaign title. Accepts `title` and displays it across steps.

### `src/components/VerticalProgressBar.tsx`
The left progress indicator with a dynamic arrow and per‑step dots. Completed steps show a black check‑mark disc, the active step shows the solid disc, and remaining steps use the hollow style. `currentStep` prop determines visual state.

### `src/components/CenterLoader.tsx`
Reusable centered loader used across screens (e.g., information scanning, email generation). Props:

- `text?: string` – loading message displayed under the concentric gradient rings.

The loader uses Tailwind utilities only; no external dependencies.

## Step Components

### Step 1 – Campaign Type

#### `src/components/CampaignTypeSelection.tsx`
Shows three selectable cards (Seeding/Gifting, Paid Promotion, Other). The “Other” card can optionally trigger the details sub‑step immediately via `onTypeSelect`. The screen exposes:

- `onNext(selectedType)` – called when the Next button is pressed
- `onTypeSelect?(type)` – optional immediate transition (used for the “Other” card)
- `onBack?()` – not used on step 1 but kept for parity

#### `src/components/CampaignTypeDetails.tsx`
If the chosen type is “Other”, this screen captures a `goal` string. Exposes:

- `selectedType` – the type from previous screen
- `onNext({ goal })` – returns captured data
- `onBack()` – goes back to selection

### Step 2 – Review Campaign Information

#### `src/components/InformationDump.tsx`
Supports two flows:

1) Idle – “New Product” or “Existing Products” tabs. Search/list UI and file upload UI are implemented. Scan button becomes enabled when a valid URL/file (new) or a product (existing) is selected.

2) Loading – shows `CenterLoader` and a blurred preview of the upcoming review layout.

3) Review – split layout:

- Left: Product name (input) and description (textarea). We explicitly set `text-black` in review state to avoid any external global color bleed so the text matches other screens.
- Right: “Campaign Rules” list with numbered cards. Provides basic edit/delete stubs and an “Add Rule” button to append items to state.

Important helpers:

- `isValidUrl` – keeps Scan disabled until input is valid
- Upload simulation – increases per‑file `uploadProgress[]` visually to 100%

### Step 3 – Add Integrations

#### `src/components/AddIntegrations.tsx`
Renders integration cards (Google Sheet – active, Shopify – coming soon). Main behaviors:

- A toggle on Google Sheet mirrors Figma. When enabled, it expands a scrollable panel that contains:
  - Link input with tip message
  - “What to Track” list and a “Regenerate with AI” action

The expanded content is `overflow-auto` with extra bottom padding so footer buttons are never covered. The toggle component implements both off (gray) and on (black) states with precise knob positions.

### Step 4 – Email Setup & Draft

#### `src/components/EmailSetup.tsx`
Two modes:

1) Setup – choose provider (Cheerful vs external) and enter connected sending accounts. The chips are removable and new accounts can be added via the input or Add button.

2) Loading – displays `CenterLoader` with “Generating Your Email”.

3) Draft – a simplified “Review Email Draft” screen (TO uploader area, Subject line field, and Email body editor with toolbar placeholders). Footer exposes Back (to setup) and Launch! (delegates to parent `onNext`).

## Design‑driven Behavior

- Assets live in `public/assets/`.
- The layout keeps all frames stacked, translates the container by a per‑step offset, dims non‑active screens to 40% opacity, and sets a higher z‑index on the active frame so it is always visible even when the viewport has `overflow-hidden`.

## Styling Notes

- Tailwind utility classes are used exclusively. When text appeared too light due to global color inheritance on some screens, we explicitly added `text-black` in the component to ensure proper contrast.
- Fixed viewport sizes are intentional; keep them unless product requirements change.

## Adding New Steps / Screens

1. Create a new component in `src/components/`.
2. Add a case in `renderStep(step)` in `CampaignCreationLayout.tsx` and wire `onBack` / `onNext` as needed.
3. If the new screen includes a loading phase, reuse `CenterLoader`:

```tsx
<CenterLoader text="Loading your data" />
```

4. Keep the stack/offset logic consistent so the new step participates in the vertical flow.

## Frequently Touched Files

- `CampaignCreationLayout.tsx` – Navigation, stacking/offset, and viewport behavior.
- `InformationDump.tsx` – Step 2 logic and review UI.
- `AddIntegrations.tsx` – Toggles, expandable content, and scroll handling.
- `EmailSetup.tsx` – Provider selection, loader, and draft preview.
- `CenterLoader.tsx` – Reusable loader component with customizable text.

## Running & Developing

```
pnpm install
pnpm dev
```

Open the app at http://localhost:3000. Edits to components will hot‑reload.

## Contributing Guidelines

- Keep components small and focused. Prefer adding small reusable parts (e.g., toggles, list rows) in `src/components/` rather than growing monoliths.
- Maintain the sizes/spacing defined in this project. When deviations are necessary, note them in the component with a comment.
- Ensure any new screen works inside the fixed viewport and does not cover footer buttons—prefer internal scroll (`overflow-auto`) for long content.
- Run TypeScript and lints before committing (the repo is set up to surface errors in the editor).

---

If you find an area that needs more explanation, add a short paragraph to this README near the relevant section. The goal is to keep this guide as the single source of truth for maintainers.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Potential Improvements

Below are high‑impact improvements that could be done in extra time that would increase maintainability, quality and feature‑readiness.

1. Design fidelity and polish
   - Audit spacing, typography scales, and radii to ensure consistency across all screens.
   - Centralize shared styles (tokens) for paddings, borders, and shadows so screens remain visually coherent when updated.
   - Build tiny primitives for frequently repeated UI (card, toggle, toolbar row, chips). This will reduce drift and make refinements trivial.

2. Component structure and repository layout
   - Introduce a simple domain‑driven directory structure under `src/`:
     - `components/primitives/` (Button, Card, Toggle, Chip, Toolbar, Field)
     - `modules/campaign/` (layout + steps as feature modules)
     - `lib/` (utilities, validators, types)
   - Split large step files into smaller subcomponents (e.g., `RulesList`, `RuleItem`, `UploadCard`, `ProductsList`). This improves readability, testability, and reuse.
   - Co‑locate step‑specific helpers (types, constants) next to their components to simplify navigation.

3. API‑readiness and data layer
   - Introduce a typed API client (e.g., `lib/api.ts`) with fetch wrappers that enforce response typing and error handling.
   - Move state that crosses screens (e.g., product details, rules, integration selections, email draft) into a single source of truth (React Context, Zustand, or TanStack Query depending on needs).
   - Define request/response types in `src/types/` and keep pure UI components unaware of transport details. This will make it trivial to hook up real endpoints later.

4. Code quality and deduplication
   - Extract repeated UI into primitives mentioned above to eliminate repetition (e.g., repeated rule cards, dashed upload areas, footer bars).
   - Normalize conditional CSS patterns into small helpers (e.g., `cn`/`clsx`) and props for state (active/disabled/dimmed) instead of string interpolation scattered across files.
   - Add ESLint rules for consistency (e.g., import order, explicit return types on exported functions) and a Prettier config for formatting.
   - Add unit tests for pure helpers and simple components; add playwright/cypress smoke tests to cover step transitions.

## AI Tools & Techniques Used During Development

This project was developed with assistance from an AI pair‑programmer to keep iteration fast and consistent:

- Conversational code generation to scaffold components and refactor logic into smaller parts.
- Design‑driven implementation from screenshots/specs to reproduce visual elements (cards, toggles, loaders) and behaviors (fixed viewport, stacked steps, dimmed neighbors).
- MCP Server From Figma was used in integration with cursor, to speed up the development process.

All output was reviewed/edited to conform to the repository’s style and constraints; the final code remains human‑owned and maintainable.
