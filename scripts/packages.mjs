// Builds the tree-shakable core modules, the framework packages and the fonts package.
// node scripts/packages.mjs   (run after scripts/build.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadIcons } from './build.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const V = pkg.version;
const icons = await loadIcons();
const camel = (n) => n.replace(/-(\w)/g, (_, c) => c.toUpperCase()).replace(/^(\d)/, 'i$1');
const pascal = (n) => n.replace(/(^|-)(\w)/g, (_, a, b) => b.toUpperCase()).replace(/^(\d)/, 'I$1');
const w = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const clean = (dir, keep) => { if (!fs.existsSync(dir)) return; for (const f of fs.readdirSync(dir)) if (!keep.has(f)) fs.rmSync(path.join(dir, f), { force: true }); };
const head = (what) => `/*! ${what} v${V} · MIT · https://github.com/SuparvaCode/sway */\n`;

// ---------- core: renderer + one module per icon ----------
const D = path.join(ROOT, 'dist');
const render = fs.readFileSync(path.join(ROOT, 'src/core/render.js'), 'utf8');
w(path.join(D, 'render.mjs'), head('sway-icons/render') + render);
w(path.join(D, 'render.d.ts'), `import type { SwayIconData, SwayNode, SwayOptions } from './index.js';
export declare function swayTree(icon: SwayIconData, options?: SwayOptions): SwayNode;
export declare function swaySvg(icon: SwayIconData, options?: SwayOptions): string;
export declare function swayString(node: SwayNode): string;
`);
const ID = path.join(D, 'icons');
const keepIcons = new Set(['index.mjs', 'index.d.ts']);
for (const ic of icons) {
  keepIcons.add(ic.n + '.mjs'); keepIcons.add(ic.n + '.d.ts');
  w(path.join(ID, ic.n + '.mjs'), `export default ${JSON.stringify({ n: ic.n, s: ic.s })};\n`);
  w(path.join(ID, ic.n + '.d.ts'), `declare const icon: import('../index.js').SwayIconData;\nexport default icon;\n`);
}
w(path.join(ID, 'index.mjs'), icons.map((ic) => `export { default as ${pascal(ic.n)} } from './${ic.n}.mjs';`).join('\n') + '\n');
w(path.join(ID, 'index.d.ts'), `import type { SwayIconData } from '../index.js';\n` + icons.map((ic) => `export declare const ${pascal(ic.n)}: SwayIconData;`).join('\n') + '\n');
clean(ID, keepIcons);
w(path.join(D, 'index.d.ts'), `/** Options shared by every Sway renderer. */
export interface SwayOptions {
  /** Width and height in pixels. Default 24. */ size?: number | string;
  /** Stroke width in 24-grid units. Default 1.6. */ stroke?: number | string;
  /** Corner roundness: 0 sharp, 1 default, 2 extra soft. */ roundness?: number | string;
  /** Accessible name. Without it the icon is aria-hidden. */ title?: string;
  /** Extra classes on the <svg>. */ className?: string;
  /** CSS colour for the icon (sets color, so the accent still works). */ color?: string;
  /** Motion: 'hover' (default, moves on hover or focus), 'loop' (moves all the time) or 'off'. */ motion?: 'hover' | 'loop' | 'off';
  /** What hover or focus does: 'motion' (default), 'color' (colour change, no motion), 'both' or 'none'. */ hover?: 'motion' | 'color' | 'both' | 'none';
  /** Accent colour (sets --sway-accent). */ accent?: string;
  /** Two-tone fill colour (sets --sway-fill). */ fill?: string;
  /** Icon colour on hover or focus (sets --sway-hover-color). Turns on hover colour. */ hoverColor?: string;
  /** Accent colour on hover or focus (sets --sway-hover-accent). */ hoverAccent?: string;
  /** Fill colour on hover or focus (sets --sway-hover-fill). */ hoverFill?: string;
  /** Colour transition, as CSS ('.3s ease') or a number of milliseconds (sets --sway-transition). */ transition?: string | number;
  /** Motion speed factor: 2 is half as fast (sets --sway-speed). */ speed?: number | string;
}
export interface SwayIconData { n: string; s: unknown[] }
export interface SwayNode { tag: string; a: Record<string, string | number | null | undefined>; c?: SwayNode[]; text?: string }
export type SwayIconName = ${icons.map((ic) => JSON.stringify(ic.n)).join(' | ')};
export declare const names: SwayIconName[];
export declare const version: string;
/** The icon's source data, or null for an unknown name. */
export declare function icon(name: SwayIconName | string): SwayIconData | null;
export declare function svg(name: SwayIconName | string, options?: SwayOptions): string;
export declare function tree(name: SwayIconName | string, options?: SwayOptions): SwayNode | null;
export declare function toString(node: SwayNode): string;
/** Swaps every <i data-sway="name"> under root for its SVG. */
export declare function replace(root?: ParentNode): void;
/** Plays an icon's motion once (the SVG itself or any element that holds one). */
export declare function play(el: Element): void;
/** Registers the <sway-icon name="..."> custom element. */
export declare function define(tag?: string): void;
declare const Sway: { names: SwayIconName[]; version: string; icon: typeof icon; svg: typeof svg; tree: typeof tree; toString: typeof toString; replace: typeof replace; play: typeof play; define: typeof define };
export default Sway;
`);

