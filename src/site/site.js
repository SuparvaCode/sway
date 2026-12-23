const L = window.Sway, $ = (i) => document.getElementById(i), root = document.documentElement;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = (n, cls) => cls ? UI[n].replace('class="', `class="${cls} `) : UI[n];
const pascal = (n) => n.replace(/(^|-)(\w)/g, (_, a, b) => b.toUpperCase()).replace(/^(\d)/, 'I$1');
const CDN = CFG.cdn, META = CFG.icons || [];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- settings ---------- */
const DEF = { theme: 'auto', size: 28, stroke: 1.6, round: 1, speed: 1, motion: 'hover', hover: 'motion', hcolor: 'auto', color: 'auto', accent: 'auto', duo: false, ftext: '', fsize: 72, fw: 400, still: false, useTab: {} };
const STYLE = ['size', 'stroke', 'round', 'speed', 'motion', 'hover', 'hcolor', 'color', 'accent', 'duo'];
let st = { ...DEF };
try { const s = JSON.parse(localStorage.getItem('sway-site') || 'null'); if (s) { st = { ...DEF, ...s }; if (s.view) { delete st.view; delete st.cat; st.fsize = DEF.fsize; } } } catch (e) {}
const save = () => { try { localStorage.setItem('sway-site', JSON.stringify(st)); } catch (e) {} };

/* ---------- theme: follows the system until someone switches ---------- */
const scheme = document.querySelector('meta[name=color-scheme]'), sysDark = matchMedia('(prefers-color-scheme: dark)');
const applyTheme = () => { scheme.content = st.theme === 'auto' ? 'light dark' : st.theme; };
$('theme').onclick = () => {
  const dark = st.theme === 'auto' ? sysDark.matches : st.theme === 'dark', want = dark ? 'light' : 'dark';
  st.theme = want === (sysDark.matches ? 'dark' : 'light') ? 'auto' : want; save(); applyTheme();
};
addEventListener('storage', (e) => { if (e.key === 'sway-site' && e.newValue) try { st.theme = JSON.parse(e.newValue).theme || 'auto'; applyTheme(); } catch (er) {} });

/* ---------- toast and copy ---------- */
let tT;
function toast(msg) {
  const t = $('toast'), host = document.querySelector('dialog:modal') || document.body;
  if (t.parentNode !== host) host.append(t);
  t.innerHTML = ico('check') + esc(msg); t.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('show'), 1800);
}
async function copy(text, what) {
  try { await navigator.clipboard.writeText(text); toast((what || 'Code') + ' copied'); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; (document.querySelector('dialog:modal') || document.body).append(ta); const f = document.activeElement; ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (er) {} ta.remove(); f && f.focus({ preventScroll: true }); toast(ok ? (what || 'Code') + ' copied' : 'Copy was blocked here. Select the text to copy it.'); }
}

/* ---------- code blocks ---------- */
const SOON = CFG.npm ? {} : { react: 1, vue: 1, svelte: 1, npm: 1, js: 1 };
let cbN = 0;
function CodeBox(host, key, tabs, getCode, getHint) {
  const id = 'cb' + cbN++;
  const draw = () => {
    const cur = tabs.find((t) => t[0] === st.useTab[key]) ? st.useTab[key] : tabs[0][0], was = host.querySelector('.tabs');
    host.innerHTML = `<div class="ch">${tabs.length > 1 ? `<div class="tabs" role="tablist" aria-label="Code for">${tabs.map(([k, t]) => `<button type="button" role="tab" data-t="${k}" aria-controls="${id}" tabindex="${k === cur ? 0 : -1}" aria-selected="${k === cur}">${t}${SOON[k] ? '<small>soon</small>' : ''}</button>`).join('')}</div>` : `<div class="tabs" style="padding:.8rem 1.1rem"><b>${tabs[0][1]}</b></div>`}<button type="button" class="btn line sm" data-act="copy">${ico('copy')}Copy</button></div><pre tabindex="0" id="${id}"${tabs.length > 1 ? ' role="tabpanel"' : ''} aria-label="Code"><code>${esc(getCode(cur))}</code></pre><p class="hint">${esc(getHint ? getHint(cur) : '')}</p>`;
    const tb = host.querySelector('.tabs'), sel = tb.querySelector('[aria-selected=true]');
    if (sel) { tb.scrollLeft = was ? was.scrollLeft : 0; if (sel.offsetLeft - tb.offsetLeft < tb.scrollLeft || sel.offsetLeft - tb.offsetLeft + sel.offsetWidth > tb.scrollLeft + tb.clientWidth) tb.scrollLeft = sel.offsetLeft - tb.offsetLeft - 16; }
  };
  const pick = (k) => { st.useTab[key] = k; save(); draw(); host.querySelector(`[data-t="${k}"]`).focus({ preventScroll: true }); };
  host.onclick = (e) => {
    const t = e.target.closest('[data-t]'); if (t) return pick(t.dataset.t);
    if (e.target.closest('[data-act=copy]')) { e.stopPropagation(); copy(host.querySelector('code').textContent); }
  };
  host.onkeydown = (e) => { const t = e.target.closest('[role=tab]'); if (!t || !/^Arrow(Left|Right)$/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); const all = [...host.querySelectorAll('[role=tab]')], i = all.indexOf(t); pick(all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length].dataset.t); };
  draw();
  return draw;
}
const typing = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !/^(range|checkbox|color)$/.test(document.activeElement.type);
document.addEventListener('keydown', (e) => { const f = $('q') || $('ft'); if (e.key === '/' && f && !typing() && !e.ctrlKey && !e.metaKey && !e.altKey && !document.querySelector('dialog:modal')) { e.preventDefault(); f.focus(); f.select(); } });

