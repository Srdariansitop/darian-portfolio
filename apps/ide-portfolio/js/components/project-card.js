/* Project gallery card: cover, title, clamped description, tech dots and an "Explore" button.
   renderProjectCard(project) -> HTML. Behaviour: [data-open] is handled once in core/events.js. */
function techDot(name, plain) {
  var h = 0; for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  var label = name.replace(/[^A-Za-z0-9#+]/g, '').slice(0, 2), im = techImg(name), u = TECH_URL[name];
  var cls = 'tdot' + (im ? ' hasimg' : ''), inner = im + esc(label), st = ' style="--h:' + h + '"';
  return u && !plain ? '<a class="' + cls + '" href="' + esc(u) + '" target="_blank" rel="noopener" title="' + esc(name) + '"' + st + '>' + inner + '</a>'
                     : '<span class="' + cls + '" title="' + esc(name) + '"' + st + '>' + inner + '</span>';
}
function projectCover(p, autoplayGif) {
  if (p.cover) return '<img class="cv-img" src="' + esc(p.cover) + '" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'cv-img\'}))">' +
    (p.hoverCover ? '<img class="cv-gif" ' + (autoplayGif ? 'src="' + esc(p.hoverCover) + '"' : 'data-hover-gif="' + esc(p.hoverCover) + '"') + ' alt="" aria-hidden="true">' : '');
  var c = p.colors || ['#7c5cff', '#2a2d7c'];
  return '<div class="cv-gen" style="--c1:' + c[0] + ';--c2:' + c[1] + '"><span class="cv-name">' + esc(p.name[lang]) + '</span>' +
    '<div class="cv-win"><div class="cv-bar"><i></i><i></i><i></i><b>' + esc(p.file) + '</b></div>' +
    '<div class="cv-lines"><s style="width:62%"></s><s style="width:84%"></s><s style="width:48%"></s><s style="width:72%"></s><s style="width:36%"></s></div></div></div>';
}
function renderProjectCard(p) {
  var st = stackOf(p), shown = st.slice(0, 4), extra = st.length - shown.length;
  return '<article class="pcard"><div class="pc-cover" data-open="' + p.id + '">' + projectCover(p) + '</div>' +
    '<div class="pc-body"><h3 class="pc-title">' + esc(p.name[lang]) + '</h3><p class="pc-desc">' + esc(p.desc[lang]) + '</p>' +
    '<div class="pc-foot"><div class="tdots">' + shown.map(techDot).join('') + (extra > 0 ? '<span class="tdot more">+' + extra + '</span>' : '') + '</div>' +
    '<button class="pc-btn" type="button" data-open="' + p.id + '">' + esc(T('explore')) +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/></svg></button></div></div></article>';
}

/* Small-project card (MORE list): generated cover, longer description, tech dots and a repo link. */
function moreName(m) { return lang === 'en' && m.nEn ? m.nEn : m.n; }
function renderMoreCard(m) {
  var shown = m.stack.slice(0, 4);
  return '<article class="pcard"><a class="pc-cover" href="' + esc(m.url) + '" target="_blank" rel="noopener">' +
    projectCover({ name: { es: moreName(m), en: moreName(m) }, file: m.file, colors: m.colors }) + '</a>' +
    '<div class="pc-body"><h3 class="pc-title">' + esc(moreName(m)) + '</h3><p class="pc-desc full">' + esc(m[lang]) + '</p>' +
    '<div class="pc-foot"><div class="tdots">' + shown.map(techDot).join('') + '</div>' +
    '<a class="pc-btn" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(T('repo')) + ' &rarr;</a></div></div></article>';
}
/* Last gallery card: links to the full list of other projects (otros.md). */
function renderMoreLinkCard() {
  var names = MORE.map(function (m) { return '<s>' + esc(moreName(m)) + '</s>'; }).join('');
  return '<article class="pcard pc-more"><div class="pc-cover" data-open="p-otros"><div class="cv-gen" style="--c1:#2b3a8f;--c2:#0e1230"><span class="cv-name">' + esc(T('moreH')) + '</span>' +
    '<div class="more-list">' + names + '</div></div></div>' +
    '<div class="pc-body"><h3 class="pc-title">' + esc(T('moreH')) + ' (' + MORE.length + ')</h3><p class="pc-desc">' + esc(T('moreDesc')) + '</p>' +
    '<div class="pc-foot"><span></span><button class="pc-btn" type="button" data-open="p-otros">' + esc(T('seeAll')) + ' &rarr;</button></div></div></article>';
}
