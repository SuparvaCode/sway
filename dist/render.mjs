/*! sway-icons/render v0.1.0 · MIT · https://github.com/SuparvaCode/sway */
/* Sway icons renderer. Turns an icon's source shapes into an SVG node tree.
   Shapes: ['p', d, cls] path · ['r', x, y, w, h, radius, cls] rect · ['c', cx, cy, r, cls] circle
   ['e', cx, cy, rx, ry, cls] ellipse · ['l', points, radius, cls] open line · ['z', points, radius, cls] closed shape
   ['d', cx, cy, r, cls] filled dot · ['g', transform, children, cls] group.
   points: "x y, x y r, ..." (an optional third number overrides that corner's radius).
   A part whose class has 'pl' gets pathLength=1 (for line-drawing motion); 'faint' draws it at 30% (loader tracks only); 'tint' fills it softly with no outline.
   roundness (0 sharp, 1 default, 2 extra soft) scales every corner radius and picks caps and joins. */
function swayNum(n) { return Math.round(n * 100) / 100; }
function swayPts(s) { return typeof s === 'string' ? s.split(',').map(function (p) { return p.trim().split(/\s+/).map(Number); }) : s; }
function swayPoly(src, rad, closed, k) {
  var pts = swayPts(src), n = pts.length, c = [], i;
  for (i = 0; i < n; i++) {
    var p = pts[i];
    if (!closed && (i === 0 || i === n - 1)) { c.push({ a: p, b: p, r: 0 }); continue; }
    var pr = pts[(i - 1 + n) % n], nx = pts[(i + 1) % n];
    var r = (p[2] != null ? p[2] : rad) * k;
    var v1x = pr[0] - p[0], v1y = pr[1] - p[1], v2x = nx[0] - p[0], v2y = nx[1] - p[1];
    var l1 = Math.hypot(v1x, v1y), l2 = Math.hypot(v2x, v2y);
    if (!r || !l1 || !l2) { c.push({ a: p, b: p, r: 0 }); continue; }
    var u1x = v1x / l1, u1y = v1y / l1, u2x = v2x / l2, u2y = v2y / l2;
    var ang = Math.acos(Math.max(-1, Math.min(1, u1x * u2x + u1y * u2y)));
    if (ang > 3.12 || ang < 0.02) { c.push({ a: p, b: p, r: 0 }); continue; }
    var t = r / Math.tan(ang / 2);
    var m1 = (closed || i - 1 > 0) ? l1 / 2 : l1 * 0.9, m2 = (closed || i + 1 < n - 1) ? l2 / 2 : l2 * 0.9, m = Math.min(m1, m2);
    if (t > m) { t = m; r = t * Math.tan(ang / 2); }
    var cr = (-u1x) * u2y - (-u1y) * u2x;
    c.push({ a: [p[0] + u1x * t, p[1] + u1y * t], b: [p[0] + u2x * t, p[1] + u2y * t], r: r, s: cr > 0 ? 1 : 0 });
  }
  function pt(q) { return swayNum(q[0]) + ' ' + swayNum(q[1]); }
  function corner(q) { return q.r ? 'L' + pt(q.a) + 'A' + swayNum(q.r) + ' ' + swayNum(q.r) + ' 0 0 ' + q.s + ' ' + pt(q.b) : 'L' + pt(q.a); }
  var d;
  if (closed) { d = 'M' + pt(c[0].b); for (i = 1; i < n; i++) d += corner(c[i]); d += corner(c[0]) + 'Z'; }
  else { d = 'M' + pt(c[0].a); for (i = 1; i < n; i++) d += corner(c[i]); }
  return d;
}
function swayNode(s, k) {
  var n = swayNode0(s, k), c = n.a['class'];
  if (c && /(^|\s)pl(\s|$)/.test(c)) n.a.pathLength = 1;
  if (c && /(^|\s)faint(\s|$)/.test(c)) n.a.opacity = '.3';
  if (c && /(^|\s)tint(\s|$)/.test(c)) { n.a.fill = 'currentColor'; n.a['fill-opacity'] = '.35'; n.a.stroke = 'none'; }
  /* Part classes get the sw- prefix so a page's own CSS (.a, .n, .f ...) can never reach inside an icon. */
  if (c) n.a['class'] = c.split(/\s+/).filter(Boolean).map(function (t) { return t.indexOf('sway') === 0 ? t : 'sw-' + t; }).join(' ');
  return n;
}
function swayNode0(s, k) {
  var t = s[0], cls;
  if (t === 'p') return { tag: 'path', a: { d: s[1], 'class': s[2] } };
  if (t === 'r') { var rr = Math.min(s[5] * k, s[3] / 2, s[4] / 2); return { tag: 'rect', a: { x: s[1], y: s[2], width: s[3], height: s[4], rx: rr ? swayNum(rr) : null, 'class': s[6] } }; }
  if (t === 'c') return { tag: 'circle', a: { cx: s[1], cy: s[2], r: s[3], 'class': s[4] } };
  if (t === 'e') return { tag: 'ellipse', a: { cx: s[1], cy: s[2], rx: s[3], ry: s[4], 'class': s[5] } };
  if (t === 'l' || t === 'z') return { tag: 'path', a: { d: swayPoly(s[1], s[2], t === 'z', k), 'class': s[3] } };
  if (t === 'd') {
    cls = 'sway-dot' + (s[4] ? ' ' + s[4] : '');
    if (k >= 1) return { tag: 'circle', a: { cx: s[1], cy: s[2], r: s[3], fill: 'currentColor', stroke: 'none', 'class': cls } };
    return { tag: 'rect', a: { x: swayNum(s[1] - s[3]), y: swayNum(s[2] - s[3]), width: swayNum(2 * s[3]), height: swayNum(2 * s[3]), rx: k > 0 ? swayNum(s[3] * k) : null, fill: 'currentColor', stroke: 'none', 'class': cls } };
  }
  if (t === 'g') return { tag: 'g', a: { transform: s[1] || null, 'class': s[3] }, c: s[2].map(function (x) { return swayNode(x, k); }) };
  throw new Error('Unknown shape ' + t);
}
/* motion: 'hover' (default, moves on hover or focus), 'loop' (moves all the time), 'off' (never moves). */
function swayMotion(m) {
  if (m == null || m === '' || m === true || m === 'hover' || m === 'on') return '';
  if (m === 'loop' || m === 'infinite') return 'sway-loop';
  if (m === 'off' || m === 'none' || m === false || m === 'false' || m === 'still') return 'sway-still';
  if (m === 'self') return 'sway-self';
  return '';
}
/* hover: what pointing at or focusing the icon does. 'motion' (default), 'color' (colour change, no motion),
   'both', or 'none'. A hover colour option on its own turns on 'both'. */