/* ==================== icons page ==================== */
if ($('grid')) {
/* these were sections of one page before */
const moved = () => { const to = { '#fonts': 'fonts/', '#use': 'start/' }[location.hash]; if (to) location.replace(to); };
moved();
const COLORS = ['auto', '#4b5c54', '#2b5cf0', '#0f766e', '#c2410c', '#be123c', '#7c3aed'];
const HCOLORS = ['auto', '#e4572e', '#16a34a', '#db2777', '#d97706', '#7c3aed'];
const ACCENTS = ['auto', 'off', '#e4572e', '#16a34a', '#db2777', '#d97706', '#0891b2'];
const NAMED = { '#4b5c54': 'grey', '#2b5cf0': 'blue', '#0f766e': 'teal', '#c2410c': 'rust', '#be123c': 'red', '#7c3aed': 'violet', '#e4572e': 'orange', '#16a34a': 'green', '#db2777': 'pink', '#d97706': 'amber', '#0891b2': 'cyan' };
const TINTS = ['butter', 'mint', 'sky', 'lilac', 'coral'];
const CATS = [...new Set(META.map((m) => m.category))], tint = (c) => `var(--${TINTS[CATS.indexOf(c) % TINTS.length]})`;
const byName = new Map(META.map((m) => [m.name, m]));
const wide = matchMedia('(min-width: 1000px)');
/* ---------- dropdown ---------- */
let openMenu = null;
function closeMenus(except) { if (openMenu && openMenu !== except) { openMenu.close(); } }
document.addEventListener('pointerdown', (e) => { if (openMenu && !openMenu.host.contains(e.target)) openMenu.close(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openMenu) { const m = openMenu; m.close(); m.btn.focus(); e.stopPropagation(); } }, true);
function place(btn, menu) {
  if (menu.id === 'styleMenu') return; // spans the toolbar, set in CSS
  menu.style.left = '0px'; menu.style.right = 'auto';
  const r = btn.getBoundingClientRect(), w = menu.offsetWidth, page = root.clientWidth;
  let x = 0;
  if (r.left + w > page - 12) x = page - 12 - w - r.left;
  if (r.left + x < 12) x = 12 - r.left;
  menu.style.left = x + 'px';
}
function makePop(host, btn, menu, onOpen) {
  const api = { host, btn, open() { closeMenus(api); place(btn, menu); menu.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); openMenu = api; onOpen && onOpen(); }, close() { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); if (openMenu === api) openMenu = null; }, toggle() { menu.classList.contains('open') ? api.close() : api.open(); } };
  btn.addEventListener('click', api.toggle);
  return api;
}
function Select(host, { label, items, value, onChange, align }) {
  const id = host.id + 'L';
  host.innerHTML = `<button type="button" class="sel" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}">${label ? `<span class="k">${esc(label)}</span>` : ''}<span class="v"></span>${ico('chevron-down', 'chev')}</button><div class="menu${align === 'right' ? ' right' : ''}" role="listbox" id="${id}" tabindex="-1"></div>`;
  
  const btn = host.firstChild, menu = host.lastChild;
  let cur = value;
  const opts = () => [...menu.querySelectorAll('.opt')];
  function draw() {
    menu.innerHTML = items().map((it) => it.sep ? '<div class="sep" role="separator"></div>' : `<div class="opt" role="option" tabindex="-1" data-v="${esc(it.v)}" aria-selected="${it.v === cur}">${ico('check', 'tick')}<span>${esc(it.t)}</span>${it.n != null ? `<small>${it.n}</small>` : ''}</div>`).join('');
    const sel = items().find((it) => it.v === cur); btn.querySelector('.v').textContent = sel ? (sel.short || sel.t) : '';
  }
  const pop = makePop(host, btn, menu, () => { const o = opts(), s = o.find((x) => x.getAttribute('aria-selected') === 'true') || o[0]; s && s.focus(); s && s.scrollIntoView({ block: 'nearest' }); });
  btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pop.open(); } });
  function pick(v) { cur = v; draw(); pop.close(); btn.focus(); onChange(v); }
  menu.addEventListener('click', (e) => { const o = e.target.closest('.opt'); if (o) pick(o.dataset.v); });
  let buf = '', bT;
  menu.addEventListener('keydown', (e) => {
    const o = opts(), i = o.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (o[i + 1] || o[0]).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (o[i - 1] || o[o.length - 1]).focus(); }
    else if (e.key === 'Home') { e.preventDefault(); o[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); o[o.length - 1].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (o[i]) pick(o[i].dataset.v); }
    else if (e.key === 'Tab') pop.close();
    else if (e.key.length === 1) { buf += e.key.toLowerCase(); clearTimeout(bT); bT = setTimeout(() => { buf = ''; }, 600); const m = o.find((x) => x.textContent.toLowerCase().startsWith(buf)); m && m.focus(); }
  });
  menu.addEventListener('mousemove', (e) => { const o = e.target.closest('.opt'); if (o && document.activeElement !== o) o.focus({ preventScroll: true }); });
  draw();
  return { set(v) { cur = v; draw(); }, redraw: draw };
}

/* ---------- styling ---------- */
function applyVars() {
  const v = (k, x) => root.style.setProperty(k, x), auto = st.color === 'auto';
  v('--sway-stroke', st.stroke); v('--sway-speed', 1 / st.speed);
  v('--icon', auto ? 'var(--ink)' : st.color); v('--icon-on', auto ? 'var(--deep)' : st.color);
  v('--acc', st.accent === 'auto' ? 'var(--brand)' : st.accent === 'off' ? 'currentColor' : st.accent);
  v('--acc-on', st.accent === 'auto' ? '#2b5cf0' : st.accent === 'off' ? 'currentColor' : st.accent);
  v('--fil', st.duo ? `color-mix(in srgb, ${st.accent === 'off' ? 'currentColor' : 'var(--sway-accent)'} 18%, transparent)` : 'none');
  const h = st.hcolor === 'auto' ? '#2b5cf0' : st.hcolor;
  v('--sway-hover-color', h); v('--sway-hover-fill', st.duo ? `color-mix(in srgb, ${h} 18%, transparent)` : 'none');
  $('grid').style.setProperty('--sway-size', st.size + 'px');
  $('reset').hidden = STYLE.every((k) => st[k] === DEF[k]);
}
function swatches(id, list, key, label) {
  $(id).innerHTML = list.map((c) => c === 'auto' ? `<button type="button" class="auto" data-c="auto" aria-label="${label}: automatic" title="Automatic"></button>`
    : c === 'off' ? `<button type="button" class="off" data-c="off" aria-label="${label}: off, one colour" title="One colour"></button>`
    : `<button type="button" data-c="${c}" style="background:${c}" aria-label="${label}: ${NAMED[c]}" title="${NAMED[c]}"></button>`).join('')
    + `<label title="Any colour">${ico('pipette')}<input type="color" aria-label="${label}: pick any" value="${/^#/.test(st[key]) ? st[key] : '#2b5cf0'}"></label>`;
}
const MOTIONS = [['hover', 'Hover', 'Moves when you point at it or focus it'], ['loop', 'Loop', 'Plays on repeat'], ['off', 'Off', 'Stays still']];
const HOVERS = [['motion', 'Move', 'Moves, no colour change'], ['color', 'Colour', 'Changes colour, no motion'], ['both', 'Both', 'Moves and changes colour'], ['none', 'None', 'Nothing happens']];
const seg = (list, attr) => list.map(([v, t, d]) => `<button type="button" data-${attr}="${v}"${d ? ` title="${d}"` : ''}>${t}</button>`).join('');
const RANGES = [['stroke', 'oStroke', ''], ['round', 'oRound', ''], ['speed', 'oSpeed', '×']];
/* Only marks what is chosen, so the control in use keeps its focus. */
function syncStyle() {
  for (const [k, o, u] of RANGES) { $(k).value = st[k]; $(o).textContent = st[k].toFixed(1) + u; }
  $('duo').checked = st.duo;
  for (const [attr, key] of [['z', 'size'], ['m', 'motion'], ['h', 'hover']]) document.querySelectorAll(`[data-${attr}]`).forEach((b) => b.setAttribute('aria-pressed', b.dataset[attr] === String(st[key])));
  for (const [id, key] of [['swColor', 'color'], ['swAcc', 'accent'], ['swHover', 'hcolor']]) $(id).querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === st[key]));
  $('hcRow').hidden = !/color|both/.test(st.hover);
}
$('sizeSeg').innerHTML = seg([20, 24, 28, 36, 48].map((z) => [z, z]), 'z'); $('motionSeg').innerHTML = seg(MOTIONS, 'm'); $('hoverSeg').innerHTML = seg(HOVERS, 'h');
swatches('swColor', COLORS, 'color', 'Colour'); swatches('swAcc', ACCENTS, 'accent', 'Accent'); swatches('swHover', HCOLORS, 'hcolor', 'Hover colour');
makePop($('styleHost'), $('styleBtn'), $('styleMenu'));
/* One set of controls: in the rail on wide screens, in the Style menu on small ones. */
const seat = () => { closeMenus(); $(wide.matches ? 'railStyle' : 'styleMenu').append($('stylePanel')); };
seat();

