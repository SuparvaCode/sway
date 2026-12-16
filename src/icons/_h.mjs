// Shape helpers for Sway icon sources. 24px grid, keep drawing inside 2..22.
// Every corner radius is written for roundness 1; the renderer scales it.
export const P = (d, c) => ['p', d, c];
export const R = (x, y, w, h, r = 2.5, c) => ['r', x, y, w, h, r, c];
export const C = (cx, cy, r, c) => ['c', cx, cy, r, c];
export const E = (cx, cy, rx, ry, c) => ['e', cx, cy, rx, ry, c];
export const L = (pts, c, r = 1) => ['l', pts, r, c];
export const Z = (pts, c, r = 2) => ['z', pts, r, c];
export const D = (cx, cy, r = 1.1, c) => ['d', cx, cy, r, c];
export const G = (tr, kids, c) => ['g', tr, kids, c];
export const K = (c, kids) => ['g', null, kids, c];
export const rot = (deg, kids, c) => G(`rotate(${deg} 12 12)`, kids, c);
export const flipX = (kids, c) => G('matrix(-1 0 0 1 24 0)', kids, c);
export const flipY = (kids, c) => G('matrix(1 0 0 -1 0 24)', kids, c);
export const move = (x, y, kids, c) => G(`translate(${x} ${y})`, kids, c);
export const scale = (s, cx, cy, kids, c) => G(`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`, kids, c);
// i(name, tags, shapes, motion, origins). motion: 'preset' for the whole icon, or [[selector, 'preset [delay] [inf]' | 'raw css'], ...]
export const i = (n, t, s, m, o) => ({ n, t, s, m, o });
export const f = (n) => +n.toFixed(2);
export const polar = (r, deg, cx = 12, cy = 12) => { const a = (deg * Math.PI) / 180; return [f(cx + r * Math.cos(a)), f(cy + r * Math.sin(a))]; };
export const arc = (cx, cy, r, a0, a1) => { const p = polar(r, a0, cx, cy), q = polar(r, a1, cx, cy); const large = Math.abs(a1 - a0) > 180 ? 1 : 0, sw = a1 > a0 ? 1 : 0; return `M${p[0]} ${p[1]}A${r} ${r} 0 ${large} ${sw} ${q[0]} ${q[1]}`; };
// Small badges for family variants, drawn in a 7px box centred on (x, y).
export const badge = {
  plus: (x, y, c = 'bd acc') => P(`M${x} ${y - 3}v6M${x - 3} ${y}h6`, c),
  minus: (x, y, c = 'bd acc') => P(`M${x - 3} ${y}h6`, c),
  x: (x, y, c = 'bd acc') => P(`M${x - 2.4} ${y - 2.4}l4.8 4.8M${x + 2.4} ${y - 2.4}l-4.8 4.8`, c),
  check: (x, y, c = 'bd acc') => L(`${x - 3} ${y + .2}, ${x - .9} ${y + 2.2}, ${x + 3} ${y - 2.2}`, c, .4),
};
// A wavy seal (verified badge) with n bumps.
export const seal = (n = 10, ro = 9.1, ri = 7.7) => { const pts = []; for (let k = 0; k < n * 2; k++) pts.push(polar(k % 2 ? ri : ro, -90 + k * (180 / n)).map(Number)); return smooth(pts, true); };
export const diamond = (cx, cy, s, c, r = .8) => ['z', `${cx} ${cy - s}, ${cx + s} ${cy}, ${cx} ${cy + s}, ${cx - s} ${cy}`, r, c];
export const sparkle = (cx, cy, s, c) => ['p', `M${cx} ${cy - s}c${f(s * .17)} ${f(s * .62)} ${f(s * .38)} ${f(s * .83)} ${s} ${s}-${f(s * .62)} ${f(s * .17)}-${f(s * .83)} ${f(s * .38)}-${s} ${s}-${f(s * .17)}-${f(s * .62)}-${f(s * .38)}-${f(s * .83)}-${s}-${s} ${f(s * .62)}-${f(s * .17)} ${f(s * .83)}-${f(s * .38)} ${s}-${s}z`, c];

// Smooth curve through points (Catmull-Rom as cubic Béziers). pts: [[x,y],...]
export const smooth = (pts, closed = false, t = 1) => {
  const n = pts.length, at = (k) => closed ? pts[(k + n) % n] : pts[Math.max(0, Math.min(n - 1, k))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let k = 0; k < (closed ? n : n - 1); k++) {
    const p0 = at(k - 1), p1 = at(k), p2 = at(k + 1), p3 = at(k + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) * t / 6, p1[1] + (p2[1] - p0[1]) * t / 6], c2 = [p2[0] - (p3[0] - p1[0]) * t / 6, p2[1] - (p3[1] - p1[1]) * t / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
};
