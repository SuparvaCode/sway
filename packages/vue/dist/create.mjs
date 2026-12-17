/*! sway-icons-vue v0.1.0 · MIT · https://github.com/SuparvaCode/sway */
import { defineComponent, h } from 'vue';
import { swayTree } from 'sway-icons/render';
function vnode(node, key) {
  const a = { key };
  for (const [k, v] of Object.entries(node.a || {})) if (v != null && v !== '') a[k] = v;
  return h(node.tag, a, node.text != null ? node.text : (node.c || []).map((c, i) => vnode(c, i)));
}
const props = { size: [Number, String], stroke: [Number, String], roundness: [Number, String], title: String, color: String, motion: String,
  hover: String, accent: String, fill: String, hoverColor: String, hoverAccent: String, hoverFill: String, transition: [String, Number], speed: [Number, String] };
const keys = Object.keys(props);
export function createSwayIcon(name, icon) {
  return defineComponent({
    name, props, inheritAttrs: false,
    setup(p, { attrs }) {
      return () => {
        const o = {}; for (const k of keys) o[k] = p[k];
        const t = swayTree(icon, o);
        const a = {};
        for (const [k, v] of Object.entries(t.a)) if (v != null && v !== '') a[k] = v;
        return h('svg', { ...a, ...attrs, class: [a.class, attrs.class], style: [a.style, attrs.style] }, (t.c || []).map((c, i) => vnode(c, i)));
      };
    },
  });
}