/* ---------- the shelf ---------- */
const opts = () => ({ roundness: st.round, motion: st.motion, hover: st.hover });
let q = '', cat = 'All', shown = [], cur = null;
const rank = (m, words) => { let r = 0; for (const w of words) { const parts = m.name.split('-'); r += m.name === w ? 0 : parts[0] === w ? 1 : parts.includes(w) ? 2 : m.name.startsWith(w) ? 3 : m.name.includes(w) ? 4 : m.tags.includes(w) ? 5 : m.tags.some((t) => t.startsWith(w)) ? 6 : (m.keywords || []).some((t) => t.startsWith(w)) ? 7 : m.category.toLowerCase().startsWith(w) ? 8 : 1e6; } return r; };
const wordsOf = () => q.toLowerCase().trim().split(/[\s-]+/).filter(Boolean);
function filtered(c) {
  const words = wordsOf(), pool = c === 'All' ? META : META.filter((m) => m.category === c);
  return words.length ? pool.map((m) => [rank(m, words), m]).filter((x) => x[0] < 1e6).sort((a, b) => a[0] - b[0]).map((x) => x[1]) : pool;
}
const tile = (m) => `<button type="button" class="tile sway-hover" data-n="${m.name}" tabindex="-1"${m.name === cur ? ' aria-current="true"' : ''} aria-label="${m.name}">${L.svg(m.name, opts())}<span>${m.name.replace(/-/g, '-<wbr>')}</span></button>`;
const block = (c, list, head) => `<section class="cat" style="--c:${tint(c)}">${head}<div class="tiles">${list.map(tile).join('')}</div></section>`;
function renderGrid() {
  shown = filtered(cat); $('qc').remove();
  $('count').textContent = shown.length === META.length ? `${META.length} icons` : `${shown.length} of ${META.length}`;
  const g = $('grid');
  if (!shown.length) g.innerHTML = `<div class="empty"><p>${cat !== 'All' && filtered('All').length ? `Nothing in ${esc(cat)} matches “${esc(q)}”.</p><button type="button" class="btn" data-allcats>Search every category</button>` : `Nothing matches “${esc(q)}” yet. Try a shorter word, like “arrow” or “file”.</p>`}</div>`;
  else if (q.trim()) g.innerHTML = brandNote(shown) + block(cat === 'All' ? shown[0].category : cat, shown, '<h2 class="vh">Results</h2>');
  else g.innerHTML = (cat === 'All' ? CATS : [cat]).map((c) => { const l = shown.filter((m) => m.category === c); return block(c, l, `<h2>${esc(c)}<small>${l.length}</small></h2>`); }).join('');
  g.append(qc); qc.classList.remove('show');
  const first = g.querySelector('.tile'); if (first) first.tabIndex = 0;
  guessHeights();
}
/* Off-screen categories are not laid out until needed; this keeps the scrollbar honest meanwhile. */
function guessHeights() {
  const t = $('grid').querySelector('.tiles'); if (!t) return;
  const n = columns(t), h = t.firstChild.offsetHeight;
  $('grid').querySelectorAll('.cat').forEach((c) => c.style.setProperty('--h', Math.ceil(c.querySelectorAll('.tile').length / n) * h + 90 + 'px'));
}
const columns = (t) => getComputedStyle(t).gridTemplateColumns.split(' ').length;
/* A brand name finds the closest generic icons. Sway draws no company logos. */
function brandNote(list) {
  const w = wordsOf().find((w) => w.length > 2 && list.some((m) => (m.keywords || []).some((k) => k.startsWith(w))) && !META.some((m) => m.name.includes(w) || m.tags.some((t) => t.startsWith(w))));
  return w ? `<p class="bnote">Sway draws no company logos, so these are the closest generic icons for “${esc(w)}”. For the real logo, use a dedicated brand icon set alongside Sway and follow that company's brand rules.</p>` : '';
}
const FACE = { Arrows: 'arrow-up-right', Actions: 'settings', Layout: 'layout-dashboard', Text: 'type', Files: 'folder-open', Communication: 'send', Notifications: 'bell-ring', Media: 'headphones', Devices: 'laptop', Connectivity: 'wifi', Development: 'terminal', AI: 'sparkles', Security: 'fingerprint', People: 'smile', Time: 'alarm-clock', Commerce: 'shopping-bag', Charts: 'bar-chart', Weather: 'cloud-rain', Maps: 'compass', Transport: 'rocket', 'Home & objects': 'lamp', Health: 'heart-pulse', Nature: 'sprout', Shapes: 'shapes', Design: 'palette', Tools: 'hammer', Math: 'calculator', 'Play & learn': 'joystick', 'Film & entertainment': 'popcorn' };
$('cats').innerHTML = '<h2>Categories</h2>' + ['All', ...CATS].map((c) => `<button type="button" class="sway-hover" data-cat="${esc(c)}"${c === 'All' ? '' : ` style="--c:${tint(c)}"`}>${L.svg(c === 'All' ? 'grid' : byName.has(FACE[c]) ? FACE[c] : META.find((m) => m.category === c).name)}${c === 'All' ? 'All' : esc(c)}<small>${c === 'All' ? META.length : META.filter((m) => m.category === c).length}</small></button>`).join('');
const catSel = Select($('catDD'), { label: '', items: () => [{ v: 'All', t: 'All categories', short: 'All', n: META.length }, { sep: 1 }, ...CATS.map((c) => ({ v: c, t: c, n: META.filter((m) => m.category === c).length }))], value: cat, onChange: (v) => setCat(v) });
$('catDD').querySelector('.sel').setAttribute('aria-label', 'Category');
const markCat = () => $('cats').querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat));
const toTop = (always) => { const y = $('shelf').offsetTop - document.querySelector('.bar').offsetHeight; if (always || scrollY > y) scrollTo({ top: y, behavior: always && !reduced.matches ? 'smooth' : 'instant' }); };
function setCat(c) { cat = c; catSel.set(c); markCat(); renderGrid(); toTop(); address(); }
$('cats').onclick = (e) => { const b = e.target.closest('[data-cat]'); if (b) setCat(b.dataset.cat); };
$('toShelf').onclick = (e) => { e.preventDefault(); toTop(true); $('q').focus({ preventScroll: true }); };

