/*! sway-icons-vue v0.1.0 · MIT · https://github.com/SuparvaCode/sway */
import { defineComponent, h } from 'vue';
import { swayTree } from 'sway-icons/render';
function vnode(node, key) {
  const a = { key };
  for (const [k, v] of Object.entries(node.a || {})) if (v != null && v !== '') a[k] = v;
  return h(node.tag, a, node.text != null ? node.text : (node.c || []).map((c, i) => vnode(c, i)));
}
const props = { size: [Number, String], stroke: [Number, String], roundness: [Number, String], title: String, color: String };
export function createSwayIcon(name, icon) {
  return defineComponent({
    name, props, inheritAttrs: false,
    setup(p, { attrs }) {
      return () => {
        const t = swayTree(icon, { size: p.size, stroke: p.stroke, roundness: p.roundness, title: p.title, color: p.color });
        const a = {};
        for (const [k, v] of Object.entries(t.a)) if (v != null && v !== '') a[k] = v;
        return h('svg', { ...a, ...attrs, class: [a.class, attrs.class] }, (t.c || []).map((c, i) => vnode(c, i)));
      };
    },
  });
}