// ---------- React ----------
const PK = path.join(ROOT, 'packages');
const reactDir = path.join(PK, 'react');
w(path.join(reactDir, 'dist/create.mjs'), head('sway-icons-react') + `import { createElement, forwardRef } from 'react';
import { swayTree } from 'sway-icons/render';
const prop = (k) => (k === 'class' ? 'className' : /^(aria|data)-/.test(k) ? k : k.replace(/-(\\w)/g, (_, c) => c.toUpperCase()));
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
`);
w(path.join(reactDir, 'dist/index.mjs'), head('sway-icons-react') + `import { createSwayIcon } from './create.mjs';\n` +
  icons.map((ic, k) => `import _${k} from 'sway-icons/icons/${ic.n}';`).join('\n') + '\n' +
  icons.map((ic, k) => `export const ${pascal(ic.n)} = /*#__PURE__*/ createSwayIcon('${pascal(ic.n)}', _${k});`).join('\n') + `\nexport { createSwayIcon };\n`);
w(path.join(reactDir, 'dist/dynamic.mjs'), head('sway-icons-react/dynamic') + `import { forwardRef, createElement } from 'react';
import { render } from './create.mjs';
import Sway from 'sway-icons';
/** <SwayIcon name="search" />. Loads every icon, so prefer the named components when you can. */
export const SwayIcon = forwardRef(function SwayIcon({ name, ...props }, ref) {
  const icon = Sway.icon(name);
  return icon ? render(icon, props, ref) : null;
});
`);
const reactProps = `import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react';
export interface SwayIconProps extends Omit<SVGProps<SVGSVGElement>, 'stroke' | 'ref' | 'fill'> {
  /** Width and height in pixels. Default 24. */ size?: number | string;
  /** Stroke width in 24-grid units. Default 1.6. */ stroke?: number | string;
  /** Corner roundness: 0 sharp, 1 default, 2 extra soft. */ roundness?: number | string;
  /** Accessible name. Without it the icon is aria-hidden. */ title?: string;
  color?: string;
  /** Motion: 'hover' (default, moves on hover or focus), 'loop' (moves all the time) or 'off'. */ motion?: 'hover' | 'loop' | 'off';
  /** What hover or focus does: 'motion' (default), 'color' (colour change, no motion), 'both' or 'none'. */ hover?: 'motion' | 'color' | 'both' | 'none';
  /** Accent colour (sets --sway-accent). */ accent?: string;
  /** Two-tone fill colour (sets --sway-fill). */ fill?: string;
  /** Icon colour on hover or focus (sets --sway-hover-color). Turns on hover colour. */ hoverColor?: string;
  /** Accent colour on hover or focus (sets --sway-hover-accent). */ hoverAccent?: string;
  /** Fill colour on hover or focus (sets --sway-hover-fill). */ hoverFill?: string;
  /** Colour transition, as CSS ('.3s ease') or a number of milliseconds (sets --sway-transition). */ transition?: string | number;
  /** Motion speed factor: 2 is half as fast (sets --sway-speed). */ speed?: number | string;
}
export type SwayIconComponent = ForwardRefExoticComponent<SwayIconProps & RefAttributes<SVGSVGElement>>;
`;
w(path.join(reactDir, 'dist/index.d.ts'), reactProps + `export declare function createSwayIcon(displayName: string, icon: import('sway-icons').SwayIconData): SwayIconComponent;\n` + icons.map((ic) => `export declare const ${pascal(ic.n)}: SwayIconComponent;`).join('\n') + '\n');
w(path.join(reactDir, 'dist/dynamic.d.ts'), `import type { SwayIconComponent, SwayIconProps } from './index.js';
import type { SwayIconName } from 'sway-icons';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';
export declare const SwayIcon: ForwardRefExoticComponent<SwayIconProps & { name: SwayIconName } & RefAttributes<SVGSVGElement>>;
`);