/* The address always describes what is on screen, so it can be shared: ?q=arrow&c=Maps#rocket */
let aT;
function address() {
  clearTimeout(aT); aT = setTimeout(() => {
    const p = new URLSearchParams(); if (q.trim()) p.set('q', q.trim()); if (cat !== 'All') p.set('c', cat);
    try { history.replaceState(null, '', location.pathname + (p.size ? '?' + p : '') + (cur ? '#' + cur : '')); } catch (e) {}
  }, 250);
}
let qT;
$('q').addEventListener('input', () => { q = $('q').value; $('clr').hidden = !q; $('kbd').hidden = !!q; clearTimeout(qT); qT = setTimeout(() => { renderGrid(); toTop(); address(); }, 60); });
$('q').addEventListener('keydown', (e) => { if (e.key === 'Escape' && q) { e.preventDefault(); $('clr').click(); } else if (e.key === 'ArrowDown') { const t = $('grid').querySelector('.tile'); if (t) { e.preventDefault(); t.focus(); } } else if (e.key === 'Enter' && shown[0] && q.trim()) { clearTimeout(qT); renderGrid(); shown[0] && openIcon(shown[0].name); } });
$('clr').onclick = () => { $('q').value = ''; $('q').dispatchEvent(new Event('input')); $('q').focus(); };

/* one small copy button that follows the pointer from tile to tile */
const qc = document.createElement('button'); let on = null;
qc.type = 'button'; qc.id = 'qc'; qc.tabIndex = -1; qc.title = 'Copy SVG'; qc.setAttribute('aria-hidden', 'true'); qc.innerHTML = ico('copy'); $('grid').append(qc);
const setOn = (t) => { if (t === on) return; on && on.classList.remove('on'); on = t; if (t) { t.classList.add('on'); const a = t.getBoundingClientRect(), g = $('grid').getBoundingClientRect(); qc.style.cssText = `left:${a.right - g.left - 33}px;top:${a.top - g.top + 1}px`; } qc.classList.toggle('show', !!t); };
$('grid').addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse' || e.target.closest('#qc')) return; setOn(e.target.closest('.tile')); });
$('grid').addEventListener('pointerleave', () => setOn(null));
$('grid').addEventListener('click', (e) => {
  if (e.target.closest('#qc')) { if (on) copy(plainSvg(on.dataset.n), 'SVG'); return; }
  const b = e.target.closest('.tile'); if (b) openIcon(b.dataset.n, e.detail === 0);
  if (e.target.closest('[data-allcats]')) setCat('All');
});
/* arrow keys walk the shelf, so Tab does not have to cross 633 icons */
$('grid').addEventListener('focusin', (e) => { const t = e.target.closest('.tile'); if (!t) return; $('grid').querySelectorAll('.tile[tabindex="0"]').forEach((x) => { x.tabIndex = -1; }); t.tabIndex = 0; });
$('grid').addEventListener('keydown', (e) => {
  const t = e.target.closest('.tile'); if (!t || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'c') return copy(plainSvg(t.dataset.n), 'SVG');
  const row = t.parentNode, all = [...$('grid').querySelectorAll('.tile')], i = all.indexOf(t); let to;
  if (e.key === 'ArrowRight') to = all[i + 1]; else if (e.key === 'ArrowLeft') to = all[i - 1];
  else if (e.key === 'Home') to = all[0]; else if (e.key === 'End') to = all[all.length - 1];
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    const n = columns(row), k = [...row.children].indexOf(t), len = row.children.length, down = e.key === 'ArrowDown', rows = [...$('grid').querySelectorAll('.tiles')], next = rows[rows.indexOf(row) + (down ? 1 : -1)];
    if (down) to = row.children[k + n] || (Math.floor(k / n) < Math.floor((len - 1) / n) ? row.children[len - 1] : next && next.children[Math.min(k % n, next.children.length - 1)]);
    else to = row.children[k - n] || (next && next.children[Math.min(Math.floor((next.children.length - 1) / n) * n + k % n, next.children.length - 1)]);
  } else return;
  e.preventDefault(); if (to) { to.focus(); }
});

/* ---------- style events ---------- */
const restyle = (redraw) => { save(); syncStyle(); applyVars(); if (redraw) redrawIcons(); if (cur) drawCode(); };
/* New shapes or classes: swap the drawings in place, so nothing scrolls or loses focus. */
function redrawIcons() { $('grid').querySelectorAll('.tile').forEach((t) => { t.firstChild.outerHTML = L.svg(t.dataset.n, opts()); }); if (cur) drawStage(); }
for (const [k] of RANGES) { let raf; $(k).addEventListener('input', () => { st[k] = +$(k).value; cancelAnimationFrame(raf); raf = requestAnimationFrame(() => restyle(k === 'round')); }); }
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-z],[data-m],[data-h]'); if (!b) return;
  if (b.dataset.z) st.size = +b.dataset.z; else if (b.dataset.m) st.motion = b.dataset.m; else st.hover = b.dataset.h;
  restyle(!b.dataset.z);
});
$('duo').onchange = () => { st.duo = $('duo').checked; restyle(); };
for (const [id, key] of [['swColor', 'color'], ['swAcc', 'accent'], ['swHover', 'hcolor']]) {
  $(id).addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { st[key] = b.dataset.c; restyle(); } });
  $(id).addEventListener('input', (e) => { if (e.target.type === 'color') { st[key] = e.target.value; restyle(); } });
}
$('reset').onclick = () => { for (const k of STYLE) st[k] = DEF[k]; restyle(true); $('stroke').focus({ preventScroll: true }); };

/* ---------- real frames of an icon's motion ---------- */
/* Holds every part of a looping icon at one moment, p from 0 to 1. The drawing must be on screen to have motion. */
const looping = (n, o) => L.svg(n, { ...o, motion: 'loop', hover: 'none' });
function hold(svg, p) {
  const an = svg.getAnimations({ subtree: true }).filter((a) => a.animationName), len = Math.max(0, ...an.map((a) => { const t = a.effect.getTiming(); return (t.delay || 0) + (+t.duration || 0); }));
  an.forEach((a) => { a.pause(); a.currentTime = p * len; });
  return an.length;
}

