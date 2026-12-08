---
name: sync-cv-with-portfolio
description: Keep the LaTeX CVs (cv/*.tex) and the portfolio data consistent. Use when a project, metric, skill or experience changes.
---

# CV <-> portfolio sync

Source of truth: `js/data/*`. The CVs are in `cv/CV_*_ES.tex` and `_EN.tex` (pdflatex, article class, 2 pages).
1. Change data first, then mirror the same facts in both .tex files (same numbers, same order: AI Job Search first).
2. Never invent metrics, dates or employers. Missing: BuscoPincha dates/URL.
3. Escape LaTeX: `\\#`, `\\%`, `\\&`, `C\\#`. Compile: `cd cv && pdflatex CV_Darian_Santamarina_EN.tex` (twice) and confirm 2 pages.
4. After editing the .tex files run `npm run cv`: it rebuilds `cv/*.pdf` and copies them to `apps/ide-portfolio/assets/cv/`, which the site's Download CV button serves (ES or EN depending on the interface language).
