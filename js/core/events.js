/* Global event delegation (data-open, data-close, data-copy, data-view, data-toggle, data-scroll). */
/* ============ events ============ */
function copyText(text, btn) {
  var old = btn.textContent, done = function () { btn.textContent = T('copied'); setTimeout(function () { btn.textContent = old; }, 1400); };
  var fb = function () { done(); };
  try { navigator.clipboard.writeText(text).then(done, fb); } catch (e) { fb(); }
}
function setLang(l) { lang = l; try { localStorage.setItem('dp-lang', l); } catch (e) {} renderAll(); }

document.addEventListener('click', function (e) {
  var t = e.target;
  var x = t.closest('[data-close]'); if (x) { e.stopPropagation(); closeTab(x.getAttribute('data-close')); return; }
  var o = t.closest('[data-open]'); if (o) { openFile(o.getAttribute('data-open')); closePalette(); return; }
  var c = t.closest('[data-copy]'); if (c) { copyText(c.getAttribute('data-copy'), c); return; }
  var v = t.closest('[data-view]'); if (v) { var nv = v.getAttribute('data-view'); if (nv === view && sideOpen) sideOpen = false; else { view = nv; sideOpen = true; } document.querySelector('.body').style.gridTemplateColumns = sideOpen ? '' : '48px 0px minmax(0,1fr)'; document.getElementById('sidebar').style.visibility = sideOpen ? '' : 'hidden'; renderActivity(); renderSidebar(); return; }
  var tg = t.closest('[data-toggle]'); if (tg) { var k = tg.getAttribute('data-toggle'); if (k === 'folder') folderOpen = !folderOpen; if (k === 'explorer') explorerOpen = !explorerOpen; if (k === 'outline') outlineOpen = !outlineOpen; renderSidebar(); return; }
  var sc = t.closest('[data-scroll]'); if (sc) { var el = document.getElementById(sc.getAttribute('data-scroll')); if (el) el.scrollIntoView({ block: 'start' }); document.getElementById('sidebar').classList.remove('show'); return; }
  var lb = t.closest('.seg button'); if (lb) { setLang(lb.dataset.lang); return; }
  if (t.closest('#langBtn')) { setLang(lang === 'es' ? 'en' : 'es'); return; }
  if (t.closest('[data-act="palette-lang"]')) { openPalette('idioma'); return; }
  if (t.closest('#cmd')) { openPalette(''); return; }
  if (t.closest('#hamb')) { document.getElementById('sidebar').classList.toggle('show'); return; }
  if (t.id === 'palBg') closePalette();
});

/* Project preview GIFs load only while their card is hovered, and restart on each entry. */
document.addEventListener('pointerover', function (e) {
  var card = e.target.closest('.pcard'), gif = card && card.querySelector('[data-hover-gif]');
  if (!gif || (e.relatedTarget && card.contains(e.relatedTarget))) return;
  gif.src = gif.getAttribute('data-hover-gif');
  card.classList.add('is-playing');
});
document.addEventListener('pointerout', function (e) {
  var card = e.target.closest('.pcard');
  if (!card || (e.relatedTarget && card.contains(e.relatedTarget))) return;
  var gif = card.querySelector('[data-hover-gif]');
  if (gif) { gif.removeAttribute('src'); card.classList.remove('is-playing'); }
});

document.addEventListener('input', function (e) {
  if (e.target.id === 'sq') {
    var q = e.target.value.trim().toLowerCase(), res = document.getElementById('sres');
    if (!q) { res.innerHTML = '<div class="empty-s">' + T('typeFile') + '</div>'; return; }
    var hits = ALL.filter(function (f) { return (f.name + ' ' + f.text()).toLowerCase().indexOf(q) >= 0; });
    res.innerHTML = hits.length ? hits.map(function (f) {
      var tx = f.text(), i = tx.toLowerCase().indexOf(q), snip = i >= 0 ? tx.slice(Math.max(0, i - 20), i + 60) : tx.slice(0, 70);
      return '<div class="res" data-open="' + f.id + '"><b>' + f.name + '</b><span>' + esc(snip) + '</span></div>';
    }).join('') : '<div class="empty-s">' + T('noRes') + '</div>';
  }
  if (e.target.id === 'palIn') renderPalette();
});


document.getElementById('doc').addEventListener('scroll', function () { requestAnimationFrame(spy); }, { passive: true });
window.addEventListener('hashchange', function () { var id = location.hash.slice(1); if (byId(id) && id !== active) openFile(id, true); });

/* mobile drawer: tap outside the sidebar to close it */
document.addEventListener('click', function (e) { if (!e.target.closest('#sidebar') && !e.target.closest('#hamb')) document.getElementById('sidebar').classList.remove('show'); });