// ---------- Vue 3 ----------
const vueDir = path.join(PK, 'vue');
w(path.join(vueDir, 'dist/create.mjs'), head('sway-icons-vue') + `import { defineComponent, h } from 'vue';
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
`);
w(path.join(vueDir, 'dist/index.mjs'), head('sway-icons-vue') + `import { createSwayIcon } from './create.mjs';\n` +
  icons.map((ic, k) => `import _${k} from 'sway-icons/icons/${ic.n}';`).join('\n') + '\n' +
  icons.map((ic, k) => `export const ${pascal(ic.n)} = /*#__PURE__*/ createSwayIcon('${pascal(ic.n)}', _${k});`).join('\n') + `\nexport { createSwayIcon };\n`);
w(path.join(vueDir, 'dist/index.d.ts'), `import type { DefineComponent } from 'vue';
export interface SwayIconProps { size?: number | string; stroke?: number | string; roundness?: number | string; title?: string; color?: string; motion?: 'hover' | 'loop' | 'off'; hover?: 'motion' | 'color' | 'both' | 'none'; accent?: string; fill?: string; hoverColor?: string; hoverAccent?: string; hoverFill?: string; transition?: string | number; speed?: number | string }
export type SwayIconComponent = DefineComponent<SwayIconProps>;
export declare function createSwayIcon(name: string, icon: import('sway-icons').SwayIconData): SwayIconComponent;
` + icons.map((ic) => `export declare const ${pascal(ic.n)}: SwayIconComponent;`).join('\n') + '\n');

