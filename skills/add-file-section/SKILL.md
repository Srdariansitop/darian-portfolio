---
name: add-file-section
description: Add a new top-level file/section (like skills.yaml or contacto.ts) to the portfolio. Use when a new page-like section is needed.
---

# Add a file section

There are two kinds of files. **Page files** (`FILES`) are sections of the long page, which must END at `contacto`. **Project files** (`PFILES`, folder `proyectos`) open as their own view and are generated from `PROJECTS`; do not add sections to the long page by editing `PFILES`.

Every section is a FILE in `apps/ide-portfolio/js/components/files.js`:

`{ id, name, ext, outline: [], render: function () { return '<div class="in">...</div>'; }, text: function () { return 'searchable text'; } }`

1. Write `renderX()` in `js/components/section-views.js` (reuse `secHead`, `subHead`, `.card`, `chips`) so it matches the hero look, then push it into `FILES` BEFORE `contacto` (order = order on the page).
2. `render()` returns HTML for the CURRENT language (read `lang`, use `T('key')`, `esc()`, `chips()`, `lines(hl(obj,0))`). Do not touch the DOM inside render.
3. Headings you want in the OUTLINE: `<h2 class="t" id="unique-id" data-ol="Label">`.
4. New strings go in `js/data/i18n.js` (es AND en). New data goes in `js/data/`.
5. New extension? Register in `lib/util.js` (EXTCOL, EXTLBL, MODE).
6. `npm test`.
