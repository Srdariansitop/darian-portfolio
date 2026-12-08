/* Pure helpers: language state, escaping, chips, file-icon badges. */
var lang = 'es';
try { var sv = localStorage.getItem('dp-lang'); if (sv === 'en' || sv === 'es') lang = sv; else if ((navigator.language || '').slice(0, 2) === 'en') lang = 'en'; } catch (e) {}
function T(k) { return TXT[lang][k]; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function chips(a) { return '<ul class="chips">' + a.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>'; }
function stackOf(p) { return Array.isArray(p.stack) ? p.stack : p.stack[lang]; }
var EXTCOL = { tsx: '#61dafb', md: '#8ab4ff', json: '#ffd36b', yaml: '#ff8fb8', ts: '#4f9dff', py: '#ffd36b', sh: '#7ee0a4' };
var EXTLBL = { tsx: 'TSX', md: 'MD', json: '{}', yaml: 'YML', ts: 'TS', py: 'PY', sh: 'SH' };
var MODE = { tsx: 'TypeScript React', md: 'Markdown', json: 'JSON', yaml: 'YAML', ts: 'TypeScript', py: 'Python', sh: 'Shell Script' };
function fico(ext) { return '<span class="fi" style="color:' + EXTCOL[ext] + '">' + EXTLBL[ext] + '</span>'; }
var FOLDER = '<svg class="fold" viewBox="0 0 24 24"><path d="M3 6a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>';
var CHEV = '<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';


/* Avatar content: profile photo when ME.photo is set, otherwise the initials. Falls back to initials if the image fails. */
function avatarInner() {
  return ME.photo ? '<img src="' + esc(ME.photo) + '" alt="" onerror="this.replaceWith(document.createTextNode(ME.initials))">' : esc(ME.initials);
}

/* Logo helpers. imgChain tries each URL in turn; when all fail it swaps in fbHtml (or removes the image). */
function imgChain(urls, cls, fbHtml) {
  var list = [].concat(urls).map(function (u) { return /^https?:/.test(u) ? u : 'https://cdn.simpleicons.org/' + u; });
  return '<img class="' + cls + '" src="' + list[0] + '" data-next="' + list.slice(1).join(' ') + '" data-fb="' + esc(fbHtml || '') + '" alt="" loading="lazy" onerror="imgFail(this)">';
}
function imgFail(img) {
  var nx = (img.getAttribute('data-next') || '').split(' ').filter(Boolean);
  if (nx.length) { img.setAttribute('data-next', nx.slice(1).join(' ')); img.src = nx[0]; return; }
  var fb = img.getAttribute('data-fb') || '', p = img.parentNode;
  if (fb) { var t = document.createElement('span'); t.innerHTML = fb; img.replaceWith.apply(img, [].slice.call(t.childNodes)); }
  else { if (p && p.classList) p.classList.remove('hasimg'); img.remove(); }
}
function glyphHtml(name) { return TECH_GLYPH[name] ? '<span class="tlogo glyph" aria-hidden="true"><svg viewBox="0 0 24 24">' + TECH_GLYPH[name] + '</svg></span>' : ''; }
/* techImg(name) -> logo image (with glyph fallback), a glyph, or '' */
function techImg(name) { return TECH_ICON[name] ? imgChain(TECH_ICON[name], 'tlogo', glyphHtml(name)) : glyphHtml(name); }
/* brandIcon('linkedin'|'github'|'gmail') -> logo image with a text fallback */
function brandIcon(key) { var b = BRAND[key]; return imgChain(b.icons, 'bico', esc(b.fb)); }
/* techChips(list) -> chips with logo; each links to the technology page when TECH_URL has it */
function techChips(a, cls) {
  return '<ul class="chips ' + (cls || '') + '">' + a.map(function (s) {
    var im = techImg(s), u = TECH_URL[s], inner = im + esc(s);
    return '<li class="' + (im ? 'hasimg ' : '') + (u ? 'lnk' : '') + '">' + (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener" title="' + esc(s) + '">' + inner + '</a>' : inner) + '</li>';
  }).join('') + '</ul>';
}
