# Logistics Design System

Design system reconstructed from the provided Figma screenshots for a logistics auction and shipment workflow product.

The repository is organized to be easy to review on GitHub and easy to extend into a production component library later.

## What is included

- design tokens in JSON format
- a complete role-based color palette for foundations, components, statuses, and states
- a lightweight documentation site in plain HTML/CSS with a guides-style information architecture
- a React component scaffold powered by Vite
- a Storybook setup for component-driven development
- a first imported icon batch with normalized filenames and a rename map
- a Figma reference file for the Filters Auction screen pattern
- PDF references for updated buttons, tabs, statuses, toggles, and cargo/body type states
- usage guidance for buttons, tabs, statuses, forms, and list cards
- explicit typography scale aligned to the provided desktop typography screen
- a baseline naming system for future GitHub collaboration

## Structure

```text
.
├── .storybook/
├── components/
│   └── README.md
├── docs/
│   ├── index.html
│   ├── foundations.html
│   ├── icons.html
│   └── styles.css
├── icons/
│   ├── meta/
│   ├── svg/
│   └── README.md
├── references/
│   ├── figma/
│   ├── pdf/
│   └── README.md
├── foundations/
│   └── README.md
├── patterns/
│   └── README.md
├── src/
│   ├── components/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── tokens/
│   └── tokens.json
├── package.json
└── README.md
```

## Design Direction

The source screens suggest an enterprise logistics interface with:

- main brand blue `#135CA9` as the core identity color
- bright action blue `#459EFF` for call-to-action buttons and selected interactive states
- semantic status colors for workflow visibility
- compact layouts optimized for dense operational data
- rounded controls with understated borders
- a practical visual language rather than a marketing-oriented one

## Foundations

### Color roles

- `brand`: navigation, titles, active structural elements
- `action`: primary buttons, selected controls, emphasized interaction
- `control`: field borders, focus rings, disabled fills, and component surfaces
- `status`: status pill text/fill/border combinations
- `transport`: body type normal, hover, active, error, and blocked states
- `auction`: bid, counter-offer, and destructive auction actions
- `support`: soft blue fills, borders, informational accents
- `success`: delivered, confirmed, agreed states
- `warning`: pending confirmation, alerts
- `danger`: rejected states, destructive actions
- `neutral`: disabled states, dividers, secondary text

### Typography

- Primary font stack: `Inter, Segoe UI, Arial, sans-serif`
- Desktop heading scale:
  - `h1`: `48/48`, `700`
  - `h2`: `36/40`, `700`
  - `h3`: `30/36`, `700`
  - `h4`: `24/32`, `700`
  - `h5`: `20/28`, `700`
- Body scale:
  - `lg`: `18/28`
  - `base`: `16/24`
  - `sm`: `14/20`
  - `xs`: `12/16`
- Small operational labels are still heavily used in list rows and pills

### Sizing

- Default control height: `36px`
- Compact chips and status pills: `28px`
- Large list rows: `112px` to `132px` depending on metadata density
- Primary corner radius: `10px`
- Secondary corner radius: `8px`
- Pill radius: `999px`

## Components covered

- primary, secondary, outline, success, danger, and disabled buttons
- segmented tabs with active and disabled states
- status pills with icon slot support
- text fields, selects, date fields, and multi-select tags
- checkbox, radio, and toggle controls
- transport mode tiles
- logistics request list card
- application shell pattern with top navigation, filter rail, and additional filters panel

## How to view

There are now three entry points:

- [index.html](/Users/igordmitriev/Documents/New project/index.html): redirects into the guides-style documentation entry
- [docs/index.html](/Users/igordmitriev/Documents/New project/docs/index.html): separate guides-style home page with navigation across the system
- [docs/foundations.html](/Users/igordmitriev/Documents/New project/docs/foundations.html): detailed foundations, components, statuses, and patterns page
- [docs/icons.html](/Users/igordmitriev/Documents/New project/docs/icons.html): detailed icon library
- [app.html](/Users/igordmitriev/Documents/New project/app.html): Vite entry for the React preview

## Development

The repository now supports two parallel workflows:

- static documentation via `docs/`
- React component development via `src/` and Storybook

### Suggested commands

```bash
npm install
npm run dev
npm run storybook
```

## Assumptions

Some values are inferred from screenshots rather than exported from Figma. In particular:

- exact hex values are approximated to match the visible UI
- spacing scale is normalized for consistency
- component naming is improved for long-term maintainability
- interaction states are completed where screenshots only showed a subset

## Recommended next steps

1. Add exact values from Figma variables or inspect mode when available.
2. Extend the React layer with checkbox, select, filter bar, and application shell components.
3. Add accessibility review for contrast, focus states, and keyboard interaction.
4. Connect tokens to a build format such as Style Dictionary if engineering wants platform outputs.
