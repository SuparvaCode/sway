/*! sway-icons-react v0.1.0 · MIT · https://github.com/SuparvaCode/sway */
import { createElement, forwardRef } from 'react';
import { swayTree } from 'sway-icons/render';
const prop = (k) => (k === 'class' ? 'className' : /^(aria|data)-/.test(k) ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase()));
function el(node, key) {
  const props = { key };
  for (const [k, v] of Object.entries(node.a || {})) if (v != null && v !== '') props[prop(k)] = v;
  return createElement(node.tag, props, node.text != null ? node.text : (node.c || []).map((c, i) => el(c, i)));
}
export function render(icon, { size, stroke, roundness, title, className, color, ...rest }, ref) {
  const t = swayTree(icon, { size, stroke, roundness, title, className, color });
  const a = {};
  for (const [k, v] of Object.entries(t.a)) if (v != null && v !== '') a[prop(k)] = v;
  if (a.style && typeof a.style === 'string') a.style = { color: a.style.replace(/^color:/, '') };
  return createElement('svg', { ...a, ...rest, ref }, (t.c || []).map((c, i) => el(c, i)));
}
export function createSwayIcon(displayName, icon) {
  const C = forwardRef((props, ref) => render(icon, props, ref));
  C.displayName = displayName;
  return C;
}
