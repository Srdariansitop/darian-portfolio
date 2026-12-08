/* Boot: honour #hash, then render. */
(function () { var id = location.hash.slice(1); if (byId(id)) { openTabs = [id]; active = id; } })();
renderAll();

/* Logo + favicon come from ME (data/me.js), so swapping them never touches components. */
(function () {
  var img = document.getElementById('appLogo'), fav = document.getElementById('favicon');
  if (fav && ME.favicon) fav.href = ME.favicon;
  if (!img) return;
  img.onerror = function () { img.replaceWith(document.createTextNode('</>')); };
  img.src = ME.logo;
})();
