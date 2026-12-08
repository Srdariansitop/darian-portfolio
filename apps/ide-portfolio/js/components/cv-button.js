/* "Download CV" button: downloads the CV in the current interface language (ES -> Spanish, EN -> English).
   renderCvButton() -> HTML. No language picker: switching the interface language switches the file. */
var DL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 20h14"/></svg>';
function renderCvButton() {
  return '<a class="btn cv-main" href="' + esc(ME.cv[lang]) + '" download>' + DL_ICON + esc(T('cvBtn')) + '</a>';
}
