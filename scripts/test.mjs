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

if (fs.existsSync(P('site-dist/index.html'))) {
  const html = fs.readFileSync(P('site-dist/index.html'), 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(assets\/[^"$]+)"/g)) ok(fs.existsSync(P('site-dist', m[1])), 'site asset ' + m[1]);
  ok(!/__[A-Z]+__/.test(html), 'site has no unfilled placeholders');
}

console.log(`${checks - fails} of ${checks} checks passed`);
process.exit(fails ? 1 : 0);
