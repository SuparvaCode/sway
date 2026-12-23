// Builds site-dist/: the Sway website as a static folder, ready to upload to any static host.
// Pages: / (icons), /fonts/ and /start/. Each is src/site/NAME.html set into src/site/page.html, with
// site.css and site.js inlined. Run after build.mjs and packages.mjs. Needs nothing but Node.
//
//   node scripts/site.mjs              page loads its own copies from assets/ (works before the repo exists)
//   node scripts/site.mjs --cdn        page loads sway.css, sway.js and the fonts from jsDelivr
//
// The CDN base shown in every code snippet comes from package.json "sway.cdn", or SWAY_CDN in the environment.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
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
  { id: 'kiln-sans', file: 'KilnSans', name: 'Kiln Sans', kind: 'Sans serif', weights: [400, 700], stack: '"Kiln Sans", system-ui, sans-serif', sample: 'Warm, open letters for interfaces and everyday reading.', blurb: 'A warm humanist sans with a large x-height and open, round letters. Built for interfaces and body text.' },
  { id: 'plumb-grotesk', file: 'PlumbGrotesk', name: 'Plumb Grotesk', kind: 'Grotesk', weights: [400, 700], stack: '"Plumb Grotesk", system-ui, sans-serif', sample: 'Revenue up 24% in Q3, with 1,280 new teams.', blurb: 'A precise, squarish grotesk with superellipse bowls and tabular figures. Good for headings, numbers and dashboards.' },
  { id: 'vellum-serif', file: 'VellumSerif', name: 'Vellum Serif', kind: 'Serif', weights: [400, 700], stack: '"Vellum Serif", Georgia, serif', sample: 'Every good story begins with a single quiet line.', blurb: 'An editorial serif with high contrast, bracketed serifs and ball terminals. For titles and long reading.' },
  { id: 'margin-hand', file: 'MarginHand', name: 'Margin Hand', kind: 'Handwriting', weights: [400], stack: '"Margin Hand", cursive', sample: 'Remember to call Maya back before lunch!', blurb: 'Neat handwriting with a soft marker stroke and a gentle slant, like notes in a margin.' }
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
// downloads: one zip per family, and every icon as SVG. A small zip writer, so the build needs no other tools.
// Entries carry a fixed date, so the same icons always give the same file.
const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? (n >>> 1) ^ 0xedb88320 : n >>> 1; return n >>> 0; });
const crc32 = (d) => { let c = 0xffffffff; for (const x of d) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const zip = (out, entries) => {
  const parts = [], dir = []; let at = 0;
  for (const [src, name] of entries) {
    const data = fs.readFileSync(src), body = zlib.deflateRawSync(data, { level: 9 }), n = Buffer.from(name);
    const h = Buffer.alloc(26);
    h.writeUInt16LE(20, 0); h.writeUInt16LE(0x800, 2); h.writeUInt16LE(8, 4); h.writeUInt16LE(0, 6); h.writeUInt16LE(0x21, 8);
    h.writeUInt32LE(crc32(data), 10); h.writeUInt32LE(body.length, 14); h.writeUInt32LE(data.length, 18); h.writeUInt16LE(n.length, 22);
    parts.push(Buffer.from('PK\x03\x04', 'latin1'), h, n, body);
    const tail = Buffer.alloc(14); tail.writeUInt32LE(at, 10);
    dir.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), h, tail, n);
    at += 30 + n.length + body.length;
  }
  const d = Buffer.concat(dir), end = Buffer.alloc(18);
  end.writeUInt16LE(entries.length, 4); end.writeUInt16LE(entries.length, 6); end.writeUInt32LE(d.length, 8); end.writeUInt32LE(at, 12);
  fs.writeFileSync(out, Buffer.concat([...parts, d, Buffer.from('PK\x05\x06', 'latin1'), end]));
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
const SITE = (pkg.homepage || 'https://sway.kognare.com').replace(/\/+$/, '');
const REPO = 'https://github.com/SuparvaCode/sway';
const ld = [
  { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Sway', url: SITE + '/', description: `Free, open-source animated line icons and four original fonts.` },
  { '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: 'Sway icons and fonts', description: `${meta.length} animated line icons and four original typefaces, with packages for React, Vue, Svelte, plain HTML and a web component.`, url: SITE + '/', codeRepository: REPO, license: 'https://opensource.org/licenses/MIT', programmingLanguage: ['JavaScript', 'TypeScript', 'CSS'], version: pkg.version, image: SITE + '/og.png', keywords: 'animated icons, svg icons, icon library, react icons, vue icons, svelte icons, open source fonts, free fonts' }
];

// Files for search engines and AI agents, served from the site root.
for (const f of fs.readdirSync(path.join(ROOT, 'src/site/static'))) fs.copyFileSync(path.join(ROOT, 'src/site/static', f), path.join(OUT, f));
for (const f of ['llms.txt', 'llms-full.txt']) if (fs.existsSync(path.join(ROOT, f))) fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));
fs.copyFileSync(path.join(ROOT, 'dist/icons.json'), path.join(OUT, 'icons.json'));
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,:;!?\'"“”‘’-–—()[]{}/&@#%$€£₹*+=×<>•…°©';
const TINT = ['mint', 'sky', 'butter', 'lilac'];
const npm = !!(pkg.sway && pkg.sway.npm); // set "npm": true in package.json's "sway" once the packages are really published
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const drawing = (n) => read(`dist/svg/${n}.svg`).trim().replace(' xmlns="http://www.w3.org/2000/svg"', '').replace(/ width="24" height="24"/, '').replace(/ stroke-width="1.6"/, '');
const js = read('src/site/site.js'), css = read('src/site/site.css');
const ui = Object.fromEntries([...new Set([...js.matchAll(/\bico\('([a-z0-9-]+)'/g)].map((m) => m[1]))].map((n) => [n, drawing(n)]));
const PARADE = ['rocket', 'bell-ring', 'umbrella', 'hammer', 'cat', 'hourglass', 'sailboat', 'lightbulb'];
const PAGES = {
  '': { src: 'icons', cur: 'ICONS', title: 'Sway: free animated icons and open-source fonts', og: `Sway: ${meta.length} animated icons and 4 open-source fonts`, desc: `${meta.length} free, open-source line icons that each move in their own way. Change stroke, colour and corners, then copy the SVG or the code.`, icons: true },
  'fonts/': { src: 'fonts', cur: 'FONTS', title: 'Sway typefaces: four free, open-source fonts', desc: 'Kiln Sans, Plumb Grotesk, Vellum Serif and Margin Hand: four original typefaces, free under the SIL Open Font License. Try them with your own words.' },
  'start/': { src: 'start', cur: 'START', title: 'Get started with Sway icons and fonts', desc: 'Add Sway’s animated icons to any website with two lines of HTML. Hover, loop, colour, plain SVG files and typefaces, with live examples.', sway: true }
};
const faces = FONTS.map((f, i) => `<section class="face" style="--c:var(--${TINT[i]})" aria-labelledby="f-${f.id}">
  <div class="spec" style="font-family:${esc(f.stack)}"><header><div><h2 id="f-${f.id}">${f.name}</h2><p style="font-family:var(--ui)">${f.blurb}</p></div>
  <div class="acts" style="font-family:var(--ui)">${preview ? '' : `<a class="btn sway-hover" href="../${f.zip}" download>{i:download}Download</a>`}<button type="button" class="btn line" data-css>{i:copy}Copy CSS</button></div></header>
  <div class="sample" style="font-weight:var(--w)">${esc(f.sample)}</div><p class="miss" style="font-family:var(--ui)" hidden></p></div>
  <div class="more"><div class="glyphs" style="font-family:${esc(f.stack)};font-weight:var(--w)"><b aria-hidden="true">${'agRk'[i]}</b><ul aria-label="Characters in ${f.name}">${[...GLYPHS].map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div><div class="code"></div></div>
</section>`).join('\n');
const downloads = (r) => preview ? '' : `<li><a href="${r}assets/downloads/sway-icons-svg.zip" download>Every icon as SVG</a></li><li><a href="${r}fonts/">The typefaces</a></li>`;
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(PAGES).map((p) => `  <url><loc>${SITE}/${p}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join('\n')}\n</urlset>\n`);
const json = (x) => JSON.stringify(x).replace(/</g, '\\u003c');
let html = '';
for (const [dir, p] of Object.entries(PAGES)) {
  const R = dir ? '../' : '', base = useCdn ? CDN + '/dist' : R + 'assets', fonts = useCdn ? CDN + '/packages/fonts' : R + 'assets/fonts';
  const cfg = { version: pkg.version, cdn: CDN, site: SITE, npm, ...(p.icons ? { icons: meta } : {}), ...(p.src === 'fonts' ? { fonts: FONTS, glyphs: GLYPHS } : {}) };
  const page = read('src/site/page.html').split('__MAIN__').join(read(`src/site/${p.src}.html`).trim())
    .split('__FACES__').join(faces)
    .split('__PARADE__').join(PARADE.map((n) => `<button type="button" class="sway-hover" data-n="${n}" aria-label="${n}, see details">${drawing(n)}</button>`).join(''))
    .split('__ZIPBTN__').join(preview ? '' : `<a class="btn sway-hover" href="${R}assets/downloads/sway-icons-svg.zip" download>{i:download}Download all ${meta.length}</a>`)
    .split('__NPMNOTE__').join(npm ? 'Install the package for your framework. Every icon is its own import, so your bundle keeps only the ones you use.' : 'The npm packages are written but not out yet. Until then, the web component above works in all three. This is how the packages will look.')
    .split('__DOWNLOADS__').join(downloads(R))
    .replace(/\{i:([a-z0-9-]+)(?::([a-z]+))?\}/g, (_, n, c) => c ? drawing(n).replace('class="', `class="${c} `) : drawing(n))
    .replace(/__CUR_([A-Z]+)__/g, (_, c) => c === p.cur ? ' aria-current="page"' : '')
    .split('__SCRIPTS__').join(p.icons ? `<script src="${base}/sway.js"></script>` : p.sway ? `<script src="${base}/sway.js" data-auto></script>` : '')
    .split('__TITLE__').join(p.title).split('__OGTITLE__').join(p.og || p.title).split('__DESC__').join(p.desc)
    .split('__PATH__').join(dir).split('__HOME__').join(R || './').split('__R__').join(R)
    .split('__ICONS__').join(base).split('__FONTS__').join(fonts).split('__REPO__').join(REPO)
    .split('__COUNT__').join(String(meta.length)).split('__CATS__').join(String(cats)).split('__VERSION__').join(pkg.version).split('__SITE__').join(SITE)
    .split('__LDJSON__').join(json(ld)).split('__CSS__').join(css)
    .split('__CFG__').join(json(cfg)).split('__UI__').join(json(ui)).split('__JS__').join(js.replace(/<\/script/g, '<\\/script'));
  fs.mkdirSync(path.join(OUT, dir), { recursive: true });
  fs.writeFileSync(path.join(OUT, dir, 'index.html'), page);
  if (!dir) html = page;
}

const list = (d, b = '') => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? list(path.join(d, e.name), b + e.name + '/') : [b + e.name]);
const fresh = new Set(list(OUT));
fs.mkdirSync(FINAL, { recursive: true });
for (const f of fresh) { fs.mkdirSync(path.dirname(path.join(FINAL, f)), { recursive: true }); fs.copyFileSync(path.join(OUT, f), path.join(FINAL, f)); }
for (const f of list(FINAL)) if (!fresh.has(f)) fs.rmSync(path.join(FINAL, f));
fs.rmSync(OUT, { recursive: true, force: true });

const size = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? size(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0);
console.log(`${OUTDIR}/ ${(size(FINAL) / 1024).toFixed(0)}KB, index.html ${(html.length / 1024).toFixed(0)}KB, assets from ${useCdn ? CDN : 'assets/'}`);
