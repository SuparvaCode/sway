// Builds site-dist/: the Sway front page as a static folder (index.html plus assets/), ready to upload
// to any static host. Run after build.mjs and packages.mjs.
//
//   node scripts/site.mjs              page loads its own copies from assets/ (works before the repo exists)
//   node scripts/site.mjs --cdn        page loads sway.css, sway.js and the fonts from jsDelivr
//
// The CDN base shown in every code snippet comes from package.json "sway.cdn", or SWAY_CDN in the environment.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');


const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const pkg = JSON.parse(read('package.json'));
const meta = JSON.parse(read('dist/icons.json'));
const useCdn = process.argv.includes('--cdn');
// --preview: a copy for hosts that can't serve .zip files (fonts download as TTF, no all-icons zip)
const preview = process.argv.includes('--preview');
const OUTDIR = preview ? 'site-preview' : 'site-dist';
const CDN = (process.env.SWAY_CDN || (pkg.sway && pkg.sway.cdn) || 'https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v' + pkg.version).replace(/\/+$/, '');

const FINAL = path.join(ROOT, OUTDIR);
// Build into a side folder, then copy over, so the live folder is never empty while someone reads or uploads it.
const OUT = FINAL + '.building';
const A = path.join(OUT, 'assets');

const FONTS = [
  { id: 'kiln-sans', file: 'KilnSans', name: 'Kiln Sans', kind: 'Sans serif', weights: [400, 700], stack: '"Kiln Sans", system-ui, sans-serif', sample: 'Two tickets to the coast', blurb: 'Kiln Sans has tall lowercase letters and plenty of space inside each curve. Try it at 14px, about the size of a label on a form.' },
  { id: 'plumb-grotesk', file: 'PlumbGrotesk', name: 'Plumb Grotesk', kind: 'Grotesk', weights: [400, 700], stack: '"Plumb Grotesk", system-ui, sans-serif', sample: '08:35 from Platform 4', blurb: 'Look at the slightly squared curves of the 0 and the 8. Every digit takes up the same width, so times and prices line up neatly in a column.' },
  { id: 'vellum-serif', file: 'VellumSerif', name: 'Vellum Serif', kind: 'Serif', weights: [400, 700], stack: '"Vellum Serif", Georgia, serif', sample: 'Between two tunnels, a glimpse of the sea.', blurb: 'The fine strokes in Vellum Serif stand out in a large headline. Set a paragraph in Regular to see how the letters sit together at reading size.' },
  { id: 'margin-hand', file: 'MarginHand', name: 'Margin Hand', kind: 'Handwriting', weights: [400], stack: '"Margin Hand", cursive', sample: 'Save me a window seat!', blurb: 'Margin Hand leans a little to the right, like a note written with a felt-tip pen. It works well for a few words beside a sketch or under a photo.' }
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(A, 'fonts'), { recursive: true });
fs.mkdirSync(path.join(A, 'downloads'), { recursive: true });

// icon runtime
fs.copyFileSync(path.join(ROOT, 'dist/sway.css'), path.join(A, 'sway.css'));
fs.copyFileSync(path.join(ROOT, 'dist/sway.js'), path.join(A, 'sway.js'));
// fonts: the copies inside packages/fonts (taken from the original folder, which stays untouched)
const FP = path.join(ROOT, 'packages/fonts');
fs.cpSync(path.join(FP, 'woff2'), path.join(A, 'fonts/woff2'), { recursive: true });
fs.writeFileSync(path.join(A, 'fonts/fonts.css'), read('packages/fonts/fonts.css').replace(/,\s*url\("ttf\/[^"]+"\) format\("truetype"\)/g, ''));

if (preview) fs.cpSync(path.join(FP, 'ttf'), path.join(A, 'fonts/ttf'), { recursive: true });
// downloads: one zip per family, and every icon as SVG
const zip = (out, entries) => {
  const list = path.join(OUT, '.entries.json');
  fs.writeFileSync(list, JSON.stringify(entries));
  execFileSync('python3', ['-I', '-c', `
import sys, json, zipfile
out, entries = sys.argv[1], json.load(open(sys.argv[2]))
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for src, name in entries: z.write(src, name)
`, out, list]);
  fs.rmSync(list);
};
if (!preview) for (const f of FONTS) {
  const st = f.weights.map((w) => f.file + '-' + (w === 700 ? 'Bold' : 'Regular'));
  zip(path.join(A, 'downloads', f.id + '.zip'), [
    ...st.map((s) => [path.join(FP, 'ttf', s + '.ttf'), `${f.name}/ttf/${s}.ttf`]),
    ...st.map((s) => [path.join(FP, 'woff2', s + '.woff2'), `${f.name}/woff2/${s}.woff2`]),
    [path.join(FP, f.id + '.css'), `${f.name}/${f.id}.css`],
    [path.join(FP, 'OFL.txt'), `${f.name}/OFL.txt`]
  ]);
  f.zip = 'assets/downloads/' + f.id + '.zip';
}
const svgs = [];
for (const set of ['svg', 'svg-sharp', 'svg-soft']) for (const m of meta) svgs.push([path.join(ROOT, 'dist', set, m.name + '.svg'), `sway-icons/${set}/${m.name}.svg`]);
svgs.push([path.join(ROOT, 'LICENSE'), 'sway-icons/LICENSE']);
if (!preview) zip(path.join(A, 'downloads/sway-icons-svg.zip'), svgs);
else fs.rmSync(path.join(A, 'downloads'), { recursive: true });

const cats = new Set(meta.map((m) => m.category)).size;
const cfg = { version: pkg.version, cdn: CDN, fonts: FONTS, zips: !preview };
const html = read('src/site/index.html')
  .split('__META__').join(JSON.stringify(meta).replace(/</g, '\\u003c'))
  .split('__CFG__').join(JSON.stringify(cfg).replace(/</g, '\\u003c'))
  .split('__ICONS__').join(useCdn ? CDN + '/dist' : 'assets')
  .split('__FONTS__').join(useCdn ? CDN + '/packages/fonts' : 'assets/fonts')
  .split('__ZIPICONS__').join('assets/downloads/sway-icons-svg.zip')
  .split('__COUNT__').join(String(meta.length))
  .split('__CATS__').join(String(cats))
  .split('__VERSION__').join(pkg.version);
fs.writeFileSync(path.join(OUT, 'index.html'), html);

const list = (d, b = '') => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? list(path.join(d, e.name), b + e.name + '/') : [b + e.name]);
const fresh = new Set(list(OUT));
fs.mkdirSync(FINAL, { recursive: true });
for (const f of fresh) { fs.mkdirSync(path.dirname(path.join(FINAL, f)), { recursive: true }); fs.copyFileSync(path.join(OUT, f), path.join(FINAL, f)); }
for (const f of list(FINAL)) if (!fresh.has(f)) fs.rmSync(path.join(FINAL, f));
fs.rmSync(OUT, { recursive: true, force: true });

const size = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? size(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0);
console.log(`${OUTDIR}/ ${(size(FINAL) / 1024).toFixed(0)}KB, index.html ${(html.length / 1024).toFixed(0)}KB, assets from ${useCdn ? CDN : 'assets/'}`);
