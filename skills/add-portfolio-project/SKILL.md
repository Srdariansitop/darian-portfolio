---
name: add-portfolio-project
description: Add or edit a project in the IDE portfolio (data/projects.js) with ES and EN text. Use when the user wants a new project file, metric or stack change.
---

# Add a project

1. Open `apps/ide-portfolio/js/data/projects.js`.
2. Append an object to `PROJECTS`: `id` (`p-kebab`), `file` (e.g. `my-app.ts`), `ext` (must exist in `EXTCOL`/`EXTLBL`/`MODE` in `lib/util.js`; add it there if new), `url`, `stack` (array, or `{es:[],en:[]}` if words need translating), and `name`, `tag`, `desc`, `metric` as `{es, en}`.
3. Small repos go in `MORE` as `{n, nEn?, url, file, colors: [c1, c2], stack: [], es, en}`; `es`/`en` is a fuller 2-3 sentence description (no invented facts). The last gallery card links to this list automatically.
3a. Also add a `PLAIN['<id>']` entry (same file) with `what`, `problem`, `solution` as `{es, en}`: 1-2 short sentences each, no jargon, so someone with basic knowledge understands what problem it solves.
3b. Gallery card: optional `colors: [c1, c2]` for the generated cover and optional `cover: 'assets/projects/<id>.png'` (a real screenshot) and `hoverCover: 'assets/projects/<id>-hover.gif'` (plays on hover; keep it under ~1.5 MB; put the files in `assets/projects/` and document it in `documentation/generate-docs.js`).
3c. The project automatically gets: a gallery card, an explorer file under `proyectos`, and its own page view (`renderProjectView`). Nothing else to wire.
4. Never edit `components/files.js`: `PFILES` is generated from `PROJECTS`.
5. Run `npm test` and check the new file shows in the explorer and the tab strip.

Rules: use only facts the user gave (no invented numbers); both languages are mandatory; featured order = array order (strongest first).
