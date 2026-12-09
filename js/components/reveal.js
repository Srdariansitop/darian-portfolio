/* Scroll reveal: blocks of text and cards fade/slide in as they enter the editor viewport.
   initReveal() is called after every render. Skipped for reduced motion. Hero (inicio) is excluded. */
var revealIO = null;
function initReveal() {
  var doc = document.getElementById('doc');
  if (revealIO) revealIO.disconnect();
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var all = [].slice.call(doc.querySelectorAll('.fsec:not([data-f="inicio"]) :is(h1.t, .lead, .sub, .avatar.big, .card, .pcard, .tl-item, .pv-cover, .pill, .clone, .btns, .back, .tagpill)'));
  var els = all.filter(function (el) { return !all.some(function (o) { return o !== el && o.contains(el); }); });
  revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target, d = parseInt(el.style.getPropertyValue('--d') || '0', 10);
      revealIO.unobserve(el); el.classList.add('in');
      setTimeout(function () { el.classList.remove('rv', 'rv-l', 'in'); el.style.removeProperty('--d'); }, 900 + d * 80);
    });
  }, { root: doc, threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  var count = new Map();
  els.forEach(function (el) {
    var n = count.get(el.parentNode) || 0; count.set(el.parentNode, n + 1);
    el.style.setProperty('--d', Math.min(n, 6));
    el.classList.add('rv'); if (el.classList.contains('tl-item')) el.classList.add('rv-l');
    revealIO.observe(el);
  });
}
