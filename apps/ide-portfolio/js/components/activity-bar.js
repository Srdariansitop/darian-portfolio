/* Activity bar (left icon rail). */
function renderActivity() {
  var top = ['explorer', 'search', 'scm', 'run', 'ext', 'remote'].map(function (v) {
    var live = v === 'explorer' || v === 'search' || v === 'scm' || v === 'ext';
    return '<button class="ab" type="button"' + (live ? ' data-view="' + v + '" aria-pressed="' + (view === v && sideOpen) + '"' : '') + ' aria-label="' + T(v) + '" title="' + T(v) + '">' + ICONS[v] + '</button>';
  }).join('');
  document.getElementById('abTop').innerHTML = top;
  document.getElementById('abBot').innerHTML = '<button class="ab" type="button" aria-label="' + T('account') + '" title="' + T('account') + '">' + '<span class="av">' + avatarInner() + '</span></button><button class="ab" type="button" data-act="palette-lang" aria-label="' + T('settings') + '" title="' + T('settings') + '">' + ICONS.gear + '</button>';
}
