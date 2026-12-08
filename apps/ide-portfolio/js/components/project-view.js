/* Project views: each project (and the "more projects" list) opens as its own page inside the editor. */
function renderProjectView(p) {
  var pl = PLAIN[p.id] || { what: p.tag, problem: p.desc, solution: p.metric };
  var others = PROJECTS.filter(function (q) { return q.id !== p.id; }).slice(0, 3);
  var tiles = p.metric[lang].split(' · ').map(function (m) { return '<div class="mtile">' + esc(m) + '</div>'; }).join('');
  return '<div class="in wide pv">' +
    '<button class="back" type="button" data-open="galeria">&larr; ' + esc(T('back')) + '</button>' +
    '<div class="pv-cover">' + projectCover(p, true) + '</div>' +
    '<span class="tagpill">' + esc(p.tag[lang]) + '</span><h1 class="t">' + accentTitle(p.name[lang]) + '</h1>' +
    '<p class="lead">' + esc(pl.what[lang]) + '</p>' +
    '<div class="pv-grid"><div class="card"><h2 class="sub">' + esc(T('probH')) + '</h2><p class="pv-p">' + esc(pl.problem[lang]) + '</p></div>' +
    '<div class="card"><h2 class="sub">' + esc(T('solH')) + '</h2><p class="pv-p">' + esc(pl.solution[lang]) + '</p></div></div>' +
    '<p class="pv-tech"><b>' + esc(T('techH')) + ':</b> ' + esc(p.desc[lang]) + '</p>' +
    '<div class="pv-grid"><div class="card"><h2 class="sub">' + esc(T('metricL')) + '</h2><div class="mtiles">' + tiles + '</div></div>' +
    '<div class="card"><h2 class="sub">' + esc(T('stackH')) + '</h2><div class="tnames">' +
    stackOf(p).map(function (s) { var u = TECH_URL[s], inner = techDot(s, true) + '<em>' + esc(s) + '</em>'; return u ? '<a class="tn" href="' + esc(u) + '" target="_blank" rel="noopener">' + inner + '</a>' : '<span class="tn">' + inner + '</span>'; }).join('') + '</div></div></div>' +
    '<div class="clone"><span class="pr">$</span><code>git clone ' + esc(p.url) + '.git</code>' + copyBtn('git clone ' + p.url + '.git', T('copy')) + '</div>' +
    '<div class="btns"><a class="btn pri" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(T('repo')) + ' &rarr;</a></div>' +
    '<h2 class="sub">' + esc(T('moreH')) + '</h2><div class="pgrid">' + others.map(renderProjectCard).join('') + '</div></div>';
}
function renderMoreView() {
  return '<div class="in wide pv"><button class="back" type="button" data-open="galeria">&larr; ' + esc(T('back')) + '</button>' +
    '<h1 class="t">' + accentTitle(T('moreH')) + '</h1><p class="lead">' + esc(T('moreDesc')) + '</p>' +
    '<div class="pgrid">' + MORE.map(renderMoreCard).join('') + '</div></div>';
}
