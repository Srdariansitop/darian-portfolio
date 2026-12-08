/* Canvas star dots behind the editor. */
/* ============ star dots (editor background) ============ */
(function () {
  var cv = document.getElementById('stars'), ctx = cv.getContext('2d'), dots = [], W = 0, H = 0, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size() {
    var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round((W * H) / 14000); dots = [];
    for (var i = 0; i < n; i++) dots.push({ x: Math.random() * W, y: Math.random() * H, r: 0.6 + Math.random() * 1.5, v: 0.05 + Math.random() * 0.18, a: 0.2 + Math.random() * 0.5, p: Math.random() * 6.28 });
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      if (!reduce) { d.y -= d.v; if (d.y < -2) { d.y = H + 2; d.x = Math.random() * W; } }
      ctx.globalAlpha = d.a * (0.65 + 0.35 * Math.sin(t / 900 + d.p));
      ctx.fillStyle = '#cfd6ff'; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.2832); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  size(); requestAnimationFrame(draw);
  window.addEventListener('resize', function () { size(); if (reduce) draw(0); });
  if (reduce) draw(0);
})();