function swayHover(h, o) {
  o = o || {};
  if (h == null || h === '' || h === true) h = (o.hoverColor || o.hoverAccent || o.hoverFill) ? 'both' : 'motion';
  if (h === false || h === 'false' || h === 'off') h = 'none';
  if (h === 'colour') h = 'color';
  if (h === 'color') return 'sway-calm sway-hc';
  if (h === 'both' || h === 'motion+color' || h === 'all') return 'sway-hc';
  if (h === 'none' || h === 'still') return 'sway-calm';
  return '';
}
/* Colours and timing become CSS custom properties on the <svg>, so CSS can still override them. */
var SWAY_VARS = [['accent', '--sway-accent'], ['fill', '--sway-fill'], ['hoverColor', '--sway-hover-color'], ['hoverAccent', '--sway-hover-accent'], ['hoverFill', '--sway-hover-fill'], ['transition', '--sway-transition'], ['speed', '--sway-speed']];
function swayCss(v) { return String(v).replace(/[;{}<>"\\]/g, '').trim(); }
function swayStyle(o) {
  var st = [];
  if (o.color) st.push('color:' + swayCss(o.color));
  for (var i = 0; i < SWAY_VARS.length; i++) {
    var v = o[SWAY_VARS[i][0]];
    if (v == null || v === '') continue;
    if (SWAY_VARS[i][0] === 'transition' && /^\d+(\.\d+)?$/.test(String(v))) v = v + 'ms';
    st.push(SWAY_VARS[i][1] + ':' + swayCss(v));
  }
  return st.length ? st.join(';') : null;
}
/* icon: { n: name, s: shapes }. opts: { size, stroke, roundness, className, title, color, motion,
   hover, accent, fill, hoverColor, hoverAccent, hoverFill, transition, speed } */
function swayTree(icon, o) {
  o = o || {};
  var k = o.roundness == null ? 1 : +o.roundness, sharp = k < 0.35;
  var mc = swayMotion(o.motion), hc = mc === 'sway-still' ? swayHover(o.hover, o).replace('sway-calm', '').trim() : swayHover(o.hover, o);
  var a = { xmlns: 'http://www.w3.org/2000/svg', 'class': 'sway sway-' + icon.n + (mc ? ' ' + mc : '') + (hc ? ' ' + hc : '') + (o.className ? ' ' + o.className : ''), viewBox: '0 0 24 24', width: o.size || 24, height: o.size || 24,
    fill: 'none', stroke: 'currentColor', style: swayStyle(o), 'stroke-width': o.stroke || 1.6, 'stroke-linecap': sharp ? 'square' : 'round', 'stroke-linejoin': sharp ? 'miter' : 'round' };
  if (sharp) a['stroke-miterlimit'] = 8;
  if (o.title) { a.role = 'img'; } else a['aria-hidden'] = 'true';
  var kids = icon.s.map(function (x) { return swayNode(x, k); });
  if (o.title) kids.unshift({ tag: 'title', text: o.title });
  return { tag: 'svg', a: a, c: kids };
}
function swayEsc(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
function swayString(node) {
  var s = '<' + node.tag, key;
  for (key in node.a) if (node.a[key] != null && node.a[key] !== '') s += ' ' + key + '="' + swayEsc(node.a[key]) + '"';
  if (node.text != null) return s + '>' + swayEsc(node.text) + '</' + node.tag + '>';
  if (!node.c || !node.c.length) return s + '/>';
  return s + '>' + node.c.map(swayString).join('') + '</' + node.tag + '>';
}
function swaySvg(icon, o) { return swayString(swayTree(icon, o)); }
export { swayTree, swayString, swaySvg, swayPoly, swayMotion, swayHover, swayStyle };
