/* Editor: page mode = main files as sections of one long page; project mode = a single project file. Crumbs, status meta, typing effect. */
function renderDoc() {
  var doc = document.getElementById('doc'), f = byId(active);
  clearTimeout(typer);
  if (f && f.folder) {
    /* project files open as their own view (not part of the long page) */
    docMode = 'project';
    doc.innerHTML = '<section class="fsec single" id="sec-' + f.id + '" data-f="' + f.id + '">' + f.render() + '</section>';
    doc.scrollTop = 0;
    renderMeta(); initReveal();
    return;
  }
  docMode = 'page';
  doc.innerHTML = FILES.map(function (g, i) {
    return '<section class="fsec" id="sec-' + g.id + '" data-f="' + g.id + '">' + (i ? '<div class="fhead">' + fico(g.ext) + '<span>' + esc(pathOf(g).slice(1).join('/')) + '</span></div>' : '') + g.render() + '</section>';
  }).join('');
  renderMeta(); startTyping(); initReveal();
  if (active && active !== FILES[0].id) goTo(active, true); else doc.scrollTop = 0;
}
function renderMeta() {
  var f = byId(active); if (!f) return;
  var crumbs = document.getElementById('crumbs'), mode = document.getElementById('mode'), pos = document.getElementById('pos');
  crumbs.innerHTML = pathOf(f).map(function (s, i, a) { return (i === a.length - 1 ? '<b>' + esc(s) + '</b>' : esc(s) + ' <i>&rsaquo;</i>'); }).join(' ');
  mode.textContent = MODE[f.ext];
  pos.textContent = 'Ln ' + (3 + ALL.indexOf(f) * 2) + ', Col ' + (8 + ALL.indexOf(f));
}
function startTyping() {
  var el = document.getElementById('typed'); if (!el) return;
  var words = ME.roles[lang], wi = 0, ci = 0, del = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = words[0]; return; }
  (function tick() {
    var w = words[wi];
    el.textContent = w.slice(0, ci);
    if (!del && ci === w.length) { del = true; typer = setTimeout(tick, 1500); return; }
    if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; typer = setTimeout(tick, 350); return; }
    ci += del ? -1 : 1; typer = setTimeout(tick, del ? 45 : 90);
  })();
}