// ---------- Svelte (4 and 5) ----------
const svDir = path.join(PK, 'svelte');
w(path.join(svDir, 'dist/Icon.svelte'), `<script>
  /* sway-icons-svelte v${V} · MIT. Renders any Sway icon: <Icon icon={search} size={20} /> */
  import { swaySvg } from 'sway-icons/render';
  export let icon;
  export let size = 24;
  export let stroke = undefined;
  export let roundness = undefined;
  export let title = undefined;
  export let color = undefined;
  export let motion = undefined;
  export let hover = undefined;
  export let accent = undefined;
  export let fill = undefined;
  export let hoverColor = undefined;
  export let hoverAccent = undefined;
  export let hoverFill = undefined;
  export let transition = undefined;
  export let speed = undefined;
  let klass = '';
  export { klass as class };
  $: html = icon ? swaySvg(icon, { size, stroke, roundness, title, color, motion, hover, accent, fill, hoverColor, hoverAccent, hoverFill, transition, speed, className: klass }) : '';
</script>

{@html html}
`);
const svKeep = new Set();
for (const ic of icons) {
  svKeep.add(pascal(ic.n) + '.svelte');
  w(path.join(svDir, 'dist/icons', pascal(ic.n) + '.svelte'), `<script>\n  import Icon from '../Icon.svelte';\n  import data from 'sway-icons/icons/${ic.n}';\n</script>\n\n<Icon icon={data} {...$$props} />\n`);
}
clean(path.join(svDir, 'dist/icons'), svKeep);
w(path.join(svDir, 'dist/index.js'), head('sway-icons-svelte') + `export { default as Icon } from './Icon.svelte';\n` + icons.map((ic) => `export { default as ${pascal(ic.n)} } from './icons/${pascal(ic.n)}.svelte';`).join('\n') + '\n');
w(path.join(svDir, 'dist/index.d.ts'), `import { SvelteComponent } from 'svelte';
export interface SwayIconProps { size?: number | string; stroke?: number | string; roundness?: number | string; title?: string; color?: string; motion?: 'hover' | 'loop' | 'off'; hover?: 'motion' | 'color' | 'both' | 'none'; accent?: string; fill?: string; hoverColor?: string; hoverAccent?: string; hoverFill?: string; transition?: string | number; speed?: number | string; class?: string }
export declare class Icon extends SvelteComponent<SwayIconProps & { icon: import('sway-icons').SwayIconData }> {}
` + icons.map((ic) => `export declare class ${pascal(ic.n)} extends SvelteComponent<SwayIconProps> {}`).join('\n') + '\n');

// ---------- package.json files ----------
const common = { version: V, license: 'MIT', author: 'Sway Icons contributors', homepage: 'https://sway.kognare.com', repository: { type: 'git', url: 'git+https://github.com/SuparvaCode/sway.git' }, bugs: 'https://github.com/SuparvaCode/sway/issues', type: 'module', sideEffects: false };
const pj = (dir, o) => w(path.join(dir, 'package.json'), JSON.stringify(o, null, 2) + '\n');
pj(reactDir, { name: 'sway-icons-react', description: 'Sway Icons as React components. Animated line icons with adjustable stroke, colour and roundness.', ...common, repository: { ...common.repository, directory: 'packages/react' },
  main: './dist/index.mjs', module: './dist/index.mjs', types: './dist/index.d.ts',
  exports: { '.': { types: './dist/index.d.ts', import: './dist/index.mjs' }, './dynamic': { types: './dist/dynamic.d.ts', import: './dist/dynamic.mjs' } },
  files: ['dist', 'README.md'], dependencies: { 'sway-icons': '^' + V }, peerDependencies: { react: '>=17' }, keywords: ['icons', 'react', 'svg', 'animated', 'sway-icons'] });
pj(vueDir, { name: 'sway-icons-vue', description: 'Sway Icons as Vue 3 components. Animated line icons with adjustable stroke, colour and roundness.', ...common, repository: { ...common.repository, directory: 'packages/vue' },
  main: './dist/index.mjs', module: './dist/index.mjs', types: './dist/index.d.ts',
  exports: { '.': { types: './dist/index.d.ts', import: './dist/index.mjs' } },
  files: ['dist', 'README.md'], dependencies: { 'sway-icons': '^' + V }, peerDependencies: { vue: '>=3' }, keywords: ['icons', 'vue', 'svg', 'animated', 'sway-icons'] });
pj(svDir, { name: 'sway-icons-svelte', description: 'Sway Icons as Svelte components (Svelte 4 and 5). Animated line icons with adjustable stroke, colour and roundness.', ...common, repository: { ...common.repository, directory: 'packages/svelte' },
  svelte: './dist/index.js', types: './dist/index.d.ts',
  exports: { '.': { types: './dist/index.d.ts', svelte: './dist/index.js', default: './dist/index.js' } },
  files: ['dist', 'README.md'], dependencies: { 'sway-icons': '^' + V }, peerDependencies: { svelte: '>=4' }, keywords: ['icons', 'svelte', 'svg', 'animated', 'sway-icons'] });
