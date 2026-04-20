---
name: pooling-design-system
description: Use this skill when working on the Pooling design system repository, including docs pages, foundations, tokens, components, icons, visual consistency, GitHub-ready structure, commits, and synchronization with GitHub.
---

# Pooling Design System

## Purpose

Maintain and extend the Pooling design system repository with consistent visual language, clean documentation, and safe GitHub workflow.

## Core Workflow

1. Inspect the existing files before editing.
2. Preserve the current Pooling visual style and repository structure.
3. Make focused changes that match the user request.
4. Verify relevant files after editing.
5. Summarize the outcome clearly.
6. When asked, commit and sync changes with GitHub.

## Brand Rules

- Primary brand color: `#135CA9`.
- Action color for buttons and selected states: `#459EFF`.
- Use compact enterprise UI patterns for logistics workflows.
- Prefer clear navigation, dense but readable layouts, subtle borders, and practical states.
- Do not introduce unrelated visual styles or decorative effects that conflict with the product UI.

## Project Map

- `docs/index.html` - main guides entry page.
- `docs/foundations.html` - foundations, components, statuses, and patterns.
- `docs/icons.html` - detailed icon library.
- `docs/styles.css` - shared documentation styles.
- `tokens/tokens.json` - design tokens.
- `src/styles/tokens.css` - CSS token output.
- `src/styles/system.css` - component/system styles.
- `src/components/` - React component scaffold and stories.
- `icons/svg/` - normalized SVG icon library.
- `icons/meta/rename-map.csv` - icon rename map.
- `references/` - Figma and PDF source references.

## Documentation Guidelines

- Keep pages easy to scan: strong section titles, short descriptions, and clear examples.
- Use Russian labels where the product UI or user request is in Russian.
- Keep links between `index.html`, `foundations.html`, and `icons.html` working.
- Add examples only when they help implementation or review.
- Avoid duplicating long content between pages.

## Component Guidelines

- Match component states from the provided screenshots, PDFs, and SVG references.
- Keep sizes and spacing consistent with the existing token scale.
- Document state differences: normal, hover, active, disabled/block, error.
- For React changes, update stories when a component API or visible state changes.

## Icon Guidelines

- Store SVG assets in `icons/svg/`.
- Use lowercase kebab-case filenames.
- Preserve semantic names when possible.
- Keep `docs/assets/icons-manifest.js` aligned with the icon library when icons change.
- Do not rename icons casually if existing documentation or examples link to them.

## GitHub Workflow

When the user asks to save or sync:

1. Run `git status --short`.
2. Stage only relevant project files.
3. Commit with a concise message.
4. Push to `origin main`.
5. Confirm the repository is synchronized.

## Safety Rules

- Do not stage unrelated local files such as commercial proposals, temporary documents, generated experiments, or private artifacts.
- Do not revert user changes unless explicitly requested.
- Do not run destructive git commands without explicit approval.
- If authentication blocks GitHub sync, explain the blocker and use GitHub Desktop or an approved credential flow.
