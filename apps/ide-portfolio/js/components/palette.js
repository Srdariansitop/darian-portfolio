/* Command palette (Ctrl+P). */
/* command palette */
var palSel = 0, palItems = [];
function openPalette(q) { var bg = document.getElementById('palBg'); bg.hidden = false; var i = document.getElementById('palIn'); i.value = q || ''; i.placeholder = T('goto'); renderPalette(); i.focus(); }
function closePalette() { document.getElementById('palBg').hidden = true; }
function renderPalette() {
  var q = document.getElementById('palIn').value.trim().toLowerCase();
  palItems = ALL.map(function (f) { return { label: f.name, hint: pathOf(f).slice(0, -1).join('/'), ico: fico(f.ext), run: function () { openFile(f.id); } }; });
  palItems.push({ label: T('lang') + ': Español', hint: 'ES', ico: '<span class="fi">ES</span>', run: function () { setLang('es'); } });
  palItems.push({ label: T('lang') + ': English', hint: 'EN', ico: '<span class="fi">EN</span>', run: function () { setLang('en'); } });
  palItems = palItems.filter(function (it) { return !q || it.label.toLowerCase().indexOf(q) >= 0; });
  palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
  document.getElementById('palList').innerHTML = palItems.map(function (it, i) { return '<li data-i="' + i + '" class="' + (i === palSel ? 'sel' : '') + '">' + it.ico + '<span>' + esc(it.label) + '</span><small>' + esc(it.hint) + '</small></li>'; }).join('');
}
document.getElementById('palList').addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) { palItems[+li.dataset.i].run(); closePalette(); } });
document.addEventListener('keydown', function (e) {
  var mod = e.ctrlKey || e.metaKey;
  if (mod && (e.key === 'p' || e.key === 'P' || e.key === 'k' || e.key === 'K')) { e.preventDefault(); openPalette(''); return; }
  if (document.getElementById('palBg').hidden) return;
  if (e.key === 'Escape') { closePalette(); return; }
  if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(palItems.length - 1, palSel + 1); renderPalette(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(0, palSel - 1); renderPalette(); }
  if (e.key === 'Enter' && palItems[palSel]) { palItems[palSel].run(); closePalette(); }
});

