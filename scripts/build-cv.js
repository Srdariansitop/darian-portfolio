#!/usr/bin/env node
/**
 * Builds the CV PDFs from cv/*.tex and copies them to apps/ide-portfolio/assets/cv/ (where the site's
 * "Download CV" button reads them).   npm run cv
 * Needs pdflatex (TeX Live / MiKTeX). Without it, the PDFs already in cv/ are just copied.
 */
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..'), CV = path.join(ROOT, 'cv'), OUT = path.join(ROOT, 'apps', 'ide-portfolio', 'assets', 'cv');
fs.mkdirSync(OUT, { recursive: true });
const has = spawnSync('pdflatex', ['--version'], { shell: true }).status === 0;
if (!has) console.warn('pdflatex not found: skipping the build and copying the existing PDFs.');
for (const lang of ['ES', 'EN']) {
  const name = 'CV_Darian_Santamarina_' + lang;
  if (has) {
    for (let i = 0; i < 2; i++) {
      const r = spawnSync('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', name + '.tex'], { cwd: CV, shell: true, encoding: 'utf8' });
      if (r.status !== 0) { console.error(r.stdout.slice(-1500)); process.exit(1); }
    }
    for (const e of ['aux', 'log', 'out']) fs.rmSync(path.join(CV, name + '.' + e), { force: true });
  }
  if (!fs.existsSync(path.join(CV, name + '.pdf'))) { console.error('Missing cv/' + name + '.pdf'); process.exit(1); }
  fs.copyFileSync(path.join(CV, name + '.pdf'), path.join(OUT, name + '.pdf'));
  console.log('OK ' + name + '.pdf');
}
