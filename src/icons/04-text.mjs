import { P, R, C, L, Z, D, K, G, i, flipX, flipY } from './_h.mjs';
export const category = 'Text';
const lines = (spec, cls = 'ln') => spec.map(([x1, x2, y], k) => L(`${x1} ${y}, ${x2} ${y}`, cls + k + (k === 1 ? ' acc' : '')));
const align = (name, spec, ox) => i(`align-${name}`, `text alignment ${name} paragraph`, lines(spec), spec.map((_, k) => [`.ln${k}`, `growx ${k * .06}`]), Object.fromEntries(spec.map(([x1, x2, y], k) => [`.ln${k}`, `${ox === 'c' ? (x1 + x2) / 2 : ox === 'r' ? x2 : x1} ${y}`])));
const tline = (y, x1 = 9.5, x2 = 20) => L(`${x1} ${y}, ${x2} ${y}`);
const serif = 'M8.5 4.5c1.75 0 3.5.55 3.5 1.75 0-1.2 1.75-1.75 3.5-1.75';
export default [
  i('bold', 'strong weight format', [K('a', [Z('6.75 4.75 .3, 13.25 4.75 3.6, 13.25 12 3.6, 6.75 12 .3', '', 1), Z('6.75 12 .3, 14.25 12 3.6, 14.25 19.25 3.6, 6.75 19.25 .3', 'acc', 1)])], [['.a', 'jelly']]),
  i('italic', 'slant emphasis format', [K('a', [L('10 4.75, 18 4.75'), L('6 19.25, 14 19.25'), L('14.5 4.75, 9.5 19.25', 'acc')])], [['.a', 'transform:skewX(-10deg)']]),
  i('underline', 'format text line', [L('7 4.25, 7 15.25 5, 17 15.25 5, 17 4.25', 'a', 5), L('5.5 19.75, 18.5 19.75', 'u pl acc')], [['.u', 'draw'], ['.a', 'nudgedown']]),
  i('strikethrough', 'strike delete format', [P('M16.25 6.75c-.85-1.4-2.4-2.15-4.25-2.15-2.6 0-4.5 1.4-4.5 3.45 0 1.3.75 2.3 2.2 2.95'), P('M14.75 13.75c1.3.6 2 1.55 2 2.8 0 2.1-2 3.45-4.75 3.45-2 0-3.65-.8-4.5-2.25'), L('4.5 12, 19.5 12', 's pl acc')], [['.s', 'draw']]),
  i('heading', 'title h header', [L('6 4.75, 6 19.25'), L('18 4.75, 18 19.25'), L('6 12, 18 12', 'a acc')], [['.a', 'growx']]),
  i('type', 'text font typography letter t', [K('a', [L('5 7.25, 5 4.75, 19 4.75, 19 7.25', '', .5), L('12 4.75, 12 19.25')]), L('9.25 19.25, 14.75 19.25', 'acc')], [['.a', 'nod']]),
  align('left', [[4, 20, 6], [4, 15, 10], [4, 18, 14], [4, 12, 18]], 'l'),
  align('center', [[4, 20, 6], [7.5, 16.5, 10], [5.5, 18.5, 14], [8.5, 15.5, 18]], 'c'),
  align('right', [[4, 20, 6], [9, 20, 10], [6, 20, 14], [12, 20, 18]], 'r'),
  align('justify', [[4, 20, 6], [4, 20, 10], [4, 20, 14], [4, 14, 18]], 'l'),
  i('list', 'bullets unordered items', [D(5, 6.5, 1.1, 'd0 acc'), tline(6.5), D(5, 12, 1.1, 'd1 acc'), tline(12), D(5, 17.5, 1.1, 'd2 acc'), tline(17.5)], [['.d0', 'pop'], ['.d1', 'pop .07'], ['.d2', 'pop .14']], { '.d0': '5 6.5', '.d1': '5 12', '.d2': '5 17.5' }),
  i('list-ordered', 'numbered steps items', [K('n acc', [P('M4.1 4.4 5.3 3.5v4'), P('M4.05 11c.22-.6.68-1 1.27-1 .68 0 1.18.45 1.18 1.05 0 1.05-2.45 1.75-2.45 2.95h2.55'), P('M4.1 17c.25-.32.65-.5 1.1-.5.68 0 1.17.38 1.17.93s-.5.95-1.17.95c.75 0 1.3.42 1.3 1 0 .63-.55 1.07-1.3 1.07-.52 0-.97-.2-1.25-.58')]), tline(5.5, 10.5, 20.5), tline(12, 10.5, 20.5), tline(18.5, 10.5, 20.5)], [['.n', 'nudge']]),
  i('list-checks', 'todo checklist done items', [L('3.75 6.25, 5.25 7.75, 8 4.75', 'c1 pl acc', .3), tline(6.25, 11.5), L('3.75 12.75, 5.25 14.25, 8 11.25', 'c2 pl acc', .3), tline(12.75, 11.5), C(5.75, 18.5, 1.4, 'o'), tline(18.5, 11.5)], [['.c1', 'draw'], ['.c2', 'draw .15'], ['.o', 'pop .3']], { '.o': '5.75 18.5' }),
  i('quote', 'blockquote citation testimonial', [K('a', [R(4.5, 6.25, 5.5, 5.5, 1.5), P('M10 11.75c0 3-1.6 5.25-4.5 6')]), K('b acc', [R(14, 6.25, 5.5, 5.5, 1.5), P('M19.5 11.75c0 3-1.6 5.25-4.5 6')])], [['.a', 'nod'], ['.b', 'nod .08']]),
  i('text-cursor', 'i beam caret input edit', [P(serif), G('matrix(1 0 0 -1 0 24)', [P(serif)]), L('12 6.25, 12 17.75', 'c acc')], [['.c', 'cursor inf']]),
  i('indent', 'tab increase move right', [L('4 5, 20 5'), L('11 10, 20 10'), L('11 14, 20 14'), L('4 19, 20 19'), L('4.25 9, 7.25 12, 4.25 15', 'a acc', .5)], [['.a', 'nudge']]),
  i('outdent', 'tab decrease move left', [L('4 5, 20 5'), L('11 10, 20 10'), L('11 14, 20 14'), L('4 19, 20 19'), L('7.25 9, 4.25 12, 7.25 15', 'a acc', .5)], [['.a', 'nudgel']]),
  i('pilcrow', 'paragraph mark format', [K('a', [P('M12.5 4.75v14.5M16.5 4.75v14.5'), P('M18.5 4.75H10a4 4 0 0 0 0 8h2.5', 'acc')])], [['.a', 'nod']]),
  i('wrap-text', 'line wrap return flow', [L('4 6, 20 6'), P('M4 12h12.25a3 3 0 0 1 0 6H12'), K('a acc', [L('14 15.75, 11.75 18, 14 20.25', '', .4)]), L('4 18, 8 18')], [['.a', 'nudgel']]),
  i('case-sensitive', 'aa letters font case', [L('3 18.25, 7 6.25, 11 18.25', 'A', .4), L('4.6 14, 9.4 14'), K('a acc', [C(16.75, 15.25, 3), L('19.75 11.75, 19.75 18.25')])], [['.a', 'pop']], { '.a': '16.75 15.25' }),
  i('text', 'paragraph lines content body', lines([[4, 20, 6], [4, 20, 10], [4, 20, 14], [4, 13, 18]]), [['.ln0', 'growx'], ['.ln1', 'growx .06'], ['.ln2', 'growx .12'], ['.ln3', 'growx .18']], { '.ln0': '4 6', '.ln1': '4 10', '.ln2': '4 14', '.ln3': '4 18' }),
  i('subscript', 'lower index chemistry', [L('4.5 6, 12.5 15'), L('12.5 6, 4.5 15'), K('a acc', [P('M15.75 15.5c.2-.75.8-1.2 1.55-1.2.8 0 1.45.55 1.45 1.3 0 1.1-3 2.3-3 3.6h3.1')])], [['.a', 'nudgedown']]),
  i('superscript', 'exponent power index', [L('4.5 9, 12.5 18'), L('12.5 9, 4.5 18'), K('a acc', [P('M15.75 6.5c.2-.75.8-1.2 1.55-1.2.8 0 1.45.55 1.45 1.3 0 1.1-3 2.3-3 3.6h3.1')])], [['.a', 'nudgeup']]),
];