/* ---------- the code each icon gives you ---------- */
const cssText = [...document.styleSheets].map((s) => { try { return [...s.cssRules].map((r) => r.cssText.replace(/\s*\n\s*/g, ' ')).join('\n'); } catch (e) { return ''; } }).join('\n');
const hex = (v, fb) => /^#/.test(v) ? v : fb;
function colourStyle(n) {
  const r = [], acc = st.accent === 'off' ? null : hex(st.accent, '#2b5cf0');
  if (acc) r.push(`.sway-${n} .sw-acc{color:${acc}}.sway-${n} .sway-dot.sw-acc{fill:${acc}}`);
  if (st.duo) r.push(`.sway-${n} .sw-f{fill:${acc || hex(st.color, '#1d1d1f')}2e}`);
  return r.join('');
}
const hoverHex = () => /color|both/.test(st.hover) && /^#/.test(st.hcolor) ? st.hcolor : '';
function plainSvg(n, extra) {
  let s = L.svg(n, { roundness: st.round, stroke: st.stroke, size: 24, color: /^#/.test(st.color) ? st.color : undefined, motion: st.motion, hover: st.hover, hoverColor: hoverHex() || undefined });
  const style = colourStyle(n) + (extra || '');
  return style ? s.replace(/^(<svg[^>]*>)/, `$1<style>${style}</style>`) : s;
}
/* Turns a sway.css rule into one for a standalone file: drops the trigger groups after .sway-NAME. */
function standalone(l, n, rep) {
  const k = l.search(new RegExp('\\.sway-' + n + '(?![\\w-])')) + n.length + 6; let i = k;
  while (l[i] === ':') { const p = l.indexOf('(', i); if (p < 0) break; let d = 0, j = p; for (; j < l.length; j++) { if (l[j] === '(') d++; else if (l[j] === ')' && !--d) break; } i = j + 1; }
  return l.slice(0, k) + rep + l.slice(i);
}
function animSvg(n) {
  const hc = /color|both/.test(st.hover), moving = st.motion === 'loop' || (st.motion === 'hover' && /motion|both/.test(st.hover));
  const colour = hc ? `.sway-${n}{transition:color .2s ease}.sway-${n}:hover{color:${hex(st.hcolor, '#2b5cf0')}!important}` : '';
  if (!moving) return plainSvg(n, colour);
  const loop = st.motion === 'loop', own0 = new RegExp('\\.sway-' + n + '(?![\\w-])');
  const lines = cssText.split('\n').map((l) => l.startsWith('@media (prefers-reduced-motion: no-preference)') ? l.slice(l.indexOf('{') + 1, l.lastIndexOf('}')).trim() : l);
  const rules = lines.filter((l) => own0.test(l) && !l.startsWith('@') && (loop || !/:is\(\.sway-loop,/.test(l)));
  const own = rules.map((l) => standalone(l, n, loop ? '' : ':hover')).concat(loop ? [`.sway-${n} *{animation-iteration-count:infinite!important}`] : []);
  const used = new Set(own.join(' ').match(/sway-[a-z0-9-]+(?= calc)/g) || []);
  const kf = cssText.split('\n').filter((l) => { const m = l.match(/^@keyframes (sway-[a-z0-9-]+)/); return m && used.has(m[1]); });
  const base = `.sway-${n}{--sway-ease:cubic-bezier(.33,1,.68,1);--sway-spring:cubic-bezier(.34,1.56,.64,1)}.sway-${n} *{transform-box:view-box;transform-origin:12px 12px;transition:transform .45s var(--sway-spring)}.sway-${n} [transform]{transform-origin:0 0}@media (prefers-reduced-motion:reduce){.sway-${n} *{animation:none!important}}`;
  return plainSvg(n, base + own.join('') + kf.join('') + colour);
}
const ICON_TABS = [['html', 'HTML'], ['wc', 'Web component'], ['svg', 'SVG'], ['anim', 'Animated SVG'], ['url', 'File'], ['react', 'React'], ['vue', 'Vue'], ['svelte', 'Svelte']];
function iconCode(n, t) {
  const r = st.round, s = st.stroke, P = pascal(n), sz = st.size, mo = st.motion, M = mo === 'hover' ? '' : mo, H = st.hover === 'motion' ? '' : st.hover, HC = hoverHex();
  const bare = mo === 'loop' && !/color|both/.test(st.hover);
  const jsx = [`size={${sz}}`, s != 1.6 ? `stroke={${s}}` : '', r != 1 ? `roundness={${r}}` : '', M ? `motion="${M}"` : '', H ? `hover="${H}"` : '', HC ? `hoverColor="${HC}"` : ''].filter(Boolean).join(' ');
  const vue = [`:size="${sz}"`, s != 1.6 ? `:stroke="${s}"` : '', r != 1 ? `:roundness="${r}"` : '', M ? `motion="${M}"` : '', H ? `hover="${H}"` : '', HC ? `hover-color="${HC}"` : ''].filter(Boolean).join(' ');
  const attrs = (p) => `${M ? ` ${p}motion="${M}"` : ''}${H ? ` ${p}hover="${H}"` : ''}${HC ? ` ${p}hover-color="${HC}"` : ''}`;
  const wrap = (open, close, inner, pad) => bare ? inner : `${open}\n${pad}${inner}\n${close}`;
  if (t === 'react') return `import 'sway-icons/sway.css';\nimport { ${P} } from 'sway-icons-react';\n\n` + wrap('<button className="sway-hover">', '</button>', `<${P} ${jsx} />`, '  ');
  if (t === 'vue') return `<script setup>\nimport 'sway-icons/sway.css';\nimport { ${P} } from 'sway-icons-vue';\n<\/script>\n\n<template>\n  ${bare ? `<${P} ${vue} />` : `<button class="sway-hover"><${P} ${vue} /></button>`}\n</template>`;
  if (t === 'svelte') return `<script>\n  import 'sway-icons/sway.css';\n  import { ${P} } from 'sway-icons-svelte';\n<\/script>\n\n` + (bare ? `<${P} ${jsx.replace(/[{}]/g, '"')} />` : `<button class="sway-hover"><${P} ${jsx.replace(/[{}]/g, '"')} /></button>`);
  if (t === 'html') return `<link rel="stylesheet" href="${CDN}/dist/sway.css">\n<script src="${CDN}/dist/sway.js" data-auto><\/script>\n\n` + wrap('<button class="sway-hover">', '</button>', `<i data-sway="${n}" data-size="${sz}"${s != 1.6 ? ` data-stroke="${s}"` : ''}${r != 1 ? ` data-roundness="${r}"` : ''}${attrs('data-')}></i>`, '  ');
  if (t === 'wc') return `<link rel="stylesheet" href="${CDN}/dist/sway.css">\n<script src="${CDN}/dist/sway.js" data-auto><\/script>\n\n<sway-icon name="${n}" size="${sz}"${s != 1.6 ? ` stroke="${s}"` : ''}${r != 1 ? ` roundness="${r}"` : ''}${attrs('')}></sway-icon>`;
  if (t === 'svg') return plainSvg(n);
  if (t === 'anim') return animSvg(n);
  const set = r <= 0.25 ? 'svg-sharp' : r >= 1.75 ? 'svg-soft' : 'svg';
  return `${CDN}/dist/${set}/${n}.svg`;
}
const MOTION_HINT = { hover: '', loop: ' With motion set to loop it plays on repeat, no hover needed.', off: ' With motion set to off it stays still, even inside a sway-hover parent.' };
const ICON_HINTS = { react: 'Every icon is a named export, so your bundle only keeps the ones you import.', vue: 'Works with Vue 3. Classes and attributes pass through to the svg.', svelte: 'Works with Svelte 4 and 5.', html: 'sway.js swaps each i tag for its SVG. Put sway-hover on the parent that should trigger the motion.', wc: 'The sway-icon element works in any framework or none.', svg: 'A still SVG with your stroke, corners and colours built in. Add sway.css and the class sway-self to make it move.', anim: 'One file that moves on hover with no stylesheet, for pages that inline their SVGs.', url: 'A plain file from the CDN. Files come in three corner sets: sharp, default and soft.' };
const HOVER_HINT = { motion: '', color: ' Hover is set to colour, so it changes colour and does not move.', both: ' Hover is set to both, so it moves and changes colour.', none: ' Hover is set to none, so nothing happens on hover.' };
const hintFor = (t) => (SOON[t] ? 'The npm packages are not out yet. This is how it will look when they are. ' : '') + ICON_HINTS[t] + (st.motion === 'hover' || t === 'url' ? '' : t === 'svg' ? ' The class on the svg sets its motion: sway-loop repeats and sway-still never moves.' : t === 'anim' ? (st.motion === 'loop' ? ' Set to loop, so it plays on repeat.' : ' Motion is off, so this is the still SVG.') : MOTION_HINT[st.motion]) + (t === 'url' ? '' : t === 'svg' && st.hover !== 'motion' ? ' The classes sway-hc (hover colour) and sway-calm (no hover motion) set the hover effect.' : HOVER_HINT[st.hover]);

/* ---------- icon panel ---------- */
const dock = $('dock');
function film() {
  const h = dock.querySelector('.film'); if (!h || !cur) return;
  h.hidden = false; h.innerHTML = `<span>${looping(cur, { roundness: st.round })}</span>`.repeat(6);
  h.hidden = ![...h.children].reduce((n, s, i) => n + hold(s.firstChild, [0, .18, .34, .5, .68, .86][i]), 0);
}
function drawStage() { const s = $('iStage'); if (!s) return; s.innerHTML = L.svg(cur, opts()); film(); $('iSizes').innerHTML = [16, 20, 24, 32].map((z) => `<span class="sway-hover" style="--sway-size:${z}px">${L.svg(cur, { ...opts(), size: z })}${z}</span>`).join(''); }
let drawCode = () => {};
function renderDock() {
  const m = byName.get(cur);
  $('dockIn').innerHTML = `<button type="button" class="d-stage sway-hover" id="iStage" style="--c:${tint(m.category)}" title="Play" aria-label="Play ${m.name}"></button>
  <div class="d-info">
    <div class="d-top"><div><h2 id="dName" tabindex="-1">${m.name}</h2><p>${[m.category, ...m.tags.slice(0, 4)].map((t, i) => i ? `<button type="button" class="tag" data-tag="${esc(t)}">${esc(t)}</button>` : esc(t)).join(', ')}</p></div>
      <div class="d-nav"><button type="button" class="ib" data-act="prev" aria-label="Previous icon" title="Previous">${ico('chevron-left')}</button><button type="button" class="ib" data-act="next" aria-label="Next icon" title="Next">${ico('chevron-right')}</button><button type="button" class="ib" data-act="close" aria-label="Close" title="Close">${ico('close')}</button></div></div>
    <div class="film" role="img" aria-label="Six moments of the ${m.name} icon’s movement"></div>
    <div class="acts"><button type="button" class="btn sm" data-act="svg">${ico('copy')}Copy SVG</button><button type="button" class="btn line sm" data-act="dl">${ico('download')}SVG</button><button type="button" class="btn line sm" data-act="png">${ico('download')}PNG</button><button type="button" class="btn line sm" data-act="link">${ico('link')}Copy link</button></div>
    <div class="sizes" id="iSizes" aria-hidden="true"></div>
    <div class="d-set"><div class="pr full"><span>Moves</span><div class="mini" role="group" aria-label="When icons move">${seg(MOTIONS, 'm')}</div></div><div class="pr full"><span>Hover</span><div class="mini" role="group" aria-label="What hover does">${seg(HOVERS, 'h')}</div></div></div>
  </div>
  <div class="d-code" id="iCode"></div>`;
  drawStage(); syncStyle();
  drawCode = CodeBox($('iCode'), 'icon2', ICON_TABS, (t) => iconCode(cur, t), hintFor);
  $('grid').querySelectorAll('.tile[aria-current]').forEach((t) => t.removeAttribute('aria-current'));
  const t = tileOf(cur); t && t.setAttribute('aria-current', 'true');
}
const tileOf = (n) => $('grid').querySelector(`.tile[data-n="${CSS.escape(n)}"]`);
function openIcon(n, keyboard) {
  closeMenus(); cur = n; const was = dock.open;
  renderDock();
  if (!was) {
    if (wide.matches) { const f = document.activeElement; dock.show(); root.style.setProperty('--dock', dock.offsetHeight + 'px'); if (!keyboard && f && f !== document.body) f.focus({ preventScroll: true }); else $('dName').focus({ preventScroll: true }); }
    else { dock.showModal(); dock.scrollTop = 0; $('dName').focus({ preventScroll: true }); }
  } else if (keyboard) $('dName').focus({ preventScroll: true });
  film();
  if (wide.matches) bring(n, 4);
  setTimeout(() => $('iStage') && st.motion !== 'off' && L.play($('iStage')), 220);
  address();
}
/* Categories off screen only have an estimated height, so a far jump can land short: look again until it is right. */
function bring(n, tries) {
  const t = n === cur && tileOf(n); if (!t) return;
  const r = t.getBoundingClientRect(), top = document.querySelector('.tools').getBoundingClientRect().bottom, end = innerHeight - (dock.open ? dock.offsetHeight : 0);
  if (r.top >= Math.min(top, end - r.height) - 1 && r.bottom <= end + 1) return;
  const near = Math.abs(r.top - top) < innerHeight && !reduced.matches;
  t.scrollIntoView({ block: near ? 'nearest' : 'center', behavior: near ? 'smooth' : 'instant' });
  if (tries) setTimeout(() => bring(n, tries - 1), near ? 450 : 60);
}
function step(d) { const i = shown.findIndex((m) => m.name === cur), to = shown[(i + d + shown.length) % shown.length]; if (!to) return; const act = document.activeElement.closest('[data-act]'); openIcon(to.name); if (act) dock.querySelector(`[data-act=${act.dataset.act}]`).focus({ preventScroll: true }); }
dock.addEventListener('close', () => { const n = cur, t = n && tileOf(n); cur = null; root.style.removeProperty('--dock'); if (t) { t.removeAttribute('aria-current'); if (document.activeElement === document.body || dock.contains(document.activeElement)) t.focus({ preventScroll: true }); } address(); });
document.addEventListener('keydown', (e) => {
  if (!dock.open || e.defaultPrevented) return;
  if (e.key === 'Escape' && !dock.matches(':modal')) { e.preventDefault(); const back = dock.contains(document.activeElement) && tileOf(cur); dock.close(); back && back.focus({ preventScroll: true }); }
  else if (/^Arrow(Left|Right)$/.test(e.key) && dock.contains(document.activeElement) && !/^(PRE|INPUT)$/.test(document.activeElement.tagName)) { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); }
});
const saveAs = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast(name + ' saved'); };
async function png(n) {
  const img = new Image(), c = document.createElement('canvas'); c.width = c.height = 512;
  img.src = 'data:image/svg+xml,' + encodeURIComponent(plainSvg(n).replace(/width="\d+" height="\d+"/, 'width="512" height="512"')); await img.decode();
  c.getContext('2d').drawImage(img, 0, 0, 512, 512); c.toBlob((b) => saveAs(b, n + '.png'));
}
dock.addEventListener('click', (e) => {
  if (e.target === dock) return dock.close();
  const act = (e.target.closest('[data-act]') || { dataset: {} }).dataset.act, tag = e.target.closest('[data-tag]');
  if (act === 'close') dock.close(); else if (act === 'prev') step(-1); else if (act === 'next') step(1);
  else if (act === 'svg') copy(plainSvg(cur), 'SVG');
  else if (act === 'link') copy(location.origin + location.pathname + '#' + cur, 'Link');
  else if (act === 'dl') saveAs(new Blob([plainSvg(cur)], { type: 'image/svg+xml' }), cur + '.svg');
  else if (act === 'png') png(cur).catch(() => toast('This browser could not make the PNG'));
  else if (e.target.closest('#iStage')) { L.play($('iStage')); $('iSizes').querySelectorAll('span').forEach((s) => L.play(s)); }
  if (tag) { dock.matches(':modal') && dock.close(); $('q').value = tag.dataset.tag; cat = 'All'; catSel.set('All'); markCat(); $('q').dispatchEvent(new Event('input')); }
});
wide.addEventListener('change', () => { if (dock.open) dock.close(); seat(); guessHeights(); });
let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(guessHeights, 150); });
addEventListener('hashchange', () => { moved(); const n = location.hash.slice(1); if (byName.has(n) && n !== cur) openIcon(n); });

