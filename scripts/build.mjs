// Sway icons build. node scripts/build.mjs  ->  dist/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { swaySvg } from '../src/core/render.js';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const DIST = path.join(ROOT, 'dist');

const px = (sel) => sel.replace(/\.([A-Za-z][\w-]*)/g, '.sw-$1');
const PRESETS = {
  turn: ['sway-turn', .55, 'var(--sway-spring)'], turn36: ['sway-turn-36', .55, 'var(--sway-spring)'], turn60: ['sway-turn-60', .55, 'var(--sway-spring)'], turn72: ['sway-turn-72', .6, 'var(--sway-spring)'], turn120: ['sway-turn-120', .65, 'var(--sway-spring)'], turn180: ['sway-turn-180', .7, 'var(--sway-spring)'], rock: ['sway-rock', .7], shine: ['sway-shine', .65], spin: ['sway-spin', .75, 'cubic-bezier(.5,0,.2,1)'], spinr: ['sway-spin-r', .8, 'cubic-bezier(.5,0,.2,1)'],
  pop: ['sway-pop', .5], draw: ['sway-draw', .55, null, 'both'], squish: ['sway-squish', .5], squeeze: ['sway-squeeze', .55], dot: ['sway-dot', .55],
  scan: ['sway-scan', .8], flyur: ['sway-fly-ur', .7], flyup: ['sway-fly-up', .65], flyr: ['sway-fly-r', .65], flydown: ['sway-fly-down', .65],
  wiggle: ['sway-wiggle', .6], scribble: ['sway-scribble', .7], rewind: ['sway-rewind', .6], drop: ['sway-drop', .6], rise: ['sway-rise', .6],
  aparta: ['sway-apart-a', .6], apartb: ['sway-apart-b', .6], blink: ['sway-blink', .45], look: ['sway-look', .9], bars: ['sway-bars', .5],
  stop: ['sway-stop', .6, 'var(--sway-spring)'], nod: ['sway-nod', .55], nudge: ['sway-nudge', .5], nudgel: ['sway-nudge-l', .5], nudgeup: ['sway-nudge-up', .5],
  nudgedown: ['sway-nudge-down', .5], cursor: ['sway-cursor', .9, 'linear'], hop: ['sway-hop', .6], meridian: ['sway-meridian', 1.6, 'ease-in-out'],
  ring: ['sway-ring', .8], clap: ['sway-clap', .8], rays: ['sway-rays', .7, 'var(--sway-spring)'], tilt: ['sway-tilt', .7], twinkle: ['sway-twinkle', .6],
  sparkle: ['sway-sparkle', .7, 'var(--sway-spring)'], flash: ['sway-flash', .6], beat: ['sway-beat', .75], star: ['sway-star', .7, 'var(--sway-spring)'],
  compass: ['sway-compass', .9], shake: ['sway-shake', .55], thumb: ['sway-thumb', .6], plug: ['sway-plug', .55], into: ['sway-into', .9],
  flicker: ['sway-flicker', .8, 'steps(2)'], drift: ['sway-drift', .9], swing: ['sway-swing', .9], grow: ['sway-grow', .6], growx: ['sway-grow-x', .6],
  bounce: ['sway-bounce', .75], pulse: ['sway-pulse', 1, 'ease-in-out'], fall: ['sway-fall', 1, 'linear'], tick: ['sway-tick', .4, 'var(--sway-spring)'],
  jelly: ['sway-jelly', .6], float: ['sway-float', 1.2, 'ease-in-out'], sway: ['sway-sway', 1.2, 'ease-in-out'], fade: ['sway-fade', .6],
  slideup: ['sway-slide-up', .45, null, 'both'], slider: ['sway-slide-r', .45, null, 'both'], flip: ['sway-flip', .7], flipy: ['sway-flip-y', .7],
  zoom: ['sway-zoom', .5], shrink: ['sway-shrink', .5], orbit: ['sway-orbit', 1.4, 'linear'], swapa: ['sway-swap-a', .6], swapb: ['sway-swap-b', .6],
  dash: ['sway-dash', .6, 'linear'], sweep: ['sway-sweep', 1.1, 'ease-in-out'],
};
function motionCss(spec) {
  if (spec.includes(':')) return spec;
  const [name, ...rest] = spec.split(/\s+/);
  const p = PRESETS[name]; if (!p) throw new Error('Unknown motion preset ' + name);
  const inf = rest.includes('inf'), delay = rest.find((x) => /^\.?\d/.test(x));
  return `animation:${p[0]} calc(${p[1]}s * var(--sway-speed,1)) ${p[2] || 'var(--sway-ease)'}${delay ? ' ' + delay + 's' : ''}${inf ? ' infinite' : ''}${p[3] ? ' ' + p[3] : ''}`;
}

