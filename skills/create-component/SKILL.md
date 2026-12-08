---
name: create-component
description: Create a reusable UI component following this repo's conventions. Use before writing any new UI piece (panel, card, menu, widget).
---

# Component conventions

Classic scripts, no build step, shared global scope (ES modules fail on file://). A component is ONE file in `js/components/` plus ONE css file in `css/` (register both in `index.html`, load order matters: data, lib, components, core, main).

Rules for a reusable component:
1. Pure render: `renderX(data) -> HTML string` or `renderX()` that only writes into its own mount node. No reads of other components' DOM.
2. Data comes from `js/data/*`; text from `T()`; escape with `esc()`.
3. Behaviour through event delegation: add a `data-*` attribute and handle it once in `core/events.js`. No inline `onclick`.
4. Style only with tokens from `css/tokens.css` (`var(--accent)` etc). No hard-coded colours that already exist as tokens.
5. Name classes by component (`.tab`, `.row`, `.pal`); mobile rules live in `css/chrome-extras.css` under the 860px query.
6. Accessibility: buttons are `<button type="button">` with `aria-label`; decorative icons get `aria-hidden="true"`.
7. Call it from `renderAll()` in `core/render.js` if it must refresh on language change.