/* ---------- the opening: icons take turns, each showing where it is about to go ---------- */
const stars = [...$('parade').children]; let turn = 0;
const GHOSTS = { rocket: [.14, .24], 'bell-ring': [.13, .28] };
function ghosts() {
  for (const b of stars) {
    b.querySelectorAll('.ghost').forEach((g) => g.remove());
    for (const p of GHOSTS[b.dataset.n] || [.2, .42]) { b.insertAdjacentHTML('afterbegin', looping(b.dataset.n)); const s = b.firstChild; s.classList.add('ghost'); if (!hold(s, p)) s.remove(); }
  }
}
const playStar = (b) => L.play(b.querySelector('svg:not(.ghost)'));
$('parade').onclick = (e) => { const b = e.target.closest('[data-n]'); if (b) openIcon(b.dataset.n, e.detail === 0); };
let seen = true; new IntersectionObserver((x) => { seen = x[0].isIntersecting; }).observe($('parade'));
setInterval(() => { if (document.hidden || !seen || st.still || reduced.matches || $('parade').matches(':hover')) return; playStar(stars[turn++ % stars.length]); }, 1100);
const markStill = () => { $('still').setAttribute('aria-pressed', st.still); $('still').innerHTML = st.still ? ico('play') + '<b>Play</b>' : ico('pause') + '<b>Pause</b>'; $('still').removeAttribute('aria-pressed'); };
$('still').onclick = () => { st.still = !st.still; save(); markStill(); };

