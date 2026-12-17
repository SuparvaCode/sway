/*! sway-icons-react v0.1.0 · MIT · https://github.com/SuparvaCode/sway */
import { createElement, forwardRef } from 'react';
import { swayTree } from 'sway-icons/render';
const prop = (k) => (k === 'class' ? 'className' : /^(aria|data)-/.test(k) ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase()));
function el(node, key) {
  const props = { key };
  for (const [k, v] of Object.entries(node.a || {})) if (v != null && v !== '') props[prop(k)] = v;
  return createElement(node.tag, props, node.text != null ? node.text : (node.c || []).map((c, i) => el(c, i)));
}
export function render(icon, { size, stroke, roundness, title, className, color, motion, hover, accent, fill, hoverColor, hoverAccent, hoverFill, transition, speed, style, ...rest }, ref) {
  const t = swayTree(icon, { size, stroke, roundness, title, className, color, motion, hover, accent, fill, hoverColor, hoverAccent, hoverFill, transition, speed });
  const a = {};
  for (const [k, v] of Object.entries(t.a)) if (v != null && v !== '') a[prop(k)] = v;
  const css = {};
  if (typeof a.style === 'string') for (const p of a.style.split(';')) { const i = p.indexOf(':'); if (i > 0) css[p.slice(0, i)] = p.slice(i + 1); }
  delete a.style;
  if (Object.keys(css).length || style) a.style = { ...css, ...style };
  return createElement('svg', { ...a, ...rest, ref }, (t.c || []).map((c, i) => el(c, i)));
}
export function createSwayIcon(displayName, icon) {
  const C = forwardRef((props, ref) => render(icon, props, ref));
  C.displayName = displayName;
  return C;
}
