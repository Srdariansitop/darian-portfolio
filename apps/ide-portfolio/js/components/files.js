/* File registry: FILES = sections of the long page (end at contacto); PFILES = project views. Each = { id, name, ext, outline, render(), text() }. */
/* ============ files ============ */
function copyBtn(text, label) { return '<button type="button" data-copy="' + esc(text) + '">' + label + '</button>'; }

var FILES = [
  { id: 'inicio', name: 'inicio.tsx', ext: 'tsx', outline: [],
    render: function () {
      return '<div class="in">' +
        '<div class="hero-top"><div class="avatar" aria-hidden="true">' + avatarInner() + '</div><span class="pill"><i></i>' + T('avail') + '</span></div>' +
        '<h1 class="t">' + T('hello') + ' <span class="hl">' + ME.name.split(' ')[0] + '</span></h1>' +
        '<div class="role"><span class="br">&lt;</span><span id="typed"></span><span class="caret"></span><span class="br">/&gt;</span></div>' +
        '<p>' + T('lead') + '</p>' +
        '<div class="btns"><button class="btn pri" type="button" data-open="contacto">' + T('cta1') + '</button><button class="btn" type="button" data-open="galeria">' + T('cta2') + '</button>' + renderCvButton() + '</div>' +
        '<div class="btns soc-inline"><a class="btn" href="' + ME.linkedin + '" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="' + ME.github + '" target="_blank" rel="noopener">GitHub</a></div>' +
        '</div>' +
        '<div class="rail"><a href="' + ME.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + brandIcon('linkedin') + '</a><a href="' + ME.github + '" target="_blank" rel="noopener" aria-label="GitHub">' + brandIcon('github') + '</a><button type="button" data-open="contacto" aria-label="Email">' + brandIcon('gmail') + '</button></div>';
    }, text: function () { return T('lead') + ' ' + ME.name; } },
  { id: 'sobre-mi', name: 'sobre_mi.md', ext: 'md', outline: ['about', 'edu'],
    render: renderAbout,
    text: function () { return T('lead') + ' ' + T('aboutP') + ' ' + T('degree'); } },
  { id: 'galeria', name: 'galeria.tsx', ext: 'tsx', outline: [],
    render: function () {
      return '<div class="in wide"><h1 class="t">' + accentTitle(T('galleryH')) + '</h1><div class="pgrid">' + PROJECTS.map(renderProjectCard).join('') + renderMoreLinkCard() + '</div></div>';
    }, text: function () { return PROJECTS.map(function (p) { return p.name[lang] + ' ' + p.desc[lang]; }).join(' '); } },
  { id: 'experiencia', name: 'experiencia.json', ext: 'json', outline: [],
    render: renderExperience,
    text: function () { return EXPERIENCE.map(function (x) { return x.org[lang] + ' ' + x.role[lang] + ' ' + (x.sub ? x.sub[lang] : '') + ' ' + x.bullets[lang].join(' '); }).join(' '); } },
  { id: 'skills', name: 'skills.yaml', ext: 'yaml', outline: [],
    render: renderSkills,
    text: function () { return SKILLS.map(function (g) { return g.v.join(' '); }).join(' '); } },
  { id: 'contacto', name: 'contacto.ts', ext: 'ts', outline: [],
    render: renderContact,
    text: function () { return ME.email + ' LinkedIn GitHub'; } }
];
/* Project files (folder "proyectos"): each one opens as its own view, outside the long page. */
var PFILES = PROJECTS.map(function (p) {
  return { id: p.id, name: p.file, ext: p.ext, folder: 'proyectos', outline: [],
    render: function () { return renderProjectView(p); },
    text: function () { return p.name[lang] + ' ' + p.desc[lang] + ' ' + stackOf(p).join(' '); } };
});
PFILES.push({ id: 'p-otros', name: 'otros.md', ext: 'md', folder: 'proyectos', outline: [],
  render: renderMoreView,
  text: function () { return MORE.map(function (m) { return moreName(m) + ' ' + m[lang]; }).join(' '); } });
var ALL = FILES.concat(PFILES);
function byId(id) { for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i]; return null; }
function pathOf(f) { return f.folder ? ['portfolio', T('folder'), f.name] : ['portfolio', f.name]; }

