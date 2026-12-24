// Checks the build output. Run after `npm run build`. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...p) => path.join(ROOT, ...p);
let fails = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { fails++; console.log('FAIL', msg); } };

const meta = JSON.parse(fs.readFileSync(P('dist/icons.json'), 'utf8'));
const names = meta.map((m) => m.name);
ok(names.length > 500, 'at least 500 icons');
ok(new Set(names).size === names.length, 'icon names are unique');
ok(names.every((n) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(n)), 'names are lowercase words joined by hyphens');

const Sway = createRequire(import.meta.url)(P('dist/sway.cjs'));
ok(Sway.names.length === names.length, 'sway.cjs has every icon');
const css = fs.readFileSync(P('dist/sway.css'), 'utf8');
for (const n of names) {
  for (const r of [0, 1, 2]) {
    const s = Sway.svg(n, { roundness: r });
    ok(/^<svg[^>]*viewBox="0 0 24 24"/.test(s) && s.endsWith('</svg>'), `${n} renders at roundness ${r}`);
    ok(!/NaN|undefined/.test(s), `${n} has no NaN or undefined at roundness ${r}`);
    ok(!/class="(?![^"]*\b(sway|sw-))[^"]*"/.test(s.replace(/^<svg[^>]*>/, '')), `${n} part classes are prefixed`);
  }
  for (const set of ['svg', 'svg-sharp', 'svg-soft']) ok(fs.existsSync(P('dist', set, n + '.svg')), `${set}/${n}.svg exists`);
  ok(fs.existsSync(P('dist/icons', n + '.mjs')), `icons/${n}.mjs exists`);
}
ok(!/\.sway-[a-z0-9-]+ \.(?!sw-|sway)[a-z]/.test(css), 'motion selectors only target sw- classes');

const mod = await import(pathToFileURL(P('dist/index.mjs')));
ok(typeof mod.default.svg === 'function' && mod.default.names.length === names.length, 'index.mjs exports the API');
const one = await import(pathToFileURL(P('dist/icons/heart.mjs')));
ok(one.default && one.default.n === 'heart', 'per-icon module has its data');

