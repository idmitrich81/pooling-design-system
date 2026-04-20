# Icons

First imported icon batch from `/Users/igordmitriev/Desktop/Icons`.

## Structure

```text
icons/
├── meta/
│   └── rename-map.csv
├── svg/
│   └── *.svg
└── README.md
```

## What was done

- copied `443` SVG icons into the repository
- added `cargo-alco-16.svg` from the new status source batch
- added `15` real body type state SVGs as `body-type-{tent|ref|isot}-{state}.svg`
- normalized file names to lowercase kebab-case
- replaced spaces and underscores with hyphens
- preserved most existing semantic names
- generated a rename map for traceability

## Naming convention

Preferred icon naming format:

```text
{category}-{subject}-{size}-{style}.svg
```

Examples:

- `calendar-16-light.svg`
- `ui-filter-funnel-16-solid.svg`
- `people-1-check-16-light.svg`
- `logo-telegram-16-solid.svg`

## Files to review later

These names were normalized technically, but they still need semantic clarification:

- `icon-generic.svg`
- `xxx-16-light.svg`
- `xxx-16-light-1.svg`
- `xxx-16-light-2.svg`
- `xxx-16-light-3.svg`
- `xxx-16-solid.svg`
- `xxx-16-solid-1.svg`
- `xxx-16-solid-2.svg`
- `xxx-16-solid-3.svg`
- `contract-color-1.svg`
- `market-color-1.svg`

## Traceability

Original-to-renamed mapping is stored in [icons/meta/rename-map.csv](/Users/igordmitriev/Documents/New project/icons/meta/rename-map.csv).
