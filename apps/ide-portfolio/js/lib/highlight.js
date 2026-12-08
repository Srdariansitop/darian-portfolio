/* Tiny syntax highlighter: hl(value) -> HTML, lines(html) -> numbered code block. */
/* code highlighting */
function strH(s) { var e = esc(s); return /^https?:/.test(s) ? '<span class="s">"<a href="' + e + '" target="_blank" rel="noopener">' + e + '</a>"</span>' : '<span class="s">"' + e + '"</span>'; }
function hl(v, ind) {
  var pad = function (n) { return new Array(n + 1).join('  '); };
  if (Array.isArray(v)) return '<span class="p">[</span>\n' + v.map(function (x) { return pad(ind + 1) + hl(x, ind + 1); }).join('<span class="p">,</span>\n') + '\n' + pad(ind) + '<span class="p">]</span>';
  if (v && typeof v === 'object') return '<span class="p">{</span>\n' + Object.keys(v).map(function (k) { return pad(ind + 1) + '<span class="k">"' + esc(k) + '"</span><span class="p">: </span>' + hl(v[k], ind + 1); }).join('<span class="p">,</span>\n') + '\n' + pad(ind) + '<span class="p">}</span>';
  if (typeof v === 'number') return '<span class="n">' + v + '</span>';
  return strH(v);
}
function lines(html) {
  return '<div class="code">' + html.split('\n').map(function (l, i) { return '<div class="ln"><span class="no">' + (i + 1) + '</span><span class="cd">' + l + '</span></div>'; }).join('') + '</div>';
}

