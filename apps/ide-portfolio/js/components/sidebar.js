/* Sidebar views: explorer, search, source control, extensions + outline. */
function fileRow(f, d) {
  return '<button class="row' + (f.id === active ? ' active' : '') + '" type="button" data-open="' + f.id + '" style="--d:' + d + '">' + fico(f.ext) + '<span class="nm">' + f.name + '</span></button>';
}
function renderSidebar() {
  var title = document.getElementById('sbTitle'), body = document.getElementById('sbBody');
  title.textContent = view === 'explorer' ? T('explorer') : T(view);
  var h = '';
  if (view === 'explorer') {
    h += '<div class="' + (explorerOpen ? 'open' : '') + '"><button class="sec-h" type="button" data-toggle="explorer">' + CHEV + T('portfolio') + '</button><div class="kids">';
    FILES.forEach(function (f) { h += fileRow(f, 0); });
    h += '<div class="' + (folderOpen ? 'open' : '') + '"><button class="row" type="button" data-toggle="folder">' + CHEV + FOLDER + '<span class="nm">' + T('folder') + '</span></button><div class="kids">';
    PFILES.forEach(function (f) { h += fileRow(f, 1); });
    h += '</div></div></div></div>';
    h += '<div class="' + (outlineOpen ? 'open' : '') + '"><button class="sec-h" type="button" data-toggle="outline">' + CHEV + T('outline') + '</button><div class="kids" id="outlineKids"></div></div>';
  } else if (view === 'search') {
    h += '<input class="sinput" id="sq" type="text" placeholder="' + esc(T('searchPh')) + '" autocomplete="off"><div id="sres"><div class="empty-s">' + T('typeFile') + '</div></div>';
  } else if (view === 'scm') {
    h += '<div class="sec-h" style="cursor:default">' + T('branch') + ': main</div><div class="empty-s"><a href="' + ME.github + '" target="_blank" rel="noopener">github.com/Srdariansitop</a></div>';
    PROJECTS.forEach(function (p) { h += '<button class="row" type="button" data-open="' + p.id + '">' + fico(p.ext) + '<span class="nm">' + p.name[lang] + '</span></button>'; });
  } else if (view === 'ext') {
    SKILLS.forEach(function (g) { h += '<div class="ext"><b>' + (lang === 'es' ? g.k : g.en) + '</b>' + chips(g.v) + '</div>'; });
  }
  body.innerHTML = h;
  if (view === 'explorer') renderOutline();
}
function renderOutline() {
  var box = document.getElementById('outlineKids'); if (!box) return;
  var heads = document.querySelectorAll('#sec-' + active + ' [data-ol]'), h = '';
  if (!heads.length) h = '<div class="empty-s">—</div>';
  heads.forEach(function (el) { h += '<button class="row outline-i" type="button" data-scroll="' + el.id + '">' + esc(el.getAttribute('data-ol')) + '</button>'; });
  box.innerHTML = h;
  spyOutline();
}
function spyOutline() {
  var doc = document.getElementById('doc'), heads = document.querySelectorAll('#sec-' + active + ' [data-ol]'), items = document.querySelectorAll('#outlineKids .outline-i');
  if (!heads.length || !items.length) return;
  var cur = 0, top = doc.getBoundingClientRect().top + 80;
  heads.forEach(function (el, i) { if (el.getBoundingClientRect().top <= top) cur = i; });
  if (doc.scrollTop + doc.clientHeight >= doc.scrollHeight - 4) cur = heads.length - 1;
  items.forEach(function (it, i) { it.classList.toggle('cur', i === cur); });
  var sb = document.getElementById('sbBody'), it = items[cur];
  if (sb && it && (it.offsetTop < sb.scrollTop || it.offsetTop + it.offsetHeight > sb.scrollTop + sb.clientHeight)) sb.scrollTop = it.offsetTop - sb.clientHeight / 2;
}


