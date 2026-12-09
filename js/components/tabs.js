/* Tab strip. */
function renderTabs() {
  var h = openTabs.map(function (id) {
    var f = byId(id);
    return '<div class="tab' + (id === active ? ' active' : '') + '" role="tab" aria-selected="' + (id === active) + '" data-open="' + id + '">' + fico(f.ext) + '<span class="nm">' + f.name + '</span><button class="x" type="button" data-close="' + id + '" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
  }).join('');
  document.getElementById('tabs').innerHTML = h;
  var a = document.querySelector('.tab.active'); if (a && a.scrollIntoView) a.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
