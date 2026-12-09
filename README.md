# Darian Santamarina: portfolio

- **IDE portfolio**: VS Code-style interface, ES/EN, command palette (Ctrl+P), scroll-synced explorer.
- **CVs** (`cv/`): LaTeX, ES and EN.

## Run
`npm run dev` (or just open `index.html`). Tests: `npm install && npm test`.

## Documentation
`npm run docs` regenerates `documentation/pdf/DOCUMENTATION_ES.pdf` and `_EN.pdf` (first time: `npx playwright install chromium`). To change the docs, edit only `documentation/generate-docs.js`.

## Download CV button
The home page serves `assets/cv/CV_Darian_Santamarina_ES.pdf` / `_EN.pdf` depending on the interface language (caret = pick either). After editing `cv/*.tex`, run `npm run cv`.

## Change the logo
Replace `assets/logo.png` (square PNG, transparent background) and `favicon.png`, or point `ME.logo` / `ME.favicon` in `js/data/me.js` to another file.

## Change the profile photo
Replace `assets/profile.jpg` (square, face-centered) or edit `ME.photo` in `js/data/me.js` (empty string = initials).

## Edit content
Everything personal is in `js/data/`. See `AGENTS.md` and `skills/` for how to extend it (with OpenCode run `npm run skills:install` first).

## Pending (needs your input)
BuscoPincha dates/URL, profile photo for the avatar, the two Angular/Nest repos once public, a decision on terminal panel / menu dropdowns.
