/* Status bar, language button and (decorative) menu. */
function renderStatus() {
  document.getElementById('langBtn').innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>' + (lang === 'es' ? 'Español' : 'English');
  document.getElementById('cmdText').textContent = 'darian-portfolio';
  document.getElementById('menu').innerHTML = (lang === 'es' ? ['Archivo', 'Editar', 'Selección', 'Ver', 'Ir', 'Ejecutar', 'Terminal', 'Ayuda'] : ['File', 'Edit', 'Selection', 'View', 'Go', 'Run', 'Terminal', 'Help']).map(function (m) { return '<span>' + m + '</span>'; }).join('');
  document.querySelectorAll('.seg button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
  document.documentElement.lang = lang;
}
