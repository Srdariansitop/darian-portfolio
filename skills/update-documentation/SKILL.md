---
name: update-documentation
description: MANDATORY after any change to this project (files added, moved, renamed, deleted or behavior changed). Updates documentation/generate-docs.js and regenerates the ES and EN PDFs.
---

# Keep the documentation in sync

Run this at the END of every task that changed anything in the repo (code, data, CSS, skills, scripts, CV). Do not skip it for "small" changes.

1. Open `documentation/generate-docs.js`. Edit only section 1 (`CONTENT`) and section 2 (`DESC`).
2. For every file or folder you **added**: add a `DESC` entry with the exact relative path (forward slashes) and BOTH `es` and `en` text (one sentence: what it is and what it is for).
3. For every **renamed or deleted** path: rename or delete its `DESC` entry (the script prints stale entries).
4. If behavior, architecture, commands, conventions or the pending list changed: update the matching sections in `CONTENT.es` AND `CONTENT.en`.
5. Run `npm run docs`. It must end with `OK ...` and exit code 0. If it prints `UNDOCUMENTED`, add the listed paths and run it again. Do not finish while anything is listed.
6. Check that both PDFs were regenerated (`documentation/pdf/DOCUMENTATION_ES.pdf`, `..._EN.pdf`).
7. Mention in your final message which docs entries you added or changed.

Rules: Spanish and English must say the same thing. Never document files that do not exist. Never edit the PDFs by hand. If Chromium is missing, run `npx playwright install chromium` once.