const readme = (name, fw, install, use) => `# ${name}\n\n[Sway Icons](https://sway.kognare.com) for ${fw}: ${icons.length} animated line icons. Each one moves on hover, and you can set the stroke, colours and corner roundness.\n\n\`\`\`sh\n${install}\n\`\`\`\n\n${use}\n\nThe motion lives in one stylesheet from the core package: import \`sway-icons/sway.css\` once. Put the class \`sway-hover\` on a button or link to animate its icon when it is pointed at or focused, or \`sway-self\` on the icon itself.\n\nProps: \`size\` (px, default 24), \`stroke\` (default 1.6), \`roundness\` (0 sharp, 1 default, 2 soft), \`title\` (accessible name), \`color\`, \`accent\`, \`fill\` (two-tone fill), and \`motion\`: \`\"hover\"\` (default), \`\"loop\"\` to play the motion all the time, or \`\"off\"\` to keep the icon still.\n\nHover effect: \`hover\` picks what pointing at or focusing the icon does: \`\"motion\"\` (default), \`\"color\"\` (colour change, no motion), \`\"both\"\` or \`\"none\"\`. Set the hover colours with \`hoverColor\`, \`hoverAccent\` and \`hoverFill\` (any one of them turns on \`\"both\"\`), and the colour fade with \`transition\` (for example \`\".3s ease\"\` or \`300\`). Each prop sets a CSS variable (\`--sway-accent\`, \`--sway-fill\`, \`--sway-hover-color\`, \`--sway-hover-accent\`, \`--sway-hover-fill\`, \`--sway-transition\`), so you can also theme from CSS.\n\nUnused icons are left out of your bundle.\n\nMIT licence.\n`;
w(path.join(reactDir, 'README.md'), readme('sway-icons-react', 'React', 'npm install sway-icons sway-icons-react', "```jsx\nimport 'sway-icons/sway.css';\nimport { Search, Trash } from 'sway-icons-react';\n\n<button className=\"sway-hover\"><Trash size={20} /> Delete</button>\n<Search roundness={0} stroke={2} color=\"#2557e8\" />\n```\n\nBy name, when the name comes from data (this loads every icon):\n\n```jsx\nimport { SwayIcon } from 'sway-icons-react/dynamic';\n<SwayIcon name=\"search\" />\n```"));
w(path.join(vueDir, 'README.md'), readme('sway-icons-vue', 'Vue 3', 'npm install sway-icons sway-icons-vue', "```vue\n<script setup>\nimport 'sway-icons/sway.css';\nimport { Search, Trash } from 'sway-icons-vue';\n</script>\n\n<template>\n  <button class=\"sway-hover\"><Trash :size=\"20\" /> Delete</button>\n</template>\n```"));
w(path.join(svDir, 'README.md'), readme('sway-icons-svelte', 'Svelte 4 and 5', 'npm install sway-icons sway-icons-svelte', "```svelte\n<script>\n  import 'sway-icons/sway.css';\n  import { Search, Trash } from 'sway-icons-svelte';\n</script>\n\n<button class=\"sway-hover\"><Trash size={20} /> Delete</button>\n```\n\nOr pass icon data to the generic component:\n\n```svelte\n<script>\n  import { Icon } from 'sway-icons-svelte';\n  import { Search } from 'sway-icons/icons';\n</script>\n<Icon icon={Search} />\n```"));

