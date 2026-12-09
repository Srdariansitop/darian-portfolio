#!/usr/bin/env node
/**
 * Builds (LaTeX -> PDF) and ships the CVs into the site's assets.
 * - Compiles cv/*.tex with pdflatex (requires a TeX distribution, e.g. MiKTeX/TeX Live)
 * - Copies the PDFs to assets/cv so the web's "Download CV" button serves them.
 *
 * Usage:
 *   npm run cv          # build ES + EN
 *   npm run cv -- es    # build Spanish only
 *   npm run cv -- en    # build English only
 */
const { execSync } = require('child_process');
const { copyFileSync, existsSync, mkdirSync } = require('fs');
const { join } = require('path');

const root = join(__dirname, '..');
const cvDir = join(root, 'cv');
const outDir = join(root, 'assets', 'cv');
const targets = {
  es: 'CV_Darian_Santamarina_ES.tex',
  en: 'CV_Darian_Santamarina_EN.tex'
};

const args = process.argv.slice(2).filter(a => a === 'es' || a === 'en');
const langs = args.length ? args : ['es', 'en'];
mkdirSync(outDir, { recursive: true });

for (const lang of langs) {
  const tex = targets[lang];
  const texPath = join(cvDir, tex);
  if (!existsSync(texPath)) { console.error('Missing: ' + texPath); process.exit(1); }
  console.log('> pdflatex ' + tex);
  try {
    // run twice for layout/refs; keep output quiet; stay inside cv/ for aux files
    for (let i = 0; i < 2; i++) {
      execSync(`pdflatex -interaction=nonstopmode -halt-on-error "${tex}"`, { cwd: cvDir, stdio: 'pipe' });
    }
  } catch (e) {
    const log = e.stdout ? e.stdout.toString().slice(-1200) : e.message;
    console.error('pdflatex failed for ' + tex + ':\n' + log);
    process.exit(1);
  }
  const pdf = tex.replace(/\.tex$/, '.pdf');
  copyFileSync(join(cvDir, pdf), join(outDir, pdf));
  console.log('  -> assets/cv/' + pdf);
}
console.log('Done.');
