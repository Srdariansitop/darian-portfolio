---
name: verify-ui
description: Run the smoke test and check the portfolio in a browser before finishing any UI change.
---

# Verify

1. `npm install` once (installs playwright), then `npm test`: it loads the app offline and checks scroll-spy, explorer click, language switch, command palette and zero JS errors.
2. For visual checks take screenshots at 1280x800 and 390x844 with Playwright (`deviceScaleFactor: 2` if a person will look).
3. Fonts (Google Fonts) and the castle site's Three.js come from CDNs; offline runs will not show them, say so instead of claiming it looks right.
