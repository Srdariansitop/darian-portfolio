/* Global UI state. */
/* ============ state ============ */
var openTabs = ['inicio'], active = 'inicio', view = 'explorer', folderOpen = true, sideOpen = true, explorerOpen = true, outlineOpen = true;
var typer = null;
var docMode = 'page';   // 'page' = long scroll of the main files; 'project' = one project file on its own

function setHash(id) { try { if (id && location.hash !== '#' + id) location.hash = id; } catch (e) {} }