export async function loadIcons() {
  const dir = path.join(ROOT, 'src/icons');
  const files = fs.readdirSync(dir).filter((f) => /^\d\d-.*\.mjs$/.test(f)).sort();
  const all = [], seen = new Set();
  for (const file of files) {
    const mod = await import(pathToFileURL(path.join(dir, file)).href);
    for (const ic of mod.default) {
      if (seen.has(ic.n)) throw new Error('Duplicate icon ' + ic.n + ' in ' + file);
      seen.add(ic.n);
      let s = ic.s, m = ic.m;
      if (typeof m === 'string') { s = [['g', null, s, 'w']]; m = [['.w', m]]; }
      if (!m || !m.length) throw new Error('Icon without motion: ' + ic.n);
      // Duotone: the first closed shape takes the fill colour unless the icon marks its own.
      const flat = JSON.stringify(s);
      if (!ic.nf && !/["\s]f["\s]/.test(flat)) markFill(s);
      all.push({ n: ic.n, c: mod.category, t: ic.t || '', s, m, o: ic.o || {} });
    }
  }
  // Company and product names as search words on generic icons (no logos are drawn).
  const kw = (await import(pathToFileURL(path.join(dir, 'keywords.mjs')).href)).default;
  const byName = new Map(all.map((ic) => [ic.n, ic]));
  for (const [n, words] of Object.entries(kw)) {
    const ic = byName.get(n); if (!ic) throw new Error('keywords.mjs names an unknown icon: ' + n);
    if (/\b(logo|brand)\b/.test(n)) throw new Error('Icon names stay generic: ' + n);
    const have = new Set(String(ic.t).split(/[\s,]+/).filter(Boolean));
    ic.k = [...new Set(words.toLowerCase().split(/\s+/).filter((w) => w && !have.has(w)))];
  }
  return all;
}
function markFill(shapes) {
  for (const sh of shapes) {
    if (sh[0] === 'g') { if (markFill(sh[2])) return true; continue; }
    const closed = sh[0] === 'r' || sh[0] === 'c' || sh[0] === 'e' || sh[0] === 'z' || (sh[0] === 'p' && /z\s*$/i.test(sh[1]));
    if (closed) { const ci = { r: 6, c: 4, e: 5, z: 3, p: 2 }[sh[0]]; sh[ci] = sh[ci] ? sh[ci] + ' f' : 'f'; return true; }
  }
  return false;
}