/* ---------- start ---------- */
{ const p = new URLSearchParams(location.search), c = p.get('c'); q = p.get('q') || ''; if (CATS.includes(c)) { cat = c; catSel.set(c); } $('q').value = q; $('clr').hidden = !q; $('kbd').hidden = !!q; }
markCat(); markStill(); syncStyle(); applyVars(); renderGrid(); ghosts();
reduced.addEventListener('change', () => { ghosts(); if (cur) drawStage(); });
if (byName.has(location.hash.slice(1))) openIcon(location.hash.slice(1));
}

/* ==================== typefaces page ==================== */
if ($('faces')) {
const FONTS = CFG.fonts, W = (f) => f.weights.includes(st.fw) ? st.fw : 400;
const FONT_TABS = [['link', 'Link tag'], ['import', '@import'], ['css', 'CSS'], ['face', '@font-face'], ['npm', 'npm']];
function fontCode(f, t) {
  const w = W(f);
  if (t === 'link') return `<link rel="stylesheet" href="${CDN}/packages/fonts/${f.id}.css">\n\n<style>\n  body { font-family: ${f.stack}; font-weight: ${w}; }\n</style>`;
  if (t === 'import') return `@import url("${CDN}/packages/fonts/${f.id}.css");\n\nbody { font-family: ${f.stack}; font-weight: ${w}; }`;
  if (t === 'npm') return `npm i sway-fonts\n\n// in your app's entry file\nimport 'sway-fonts/${f.id}.css';`;
  if (t === 'css') return `font-family: ${f.stack};\nfont-weight: ${w};`;
  return f.weights.map((x) => `@font-face {\n  font-family: "${f.name}";\n  src: url("${CDN}/packages/fonts/woff2/${f.file}-${x === 700 ? 'Bold' : 'Regular'}.woff2") format("woff2");\n  font-weight: ${x};\n  font-display: swap;\n}`).join('\n');
}
const FONT_HINTS = { link: 'Paste the link in your head. It loads only this family.', import: 'Put this at the top of your stylesheet.', npm: CFG.npm ? 'Bundlers pick up the font files from the package.' : 'The npm package is not out yet. This is how it will look when it is.', css: 'Use this once the family is loaded.', face: 'For self-hosting, or to load just the weights you use.' };
const KNOWN = new Set([...CFG.glyphs, ' ']), faces = [...document.querySelectorAll('.face')];
function draw() {
  const t = st.ftext.trim(), odd = t && [...t].some((c) => !KNOWN.has(c));
  $('ftClr').hidden = !st.ftext; $('oFs').textContent = st.fsize + ' px'; $('fsize').value = st.fsize;
  document.querySelectorAll('#fw button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.w === st.fw));
  faces.forEach((el, i) => {
    const f = FONTS[i]; el.style.setProperty('--fs', st.fsize + 'px'); el.style.setProperty('--w', W(f));
    el.querySelector('.sample').textContent = t || f.sample;
    const m = el.querySelector('.miss'); m.textContent = [odd ? 'Some of these characters are not in the typeface yet, so your device fills them in.' : '', f.weights.includes(st.fw) ? '' : 'This one has a single weight.'].filter(Boolean).join(' '); m.hidden = !m.textContent;
    f.draw && f.draw();
  });
}
$('ft').value = st.ftext;
$('ft').oninput = () => { st.ftext = $('ft').value; save(); draw(); };
$('ftClr').onclick = () => { $('ft').value = ''; $('ft').oninput(); $('ft').focus(); };
$('fsize').oninput = () => { st.fsize = +$('fsize').value; save(); draw(); };
$('fw').onclick = (e) => { const b = e.target.closest('[data-w]'); if (b) { st.fw = +b.dataset.w; save(); draw(); } };
faces.forEach((el, i) => {
  const f = FONTS[i], big = el.querySelector('.glyphs>b');
  f.draw = CodeBox(el.querySelector('.code'), 'font2', FONT_TABS, (t) => fontCode(f, t), (t) => FONT_HINTS[t]);
  el.querySelector('.glyphs ul').onpointerover = (e) => { if (e.target.tagName === 'LI') big.textContent = e.target.textContent; };
  el.querySelector('[data-css]').onclick = () => copy(`font-family: ${f.stack};`, 'CSS');
});
draw();
}


/* ---------- code on the get started page ---------- */
const GUIDE = {
  cdn: [[['html', 'HTML']], () => `<link rel="stylesheet" href="${CDN}/dist/sway.css">\n<script src="${CDN}/dist/sway.js" data-auto><\/script>\n\n<button class="sway-hover">\n  <i data-sway="bell-ring"></i> Notifications\n</button>\n\n<sway-icon name="rocket" size="28"></sway-icon>`],
  motion: [[['html', 'HTML'], ['css', 'CSS']], (t) => t === 'html' ? `<!-- hover (default) -->\n<button class="sway-hover"><i data-sway="bell-ring"></i> Alerts</button>\n\n<!-- loop: repeats, no hover needed -->\n<i data-sway="loader" data-motion="loop"></i>\n<sway-icon name="radio-tower" motion="loop"></sway-icon>\n\n<!-- off: stays still -->\n<button class="sway-hover"><i data-sway="heart" data-motion="off"></i> Like</button>` : `/* slow a loop down: 2 means half speed */\n.sway-loop { --sway-speed: 2; }\n\n/* on a plain SVG, add the class yourself:\n   sway-loop repeats, sway-still never moves */`],
  hover: [[['html', 'HTML'], ['css', 'CSS']], (t) => t === 'html' ? `<!-- colour only -->\n<button class="sway-hover">\n  <i data-sway="heart" data-hover="color" data-hover-color="#c2255c"></i> Like\n</button>\n\n<!-- motion and colour, with a slower fade -->\n<sway-icon name="bell" hover="both" hover-color="#2b5cf0" transition="300"></sway-icon>\n\n<!-- nothing -->\n<i data-sway="settings" data-hover="none"></i>` : `/* for icons with the class sway-hc, or inside a parent with it */\n.nav {\n  --sway-hover-color: #2b5cf0;\n  --sway-hover-accent: #f5a524;\n  --sway-hover-fill: #2b5cf022;\n  --sway-transition: .3s ease;\n}`],
  sprite: [[['img', 'One file'], ['sprite', 'Sprite']], (t) => t === 'img' ? `<img src="${CDN}/dist/svg/heart.svg" width="24" height="24" alt="">\n\n<!-- sharp or soft corners -->\n<img src="${CDN}/dist/svg-sharp/heart.svg" width="24" height="24" alt="">\n<img src="${CDN}/dist/svg-soft/heart.svg" width="24" height="24" alt="">` : `<!-- save sprite.svg beside your page; browsers block sprites from other sites -->\n<!-- ${CDN}/dist/sprite.svg -->\n<svg width="24" height="24"><use href="sprite.svg#sway-heart"/></svg>`],
  fonts: [[['one', 'One family'], ['all', 'All four']], (t) => t === 'one' ? `<link rel="stylesheet" href="${CDN}/packages/fonts/kiln-sans.css">\n\n<style>\n  body { font-family: "Kiln Sans", system-ui, sans-serif; }\n</style>` : `<link rel="stylesheet" href="${CDN}/packages/fonts/fonts.css">\n\n/* then any of */\nfont-family: "Kiln Sans", system-ui, sans-serif;\nfont-family: "Plumb Grotesk", system-ui, sans-serif;\nfont-family: "Vellum Serif", Georgia, serif;\nfont-family: "Margin Hand", cursive;`],
  npm: [[['react', 'React'], ['vue', 'Vue'], ['svelte', 'Svelte'], ['js', 'JavaScript']], (t) => ({ react: `npm i sway-icons sway-icons-react\n\nimport 'sway-icons/sway.css';\nimport { BellRing } from 'sway-icons-react';\n\n<button className="sway-hover">\n  <BellRing size={20} stroke={1.8} roundness={1.5} />\n</button>`, vue: `npm i sway-icons sway-icons-vue\n\nimport 'sway-icons/sway.css';\nimport { BellRing } from 'sway-icons-vue';\n\n<BellRing :size="20" class="sway-self" />`, svelte: `npm i sway-icons sway-icons-svelte\n\nimport 'sway-icons/sway.css';\nimport { BellRing } from 'sway-icons-svelte';\n\n<BellRing size={20} class="sway-self" />`, js: `npm i sway-icons\n\nimport Sway from 'sway-icons';\n\nSway.svg('search', { size: 20, stroke: 1.8, roundness: 0.4 }); // SVG string\nSway.names;            // every icon name\nSway.play(element);    // play an icon's motion once` })[t], () => CFG.npm ? '' : 'These need the npm packages, which are not out yet.'],
  ai: [[['line', 'Say this']], () => `Use Sway for the icons on this site. Read ${CFG.site}/llms.txt first.`]
};

/* ==================== get started page ==================== */
document.querySelectorAll('[data-code]').forEach((h) => {
  const [tabs, code, hint] = GUIDE[h.dataset.code];
  CodeBox(h, 'g-' + h.dataset.code, tabs, code, hint);
});
if ($('loopDemo')) $('loopDemo').onclick = () => { const s = $('loopDemo').querySelector('svg'), run = s.classList.toggle('sway-loop'); s.classList.toggle('sway-still', !run); $('loopDemo').setAttribute('aria-pressed', run); };