// ---------- fonts ----------
const FS = '/mnt/project-files/fonts';
const fDir = path.join(PK, 'fonts');
if (fs.existsSync(FS)) {
  for (const sub of ['woff2', 'ttf']) for (const f of fs.readdirSync(path.join(FS, sub))) { fs.mkdirSync(path.join(fDir, sub), { recursive: true }); fs.copyFileSync(path.join(FS, sub, f), path.join(fDir, sub, f)); }
  fs.copyFileSync(path.join(FS, 'OFL.txt'), path.join(fDir, 'OFL.txt'));
  const fams = [['Kiln Sans', 'KilnSans', [400, 700]], ['Plumb Grotesk', 'PlumbGrotesk', [400, 700]], ['Vellum Serif', 'VellumSerif', [400, 700]], ['Margin Hand', 'MarginHand', [400]]];
  const face = (fam, file, wt) => `@font-face { font-family: "${fam}"; src: url("woff2/${file}-${wt === 700 ? 'Bold' : 'Regular'}.woff2") format("woff2"), url("ttf/${file}-${wt === 700 ? 'Bold' : 'Regular'}.ttf") format("truetype"); font-weight: ${wt}; font-style: normal; font-display: swap; }`;
  let all = `/* Sway fonts v${V}. SIL Open Font License 1.1 (see OFL.txt). */\n`;
  for (const [fam, file, wts] of fams) {
    const css = wts.map((wt) => face(fam, file, wt)).join('\n') + '\n';
    w(path.join(fDir, fam.toLowerCase().replace(/ /g, '-') + '.css'), `/* ${fam} · SIL Open Font License 1.1 */\n` + css);
    all += css;
  }
  w(path.join(fDir, 'fonts.css'), all);
  pj(fDir, { name: 'sway-fonts', description: 'Four original open typefaces: Kiln Sans, Plumb Grotesk, Vellum Serif and Margin Hand, as WOFF2 and TTF with ready CSS.', version: V, license: 'OFL-1.1', author: 'Sway contributors', homepage: 'https://sway.kognare.com', repository: { type: 'git', url: 'git+https://github.com/SuparvaCode/sway.git', directory: 'packages/fonts' },
    style: './fonts.css', exports: { '.': './fonts.css', './fonts.css': './fonts.css', './kiln-sans.css': './kiln-sans.css', './plumb-grotesk.css': './plumb-grotesk.css', './vellum-serif.css': './vellum-serif.css', './margin-hand.css': './margin-hand.css', './woff2/*': './woff2/*', './ttf/*': './ttf/*' },
    files: ['*.css', 'woff2', 'ttf', 'OFL.txt', 'README.md'], sideEffects: ['*.css'], keywords: ['fonts', 'typeface', 'woff2', 'open-font-license'] });
  w(path.join(fDir, 'README.md'), `# sway-fonts\n\nFour original typefaces, drawn from scratch in code:\n\n| Family | For | Weights |\n|---|---|---|\n| Kiln Sans | Warm humanist sans for interfaces and body text | 400, 700 |\n| Plumb Grotesk | Precise, squarish grotesk for headings and numbers | 400, 700 |\n| Vellum Serif | High-contrast editorial serif | 400, 700 |\n| Margin Hand | Neat handwriting with a gentle slant | 400 |\n\nEach font has 112 glyphs (A–Z, a–z, 0–9, common punctuation and ₹ € £ © •), kerning, and no accented letters yet.\n\n## Use\n\n\`\`\`sh\nnpm install sway-fonts\n\`\`\`\n\n\`\`\`js\nimport 'sway-fonts/kiln-sans.css'; // or 'sway-fonts' for all four\n\`\`\`\n\n\`\`\`css\nbody { font-family: "Kiln Sans", system-ui, sans-serif; }\n\`\`\`\n\nFrom a CDN:\n\n\`\`\`html\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v${V}/packages/fonts/kiln-sans.css">\n\`\`\`\n\n## Licence\n\nSIL Open Font License 1.1. See OFL.txt. You can use, change and share the fonts, including in commercial work; you can't sell the fonts on their own.\n`);
}
console.log('packages: core modules', icons.length, '· react · vue · svelte · fonts');
