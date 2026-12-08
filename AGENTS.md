# Darian portfolio: agent guide

Monorepo, no build step (open `index.html` or `npm run dev`).

- `apps/ide-portfolio/` VS Code-style portfolio. One long page of the main files (ends at contacto); project files open as their own view; explorer, tabs, breadcrumbs and outline follow the scroll.
- `apps/castle-site/` single-file 3D castle portfolio (Three.js r128 from cdnjs).
- `cv/` LaTeX CVs (ES, EN).
- `documentation/` bilingual docs: `generate-docs.js` builds `pdf/DOCUMENTATION_ES.pdf` and `_EN.pdf` (`npm run docs`).
- `skills/` agent skills. Install with `npm run skills:install` (copies to `.opencode/skill/` and `.claude/skills/`).

## Architecture (ide-portfolio)
`data/` (content, i18n) -> `lib/` (pure helpers, icons) -> `components/` (one UI piece each) -> `core/` (state, navigation, events, render) -> `main.js`. Scripts are loaded in that order from `index.html`.

## Rules
1. Content lives only in `js/data/`. Components never hard-code copy.
2. Every user-facing string exists in ES and EN.
3. Components are reusable: pure render functions, event delegation via `data-*`, tokens from `css/tokens.css`.
4. Do not invent facts about the owner. Ask when a detail is missing.
5. Run `npm test` before finishing. Read the relevant skill in `skills/` first.
6. ALWAYS finish by following `skills/update-documentation`: update `documentation/generate-docs.js` (DESC for every new/renamed/deleted file, CONTENT for behavior changes) and run `npm run docs` until it reports no UNDOCUMENTED paths.
