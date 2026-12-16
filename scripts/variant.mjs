// Make your own SVG set from the source, with your stroke, corner roundness and colours baked in.
//   node scripts/variant.mjs --out my-icons --roundness 0.5 --stroke 2 --size 20 --color "#1f2937" --accent "#e4572e" --fill "rgba(228,87,46,.15)"
//   --only search,home,bell   just these icons     --category Arrows   just one category
import fs from 'node:fs';
import path from 'node:path';
import { loadIcons } from './build.mjs';
import { swaySvg } from '../src/core/render.js';

const args = Object.fromEntries(process.argv.slice(2).join(' ').split(/\s+--/).filter(Boolean).map((p) => {
  const [k, ...v] = p.replace(/^--/, '').split(/\s+/); return [k, v.join(' ').replace(/^"|"$/g, '') || true];
}));
if (args.help || args.h) {
  console.log('node scripts/variant.mjs --out DIR [--roundness 0..2] [--stroke 1.6] [--size 24] [--color CSS] [--accent CSS] [--fill CSS] [--only a,b] [--category NAME]');
  process.exit(0);
}
const out = path.resolve(args.out || 'sway-custom');
const roundness = args.roundness != null ? +args.roundness : 1;
if (!(roundness >= 0 && roundness <= 2)) { console.error('--roundness must be between 0 and 2'); process.exit(1); }
const only = args.only ? new Set(String(args.only).split(',')) : null;

const icons = (await loadIcons()).filter((ic) => (!only || only.has(ic.n)) && (!args.category || ic.c.toLowerCase() === String(args.category).toLowerCase()));
if (!icons.length) { console.error('No icons matched.'); process.exit(1); }
// Colours go into a small <style> inside each file, so the files work anywhere without the stylesheet.
// Rules are scoped to the icon's own class, so several inline icons on one page never clash.
const styleFor = (n) => {
  const r = [];
  if (args.accent) r.push(`.sway-${n} .sw-acc{color:${args.accent}}.sway-${n} .sway-dot.sw-acc{fill:${args.accent}}`);
  if (args.fill) r.push(`.sway-${n} .sw-f{fill:${args.fill}}`);
  return r.length ? `<style>${r.join('')}</style>` : '';
};
fs.mkdirSync(out, { recursive: true });
for (const ic of icons) {
  let svg = swaySvg(ic, { roundness, stroke: args.stroke, size: args.size, color: args.color });
  const style = styleFor(ic.n);
  if (style) svg = svg.replace(/^(<svg[^>]*>)/, `$1${style}`);
  fs.writeFileSync(path.join(out, ic.n + '.svg'), svg + '\n');
}
console.log(`${icons.length} icons written to ${out} (roundness ${roundness}${args.stroke ? ', stroke ' + args.stroke : ''})`);
