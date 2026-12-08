/* Page sections (about, experience, skills, contact), styled like the hero. Pure render functions: data -> HTML. */
function accentTitle(s) {
  var i = s.lastIndexOf(' ');
  return i < 0 ? '<span class="hl">' + esc(s) + '</span>' : esc(s.slice(0, i + 1)) + '<span class="hl">' + esc(s.slice(i + 1)) + '</span>';
}
/* secHead(title[, outlineId]) -> big title with the last word accented */
function secHead(title, id) {
  return '<h1 class="t"' + (id ? ' id="' + id + '" data-ol="' + esc(title) + '"' : '') + '>' + accentTitle(title) + '</h1>';
}
function subHead(title, id) { return '<h2 class="sub" id="' + id + '" data-ol="' + esc(title) + '">' + esc(title) + '</h2>'; }

function renderAbout() {
  var cap = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>';
  return '<div class="in wide">' + secHead(T('aboutH'), 'about') +
    '<div class="about-grid"><div><p class="lead">' + esc(T('lead')) + '</p><p class="lead">' + esc(T('aboutP')) + '</p></div>' +
    '<div class="avatar big" aria-hidden="true">' + avatarInner() + '</div></div>' +
    subHead(T('eduH'), 'edu') +
    '<div class="card edu">' + (ME.uniLogo ? '<img class="edu-logo" src="' + esc(ME.uniLogo) + '" alt="' + esc(T('uniName')) + '" loading="lazy">' : '<div class="ic">' + cap + '</div>') + '<div><b>' + esc(T('degree')) + '</b><span>' + esc(T('uni')) + '</span></div></div>' +
    '</div>';
}

function renderExperience() {
  var items = EXPERIENCE.map(function (x) {
    var logo = x.logo ? '<img class="tl-logo" src="' + esc(x.logo) + '" alt="' + esc(x.org[lang]) + '" loading="lazy">' : '<div class="tl-logo ph" aria-hidden="true">' + esc(x.initials) + '</div>';
    var org = x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.org[lang]) + '</a>' : esc(x.org[lang]);
    var link = x.url ? '<a class="tl-link" href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.url.replace(/^https?:\/\//, '')) + ' &#8599;</a>' : '';
    var bl = x.bullets[lang];
    return '<article class="tl-item"><div class="tl-side"><div class="tl-date">' + esc(x.dates[lang]) + '</div>' + logo + '</div>' +
      '<div class="tl-main"><h2 class="tl-title">' + org + ' | ' + esc(x.role[lang]) + '</h2>' +
      (x.sub ? '<div class="tl-sub">' + esc(x.sub[lang]) + (link ? ' &middot; ' + link : '') + '</div>' : '') +
      (bl.length ? '<ul class="tl-list">' + bl.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' : '') +
      (x.stack ? techChips(x.stack) : '') + '<div class="tl-sep"></div></div></article>';
  }).join('');
  return '<div class="in wide">' + secHead(T('expH')) + '<div class="tl">' + items + '</div></div>';
}

function renderSkills() {
  return '<div class="in wide">' + secHead(T('skH')) + '<div class="skgrid">' +
    SKILLS.map(function (g) { return '<div class="card skcard"><h3>' + esc(g.t[lang]) + '</h3>' + techChips(g.v) + '</div>'; }).join('') + '</div></div>';
}

function renderContact() {
  var loc = lang === 'es' ? 'La Habana, Cuba' : 'Havana, Cuba';
  var lin = decodeURIComponent(ME.linkedin.replace(/^https?:\/\/(www\.)?/, '')), gh = ME.github.replace(/^https?:\/\//, '');
  function ext(url) { return '<a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(T('open')) + ' &rarr;</a>'; }
  var cards = [
    { ico: brandIcon('gmail'), lbl: T('emailL'), val: ME.email, acts: '<button class="btn pri" type="button" data-copy="' + esc(ME.email) + '">' + esc(T('copyMail')) + '</button><a class="btn" href="mailto:' + esc(ME.email) + '">' + esc(T('writeMe')) + '</a>' },
    { ico: brandIcon('linkedin'), lbl: 'LinkedIn', val: lin, acts: ext(ME.linkedin) },
    { ico: brandIcon('github'), lbl: 'GitHub', val: gh, acts: ext(ME.github) }
  ];
  return '<div class="in wide">' + secHead(T('contactH')) +
    '<p class="lead">' + esc(T('contactLead')) + '</p><span class="pill"><i></i>' + esc(loc) + '</span>' +
    '<div class="cgrid">' + cards.map(function (c) {
      return '<div class="card ccard"><div class="ico">' + c.ico + '</div><div class="lbl">' + esc(c.lbl) + '</div><div class="val">' + esc(c.val) + '</div><div class="acts">' + c.acts + '</div></div>';
    }).join('') + '</div></div>';
}
