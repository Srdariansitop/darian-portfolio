# Darian Santamarina: portfolio

- **IDE portfolio** (`apps/ide-portfolio`): VS Code-style interface, ES/EN, command palette (Ctrl+P), scroll-synced explorer.
- **Castle portfolio** (`apps/castle-site`): 3D castle with Three.js.
- **CVs** (`cv/`): LaTeX, ES and EN.

## Run
`npm run dev` (or just open `apps/ide-portfolio/index.html`). Tests: `npm install && npm test`.

## Documentation
`npm run docs` regenerates `documentation/pdf/DOCUMENTATION_ES.pdf` and `_EN.pdf` (first time: `npx playwright install chromium`). To change the docs, edit only `documentation/generate-docs.js`.

## Download CV button
The home page serves `assets/cv/CV_Darian_Santamarina_ES.pdf` / `_EN.pdf` depending on the interface language (caret = pick either). After editing `cv/*.tex`, run `npm run cv`.

## Change the logo
Replace `apps/ide-portfolio/assets/logo.png` (square PNG, transparent background) and `favicon.png`, or point `ME.logo` / `ME.favicon` in `js/data/me.js` to another file.

## Change the profile photo
Replace `apps/ide-portfolio/assets/profile.jpg` (square, face-centered) or edit `ME.photo` in `js/data/me.js` (empty string = initials).

## Edit content
Everything personal is in `apps/ide-portfolio/js/data/`. See `AGENTS.md` and `skills/` for how to extend it (with OpenCode run `npm run skills:install` first).

## Pending (needs your input)
BuscoPincha dates/URL, profile photo for the avatar, the two Angular/Nest repos once public, a decision on terminal panel / menu dropdowns / 3D hero.
