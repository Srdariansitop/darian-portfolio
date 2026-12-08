/* Smoke test (offline): page mode scroll-spy ends at contacto, project files open as their own view, language switch, palette, zero JS errors. */
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); await p.route(/^https?:/, r => r.abort());
  await p.goto('file://' + path.resolve(__dirname, '../apps/ide-portfolio') + '/index.html'); await p.waitForTimeout(400);
  const act = () => p.evaluate(() => document.querySelector('.tab.active .nm').textContent);
  const secs = () => p.evaluate(() => [...document.querySelectorAll('#doc .fsec')].map(s => s.dataset.f).join(','));
  const out = []; let fail = 0; const ok = (n, c) => { out.push((c ? 'PASS ' : 'FAIL ') + n); if (!c) fail++; };
  ok('page sections = main files only', (await secs()) === 'inicio,sobre-mi,galeria,experiencia,skills,contacto');
  await p.evaluate(() => { const d = document.getElementById('doc'); d.style.scrollBehavior = 'auto'; d.scrollTop = 99999; }); await p.waitForTimeout(200);
  ok('scroll bottom ends at contacto', (await act()) === 'contacto.ts');
  await p.click('.row[data-open="p-microservicios"]'); await p.waitForTimeout(300);
  ok('project opens as its own view', (await secs()) === 'p-microservicios' && (await act()) === 'microservicios.ts');
  await p.click('.back'); await p.waitForTimeout(600);
  ok('back returns to the long page (galeria)', (await secs()).startsWith('inicio') && (await act()) === 'galeria.tsx');
  await p.click('.pc-btn'); await p.waitForTimeout(300); ok('Explore opens project view', (await secs()) === 'p-ai-job-search');
  await p.click('.row[data-open="skills"]'); await p.waitForTimeout(1200); ok('explorer click returns to page + scrolls', (await act()) === 'skills.yaml' && (await secs()).includes('contacto'));
  await p.click('[data-lang="en"]'); await p.waitForTimeout(200);
  await p.keyboard.press('Control+p'); ok('palette opens', await p.evaluate(() => !document.getElementById('palBg').hidden));
  ok('no JS errors', errs.length === 0); console.log(out.join('\n'), errs); await b.close(); process.exit(fail ? 1 : 0);
})();