async function main() {
  const icons = await loadIcons();
  const variants = { svg: 1, 'svg-sharp': 0, 'svg-soft': 1.5 };
  const keep = new Set(icons.map((ic) => ic.n + '.svg'));
  for (const [dir, k] of Object.entries(variants)) {
    fs.mkdirSync(path.join(DIST, dir), { recursive: true });
    // Remove icons that no longer exist, file by file (safer on synced folders than removing the folder).
    for (const f of fs.readdirSync(path.join(DIST, dir))) if (!keep.has(f)) fs.rmSync(path.join(DIST, dir, f), { force: true });
    for (const ic of icons) fs.writeFileSync(path.join(DIST, dir, ic.n + '.svg'), swaySvg(ic, { roundness: k }) + '\n');
  }
  // CSS
  let css = fs.readFileSync(path.join(ROOT, 'src/core/motion.css'), 'utf8') + '\n/* Per-icon motion */\n';
  for (const ic of icons) {
    for (const [sel0, o] of Object.entries(ic.o)) { const sel = px(sel0); css += `.sway-${ic.n} ${sel}{transform-origin:${o.split(/\s+/).map((v) => v + 'px').join(' ')}}\n`; }
    for (const [sel1, spec] of ic.m) { const sel = (sel1[0] === '!' ? '!' : '') + px(sel1.replace(/^!/, '')); const body = motionCss(spec);
      const trig = `.sway-${ic.n}:is(.sway-run,.sway-loop,.sway-loop *,:not(.sway-calm,.sway-calm *):is(.sway-self:hover,.sway-hover:hover *,.sway-hover:focus-visible *)):not(.sway-still,.sway-still *) ${sel}{${body}}`;
      // A hover state that is a transform (not an animation) only applies when the system allows motion.
      css += sel[0] === '!' ? `.sway-${ic.n} ${sel.slice(1)}{${body}}\n` : /^transform:/.test(body) ? `@media (prefers-reduced-motion: no-preference) { ${trig} }\n` : trig + '\n';
      // A hover state (a transform, not an animation) gets a back-and-forth animation when looping.
      const tf = sel[0] !== '!' && body.match(/^transform:(.+)$/);
      if (tf) css += `.sway-${ic.n}:is(.sway-loop,.sway-loop *) ${sel}{--sway-to:${tf[1]};animation:sway-to calc(1.1s * var(--sway-speed,1)) ease-in-out infinite}\n`; }
  }
  css += `\n/* Less motion for people who ask their system for it, and inside .sway-still */
@media (prefers-reduced-motion: reduce) { .sway, .sway * { animation: none !important; transition: color var(--sway-transition, .2s ease), fill var(--sway-transition, .2s ease) !important; } }
.sway-still .sway, .sway-still .sway *, .sway.sway-still, .sway.sway-still * { animation: none !important; }\n`;
  fs.writeFileSync(path.join(DIST, 'sway.css'), css);
  // Runtime JS (UMD), ESM and React
  const render = fs.readFileSync(path.join(ROOT, 'src/core/render.js'), 'utf8').replace(/^export .*$/m, '');
  const data = JSON.stringify(Object.fromEntries(icons.map((ic) => [ic.n, ic.s])));
  const api = `
var DATA = ${data};
function icon(n) { return DATA[n] ? { n: n, s: DATA[n] } : null; }
function svg(n, o) { var ic = icon(n); return ic ? swaySvg(ic, o) : ''; }
function tree(n, o) { var ic = icon(n); return ic ? swayTree(ic, o) : null; }
function opts(el) { var g = function (a) { var v = el.getAttribute(a); return v == null || v === '' ? undefined : v; };
  return { size: g('size') || g('data-size'), stroke: g('stroke') || g('data-stroke'), roundness: g('roundness') != null ? g('roundness') : g('data-roundness'), title: g('label') || g('data-label'), motion: g('motion') || g('data-motion'),
    hover: g('hover') || g('data-hover'), accent: g('accent') || g('data-accent'), fill: g('fill') || g('data-fill'), color: g('color') || g('data-color'),
    hoverColor: g('hover-color') || g('data-hover-color'), hoverAccent: g('hover-accent') || g('data-hover-accent'), hoverFill: g('hover-fill') || g('data-hover-fill'),
    transition: g('transition') || g('data-transition'), speed: g('speed') || g('data-speed'), className: el.getAttribute('class') || '' }; }
function replace(root) { (root || document).querySelectorAll('i[data-sway]').forEach(function (el) {
  var t = document.createElement('template'); t.innerHTML = svg(el.getAttribute('data-sway'), opts(el)); if (t.content.firstChild) el.replaceWith(t.content.firstChild); }); }
function play(el) { var s = el && (el.matches && el.matches('svg.sway') ? el : el.querySelector('svg.sway')); if (!s) return;
  s.classList.remove('sway-run'); void s.getBoundingClientRect(); s.classList.add('sway-run'); clearTimeout(s._swayT); s._swayT = setTimeout(function () { s.classList.remove('sway-run'); }, 1500); }
function define(tag) {
  if (typeof customElements === 'undefined' || customElements.get(tag || 'sway-icon')) return;
  var C = function () { return Reflect.construct(HTMLElement, [], C); };
  C.prototype = Object.create(HTMLElement.prototype); C.prototype.constructor = C; Object.setPrototypeOf(C, HTMLElement);
  C.observedAttributes = ['name', 'size', 'stroke', 'roundness', 'label', 'motion', 'hover', 'color', 'accent', 'fill', 'hover-color', 'hover-accent', 'hover-fill', 'transition', 'speed'];
  C.prototype.connectedCallback = C.prototype.attributeChangedCallback = function () {
    var o = opts(this); o.className = ''; this.innerHTML = svg(this.getAttribute('name'), o);
    this.style.display = this.style.display || 'inline-flex'; };
  customElements.define(tag || 'sway-icon', C);
}
var API = { version: ${JSON.stringify(pkg.version)}, names: Object.keys(DATA), icon: icon, svg: svg, tree: tree, toString: swayString, replace: replace, play: play, define: define };
`;
  fs.writeFileSync(path.join(DIST, 'sway.js'), `/*! ${pkg.name} v${pkg.version} · MIT · Sway.svg(name, {size, stroke, roundness, title, motion, hover, color, accent, fill, hoverColor, hoverAccent, hoverFill, transition}) · Sway.replace() for <i data-sway="name"> · Sway.define() for <sway-icon name="..."> */
(function (g) {${render}${api}
g.Sway = API; if (typeof module === 'object' && module.exports) module.exports = API;
if (typeof document !== 'undefined' && document.currentScript && document.currentScript.hasAttribute('data-auto')) { define(); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { replace(); }); else replace(); }
})(typeof window !== 'undefined' ? window : globalThis);
`);
  // Same UMD file for Node's require(), since this package is ESM by default.
  fs.copyFileSync(path.join(DIST, 'sway.js'), path.join(DIST, 'sway.cjs'));
  fs.writeFileSync(path.join(DIST, 'index.mjs'), `/*! ${pkg.name} v${pkg.version} · MIT */${render}${api}
export const { names, version } = API;
export { icon, svg, tree, replace, play, define, swayString as toString };
export default API;
`);
  // Sprite, metadata
  fs.writeFileSync(path.join(DIST, 'sprite.svg'), `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${icons.map((ic) => swaySvg(ic).replace(/^<svg[^>]*>/, `<symbol id="sway-${ic.n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">`).replace(/<\/svg>$/, '</symbol>')).join('\n')}\n</svg>\n`);
  const cats = [...new Set(icons.map((ic) => ic.c))];
  fs.writeFileSync(path.join(DIST, 'icons.json'), JSON.stringify(icons.map((ic) => ({ name: ic.n, category: ic.c, tags: ic.t.split(/\s+/).filter(Boolean), ...(ic.k && ic.k.length ? { keywords: ic.k } : {}) }))));
  console.log(`${icons.length} icons in ${cats.length} categories: ` + cats.map((c) => `${c} ${icons.filter((x) => x.c === c).length}`).join(', '));
  console.log('css', (css.length / 1024).toFixed(0) + 'KB', 'js', (fs.statSync(path.join(DIST, 'sway.js')).size / 1024).toFixed(0) + 'KB');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