for (const pkg of ['react', 'vue', 'svelte', 'fonts']) {
  const j = JSON.parse(fs.readFileSync(P('packages', pkg, 'package.json'), 'utf8'));
  ok(j.name && j.version && j.license, `packages/${pkg} has name, version and licence`);
}
const react = fs.readFileSync(P('packages/react/dist/index.mjs'), 'utf8');
ok(names.every((n) => react.includes(`'sway-icons/icons/${n}'`)), 'React package covers every icon');
for (const f of ['kiln-sans', 'plumb-grotesk', 'vellum-serif', 'margin-hand']) {
  const c = fs.readFileSync(P('packages/fonts', f + '.css'), 'utf8');
  for (const u of c.match(/url\("([^"]+)"\)/g) || []) ok(fs.existsSync(P('packages/fonts', u.slice(5, -2))), `${f}.css file ${u}`);
}

// per-icon motion
ok(/class="sway sway-heart sway-loop"/.test(Sway.svg('heart', { motion: 'loop' })), 'motion loop adds sway-loop');
ok(/class="sway sway-heart sway-still"/.test(Sway.svg('heart', { motion: 'off' })), 'motion off adds sway-still');
ok(/class="sway sway-heart"/.test(Sway.svg('heart', { motion: 'hover' })), 'motion hover adds no class');
ok(/@keyframes sway-to/.test(css) && /\.sway:is\(\.sway-loop, ?\.sway-loop \*\) \*\s*\{\s*animation-iteration-count: ?infinite/.test(css), 'loop keyframes and repeat rule');
ok(/\.sway-still \.sway, \.sway-still \.sway \*, \.sway\.sway-still, \.sway\.sway-still \* \{ animation: none !important/.test(css), 'sway-still on the icon or a parent turns motion off');
ok(/prefers-reduced-motion: ?reduce\)\s*\{[^}]*\.sway[^{]*\{\s*animation: ?none ?!important/.test(css), 'reduced motion turns motion off');
{
  const NP = '@media (prefers-reduced-motion: no-preference) { ';
  const rules = css.split('\n').map((l) => l.startsWith(NP) ? l.slice(NP.length, -2) : l).filter((l) => /^\.sway-[a-z0-9-]+:is\(\.sway-run/.test(l));
  const after = (l) => { let i = l.indexOf(':is('), d = 0; for (; i < l.length; i++) { if (l[i] === '(') d++; else if (l[i] === ')' && !--d) break; } i++; if (l.startsWith(':not(', i)) { for (; i < l.length; i++) { if (l[i] === '(') d++; else if (l[i] === ')' && !--d) break; } i++; } return l.slice(i, l.indexOf('{')); };
  ok(rules.length > 600, 'trigger rules found: ' + rules.length);
  ok(rules.every((l) => l.includes('.sway-loop,.sway-loop *') && l.includes(':not(.sway-calm,.sway-calm *)') && l.includes(':not(.sway-still,.sway-still *)')), 'every motion rule runs for sway-loop, skips hover under sway-calm and stops under sway-still');
  const tf = rules.filter((l) => /\{transform:/.test(l));
  ok(tf.length > 0, 'some icons use a hover transform');
  ok(css.split('\n').filter((l) => /^\.sway-[a-z0-9-]+:is\(\.sway-run[^{]*\{transform:/.test(l)).length === 0, 'hover transforms only apply when the system allows motion');
  for (const l of tf) { const sel = after(l); const n = l.match(/^\.(sway-[a-z0-9-]+)/)[1]; ok(css.includes(`.${n}:is(.sway-loop,.sway-loop *)${sel}{--sway-to:`), 'hover transform has a loop version: ' + n + sel); }
}
// hover effect
const cls = (o) => (Sway.svg('heart', o).match(/class="([^"]*)"/) || [])[1];
ok(cls({}) === 'sway sway-heart', 'hover motion is the default and adds no class');
ok(cls({ hover: 'color' }) === 'sway sway-heart sway-calm sway-hc', 'hover color adds sway-calm and sway-hc');
ok(cls({ hover: 'both' }) === 'sway sway-heart sway-hc', 'hover both adds sway-hc');
ok(cls({ hover: 'none' }) === 'sway sway-heart sway-calm', 'hover none adds sway-calm');
ok(cls({ hoverColor: '#e00' }) === 'sway sway-heart sway-hc', 'a hover colour on its own turns on both');
ok(cls({ motion: 'loop', hover: 'color' }) === 'sway sway-heart sway-loop sway-calm sway-hc', 'loop with hover colour keeps the loop');
ok(cls({ motion: 'off', hover: 'color' }) === 'sway sway-heart sway-still sway-hc', 'motion off with hover colour');
{
  const st = (Sway.svg('heart', { hover: 'color', hoverColor: '#e5484d', hoverAccent: 'red', hoverFill: '#e5484d33', accent: '#111', fill: '#eee', transition: 300, speed: 2, color: '#222' }).match(/style="([^"]*)"/) || [])[1] || '';
  for (const p of ['color:#222', '--sway-hover-color:#e5484d', '--sway-hover-accent:red', '--sway-hover-fill:#e5484d33', '--sway-accent:#111', '--sway-fill:#eee', '--sway-transition:300ms', '--sway-speed:2']) ok(st.includes(p), 'style sets ' + p);
  ok(!/[;{}]x/.test((Sway.svg('heart', { hoverColor: 'red;}x{' }).match(/style="([^"]*)"/) || [])[1]), 'style values cannot break out');
}
ok(/\.sway:is\(\.sway-hc, \.sway-hc \*\):is\([^)]*\.sway-hover:hover \*[^)]*\) \{ color: var\(--sway-hover-color/.test(css), 'hover colour rule uses --sway-hover-color');
for (const v of ['--sway-hover-accent', '--sway-hover-fill', '--sway-transition']) ok(css.includes(v), 'sway.css uses ' + v);
const swayJs = fs.readFileSync(P('dist/sway.js'), 'utf8');
ok(/motion/.test(swayJs) && /['"]motion['"]/.test(swayJs.slice(swayJs.indexOf('observedAttributes'))), 'sway.js web component watches the motion attribute');
for (const [pkg, f] of [['react', 'create.mjs'], ['vue', 'create.mjs'], ['svelte', 'Icon.svelte']]) { const fp = P('packages', pkg, 'dist', f); if (fs.existsSync(fp)) ok(/motion/.test(fs.readFileSync(fp, 'utf8')), pkg + ' package passes motion'); }
for (const [pkg, f] of [['react', 'create.mjs'], ['vue', 'create.mjs'], ['svelte', 'Icon.svelte']]) { const fp = P('packages', pkg, 'dist', f); if (fs.existsSync(fp)) { const t = fs.readFileSync(fp, 'utf8'); for (const k of ['hover', 'hoverColor', 'hoverAccent', 'hoverFill', 'transition', 'accent']) ok(new RegExp('\\b' + k + '\\b').test(t), pkg + ' package passes ' + k); } }
for (const a of ['hover', 'hover-color', 'hover-accent', 'hover-fill', 'transition']) ok(swayJs.slice(swayJs.indexOf('observedAttributes')).includes(`'${a}'`), 'web component watches ' + a);
for (const a of ['data-hover', 'data-hover-color']) ok(swayJs.includes(`'${a}'`), 'i data-sway reads ' + a);
// brand names: search words only, never names
{
  const meta = JSON.parse(fs.readFileSync(P('dist/icons.json'), 'utf8'));
  const BR = /(google|github|gitlab|openai|chatgpt|anthropic|claude|gemini|copilot|microsoft|apple|amazon|meta|facebook|twitter|instagram|youtube|netflix|spotify|docker|kubernetes|slack|discord|figma|notion|logo|brand)/;
  const NAMEBR = new Set(['google', 'github', 'gitlab', 'openai', 'chatgpt', 'anthropic', 'claude', 'gemini', 'copilot', 'microsoft', 'amazon', 'meta', 'facebook', 'twitter', 'instagram', 'youtube', 'netflix', 'spotify', 'docker', 'kubernetes', 'slack', 'discord', 'figma', 'notion', 'logo', 'brand']);
  ok(meta.every((m) => !m.name.split('-').some((p) => NAMEBR.has(p))), 'no icon name contains a company name (apple is the fruit)');
  ok(meta.some((m) => (m.keywords || []).includes('github')) && meta.some((m) => (m.keywords || []).includes('openai')), 'brand keywords reach icons.json');
  ok(meta.every((m) => !(m.tags || []).some((t) => BR.test(t) && (m.keywords || []).includes(t))), 'brand words stay out of the tags field');
}

for (const f of ['skills/sway/SKILL.md', 'skills/sway/references/icons.md', 'llms.txt', 'llms-full.txt']) ok(fs.existsSync(P(f)), 'agent file ' + f);
if (fs.existsSync(P('skills/sway/SKILL.md'))) {
  const sk = fs.readFileSync(P('skills/sway/SKILL.md'), 'utf8');
  ok(/^---\nname: sway\ndescription: .{20,1024}\n/.test(sk), 'skill has name and description front matter');
  ok(!/__[A-Z]+__/.test(sk), 'skill has no unfilled placeholders');
  const names = new Set(JSON.parse(fs.readFileSync(P('dist/icons.json'), 'utf8')).map((m) => m.name));
  for (const m of sk.matchAll(/(?:data-sway|name)="([a-z0-9-]+)"/g)) ok(names.has(m[1]), 'skill example icon exists: ' + m[1]);
}
// Agent guides must agree with the site's npm release switch.
{
  const pkg = JSON.parse(fs.readFileSync(P('package.json'), 'utf8'));
  const npm = !!(pkg.sway && pkg.sway.npm);
  const skill = fs.readFileSync(P('skills/sway/SKILL.md'), 'utf8');
  const short = fs.readFileSync(P('llms.txt'), 'utf8');
  const full = fs.readFileSync(P('llms-full.txt'), 'utf8');
  const status = npm ? 'npm packages are available' : 'npm packages are not available yet';
  for (const [name, doc] of [['skill', skill], ['short guide', short], ['full guide', full]]) {
    ok(doc.includes(status), name + ' explains npm availability');
    ok(doc.includes('dist/sway.css') && doc.includes('dist/svg/'), name + ' gives CDN and static SVG routes');
    ok(!/__NPM[A-Z]+__/.test(doc), name + ' resolves npm placeholders');
  }
  ok(npm ? !skill.includes('(npm preview)') : skill.includes('### React (npm preview)') && skill.includes('### Vue 3 (npm preview)') && skill.includes('### Svelte 4 and 5 (npm preview)') && skill.includes('### JavaScript API (npm preview)') && skill.includes('### Font packages (npm preview)'), 'install examples reflect release switch');
  ok(npm ? !short.includes('npm preview:') : short.includes('npm preview:'), 'short guide labels npm preview');
  ok(full.startsWith(short) && full.includes(skill.replace(/^---[\s\S]*?---\n/, '')), 'full guide includes short guide and generated skill');
}
if (fs.existsSync(P('site-dist/index.html'))) {
  const html = fs.readFileSync(P('site-dist/index.html'), 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(assets\/[^"$]+)"/g)) ok(fs.existsSync(P('site-dist', m[1])), 'site asset ' + m[1]);
  ok(!/__[A-Z]+__/.test(html), 'site has no unfilled placeholders');
  for (const f of ['favicon.svg', 'apple-touch-icon.png', 'og.png', 'robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'icons.json']) ok(fs.existsSync(P('site-dist', f)), 'site root file ' + f);
  for (const t of ['rel="canonical"', 'og:image', 'twitter:card', 'application/ld+json', '<html lang="en">']) ok(html.includes(t), 'site head has ' + t);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let ldOk = false; try { ldOk = Array.isArray(JSON.parse(ld[1])); } catch {}
  ok(ldOk, 'structured data parses');
  const d = html.match(/<meta name="description" content="([^"]*)"/);
  ok(d && d[1].length <= 160, 'meta description is 160 characters or fewer');
  for (const sub of ['fonts', 'start']) {
    const f = P('site-dist', sub, 'index.html'); ok(fs.existsSync(f), 'site page ' + sub); if (!fs.existsSync(f)) continue;
    const h = fs.readFileSync(f, 'utf8');
    for (const m of h.matchAll(/(?:href|src)="\.\.\/([^"$#]*)"/g)) ok(fs.existsSync(P('site-dist', m[1], /\/$|^$/.test(m[1]) ? 'index.html' : '')), `site ${sub} links to ` + (m[1] || 'home'));
    ok(!/__[A-Z]+__|\{i:/.test(h), `site ${sub} has no unfilled placeholders`);
    ok((h.match(/<meta name="description" content="([^"]*)"/) || [])[1]?.length <= 160, `site ${sub} description is 160 characters or fewer`);
    ok(fs.readFileSync(P('site-dist/sitemap.xml'), 'utf8').includes(`/${sub}/</loc>`), `sitemap has ${sub}`);
  }
}

console.log(`${checks - fails} of ${checks} checks passed`);
process.exit(fails ? 1 : 0);
