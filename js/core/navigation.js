/* Navigation: scroll to a file section (page mode), open project views, scroll-spy, tabs sync. */
var lockUntil = 0;
function goTo(id, instant) {
  var s = document.getElementById('sec-' + id), doc = document.getElementById('doc'); if (!s) return;
  lockUntil = Date.now() + (instant ? 60 : 900);
  doc.scrollTo({ top: Math.max(0, s.offsetTop - parseFloat(getComputedStyle(doc).paddingTop || 0)), behavior: instant ? 'auto' : 'smooth' });
  setTimeout(spy, instant ? 80 : 950);
}
function setActive(id) {
  if (!byId(id)) return;
  if (openTabs.indexOf(id) < 0) openTabs.push(id);
  active = id;
  renderTabs(); renderMeta();
  document.querySelectorAll('.row[data-open]').forEach(function (r) { r.classList.toggle('active', r.getAttribute('data-open') === id); });
  if (view === 'explorer') renderOutline();
  try { history.replaceState(null, '', '#' + id); } catch (e) {}
}
function openFile(id) {
  var f = byId(id); if (!f) return;
  var mode = f.folder ? 'project' : 'page';
  if (mode === 'project' || docMode !== 'page') {
    /* switching between the long page and a project view (or between projects): re-render the editor */
    if (openTabs.indexOf(id) < 0) openTabs.push(id);
    active = id; renderDoc(); setActive(id);
  } else { setActive(id); goTo(id); }
  document.getElementById('sidebar').classList.remove('show');
}
function closeTab(id) {
  var i = openTabs.indexOf(id); if (i < 0) return;
  openTabs.splice(i, 1);
  if (active === id && openTabs.length) openFile(openTabs[Math.min(i, openTabs.length - 1)]); else renderTabs();
}
function spy() {
  if (docMode !== 'page' || Date.now() < lockUntil) return;
  var doc = document.getElementById('doc'), secs = doc.querySelectorAll('.fsec'); if (!secs.length) return;
  var top = doc.getBoundingClientRect().top + 90, cur = secs[0];
  secs.forEach(function (s) { if (s.getBoundingClientRect().top <= top) cur = s; });
  if (doc.scrollTop + doc.clientHeight >= doc.scrollHeight - 4) cur = secs[secs.length - 1];
  var id = cur.getAttribute('data-f');
  if (id !== active) setActive(id); else spyOutline();
}

