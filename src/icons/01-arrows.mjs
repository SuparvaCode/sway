import { P, C, L, K, i, rot, flipX, flipY } from './_h.mjs';
export const category = 'Arrows';
const dirs = [['up', 0], ['right', 90], ['down', 180], ['left', 270]];
const four = (base, tags, shapes, m, o, keep = []) => dirs.map(([d, deg]) => i(`${base}-${d}`, `${tags} ${d}`, deg ? [rot(deg, shapes)] : shapes, m, o));
const arrow = [K('a', [L('12 19, 12 5.25'), L('6.75 10.5, 12 5.25, 17.25 10.5', '', .6)])];
const diag = [K('a', [L('7 17, 17 7'), L('8.75 7, 17 7, 17 15.25', '', .6)])];
const chev = [L('6.5 14.75, 12 9.25, 17.5 14.75', 'a', .6)];
const chevs = [L('7 12.25, 12 7.25, 17 12.25', 'a', .6), L('7 17.5, 12 12.5, 17 17.5', 'b', .6)];
const toLine = [K('a', [L('12 4.25, 12 15'), L('7.5 10.5, 12 15, 16.5 10.5', '', .6)]), L('5.5 19.5, 18.5 19.5', 'acc')];
const inCircle = [C(12, 12, 8.75), K('a acc', [L('12 16.25, 12 7.75'), L('8.5 11.25, 12 7.75, 15.5 11.25', '', .5)])];
const corner = [K('a', [L('18.75 5, 18.75 13.75 4.25, 5.5 13.75'), L('9.75 9.5, 5.5 13.75, 9.75 18', '', .5)])];
const reply = [K('a', [L('18.75 19, 18.75 10.25 4.25, 5.5 10.25'), L('9.75 6, 5.5 10.25, 9.75 14.5', '', .5)])];
const undo = [K('a', [L('9.25 14.25, 4.75 9.75, 9.25 5.25', '', .5), P('M4.75 9.75h9.5a5 5 0 0 1 0 10h-2.5')])];
const rotCw = [K('r', [P('M19.75 12a7.75 7.75 0 1 1-2.27-5.48'), L('17.5 3.25, 17.5 6.5, 14.25 6.5', 'acc', .5)])];
const updown = [K('a', [L('8 19, 8 5.5'), L('4.5 9, 8 5.5, 11.5 9', '', .5)]), K('b acc', [L('16 5, 16 18.5'), L('12.5 15, 16 18.5, 19.5 15', '', .5)])];
const trend = [L('3.5 17.5, 9 12, 12.75 15.75, 20.25 8.25', 'pl', 1), L('15 8.25, 20.25 8.25, 20.25 13.5', 'acc h', .5)];
const sortBars = (lens) => lens.map((w, k) => L(`13 ${7 + k * 5}, ${13 + w} ${7 + k * 5}`, 'b' + k + (k === 2 ? ' acc' : '')));
export default [
  ...four('arrow', 'direction point', arrow, [['.a', 'flyup']]),
  ...[['up-right', 0], ['down-right', 90], ['down-left', 180], ['up-left', 270]].map(([d, deg]) => i(`arrow-${d}`, `diagonal direction ${d.replace('-', ' ')}`, deg ? [rot(deg, diag)] : diag, [['.a', 'flyur']])),
  ...four('chevron', 'caret disclosure toggle', chev, [['.a', 'transform:translateY(-1.75px)']]),
  ...four('chevrons', 'double caret skip collapse expand', chevs, [['.a', 'nudgeup'], ['.b', 'nudgeup .08']]),
  i('chevrons-up-down', 'select sort switch combobox', [L('8 9.25, 12 5.25, 16 9.25', 'a', .5), L('8 14.75, 12 18.75, 16 14.75', 'b', .5)], [['.a', 'transform:translateY(-1.25px)'], ['.b', 'transform:translateY(1.25px)']]),
  i('chevrons-left-right', 'horizontal resize code', [rot(90, [L('8 9.25, 12 5.25, 16 9.25', 'a', .5), L('8 14.75, 12 18.75, 16 14.75', 'b', .5)])], [['.a', 'transform:translateY(-1.25px)'], ['.b', 'transform:translateY(1.25px)']]),
  ...four('circle-arrow', 'circle direction button', inCircle, [['.a', 'nudgeup']]),
  ...four('arrow-to-line', 'download end bottom edge', [rot(180, toLine)], [['.a', 'nudgedown']]).map((ic, k) => ({ ...ic, s: [rot([0, 90, 180, 270][k] + 180, toLine)] })),
  i('arrow-up-down', 'swap sort vertical exchange', updown, [['.a', 'nudgeup'], ['.b', 'nudgedown']]),
  i('arrow-left-right', 'swap exchange horizontal transfer', [rot(90, updown)], [['.a', 'nudgeup'], ['.b', 'nudgedown']]),
  i('move', 'drag pan reposition four way', [L('12 3.5, 12 20.5'), L('3.5 12, 20.5 12'), L('9.5 6, 12 3.5, 14.5 6', 'h1 acc', .4), L('18 9.5, 20.5 12, 18 14.5', 'h2 acc', .4), L('9.5 18, 12 20.5, 14.5 18', 'h3 acc', .4), L('6 9.5, 3.5 12, 6 14.5', 'h4 acc', .4)], [['.h1', 'nudgeup'], ['.h2', 'nudge'], ['.h3', 'nudgedown'], ['.h4', 'nudgel']]),
  i('maximize', 'expand fullscreen enlarge corners', [L('4 9, 4 4, 9 4', 'c1', 1.5), L('15 4, 20 4, 20 9', 'c2', 1.5), L('20 15, 20 20, 15 20', 'c3', 1.5), L('9 20, 4 20, 4 15', 'c4', 1.5)], [['.c1', 'transform:translate(-1px,-1px)'], ['.c2', 'transform:translate(1px,-1px)'], ['.c3', 'transform:translate(1px,1px)'], ['.c4', 'transform:translate(-1px,1px)']]),
  i('minimize', 'shrink exit fullscreen collapse corners', [L('4 9, 9 9, 9 4', 'c1', 1.5), L('15 4, 15 9, 20 9', 'c2', 1.5), L('20 15, 15 15, 15 20', 'c3', 1.5), L('9 20, 9 15, 4 15', 'c4', 1.5)], [['.c1', 'transform:translate(1px,1px)'], ['.c2', 'transform:translate(-1px,1px)'], ['.c3', 'transform:translate(-1px,-1px)'], ['.c4', 'transform:translate(1px,-1px)']]),
  i('corner-down-left', 'enter return key', corner, [['.a', 'nudgel']]),
  i('corner-down-right', 'indent continue', [flipX(corner)], [['.a', 'nudgel']]),
  i('reply', 'respond answer corner up left', reply, [['.a', 'nudgel']]),
  i('forward', 'pass on corner up right', [flipX(reply)], [['.a', 'nudgel']]),
  i('undo', 'back revert', undo, [['.a', 'rewind']]),
  i('redo', 'forward repeat again', [flipX(undo)], [['.a', 'rewind']]),
  i('rotate-cw', 'clockwise turn reload', rotCw, [['.r', 'spin']]),
  i('rotate-ccw', 'counterclockwise turn back', [flipX(rotCw)], [['.r', 'spin']]),
  i('refresh', 'reload sync retry', [K('a', [P('M19.25 12a7.25 7.25 0 0 1-12.6 4.9'), P('M4.75 12a7.25 7.25 0 0 1 12.6-4.9'), L('17.6 3.6, 17.6 7.2, 14 7.2', 'acc', .5), L('6.4 20.4, 6.4 16.8, 10 16.8', 'acc', .5)])], [['.a', 'spin']]),
  i('repeat', 'loop again cycle', [K('a', [L('4.5 12.5, 4.5 7.5 3, 19.25 7.5'), L('16.25 4.5, 19.25 7.5, 16.25 10.5', 'acc', .5)]), K('b', [L('19.5 11.5, 19.5 16.5 3, 4.75 16.5'), L('7.75 13.5, 4.75 16.5, 7.75 19.5', 'acc', .5)])], [['.a', 'nudge'], ['.b', 'nudgel']]),
  i('shuffle', 'random mix', [K('a', [P('M3.75 7h2.5c5 0 6.5 10 11.5 10h2.5'), L('17.5 14.25, 20.25 17, 17.5 19.75', 'acc', .5)]), K('b', [P('M3.75 17h2.5c5 0 6.5-10 11.5-10h2.5'), L('17.5 4.25, 20.25 7, 17.5 9.75', 'acc', .5)])], [['.a', 'nudge'], ['.b', 'nudge .1']]),
  i('trending-up', 'growth increase chart rise', trend, [['.pl', 'draw'], ['.h', 'nudgeup .2']]),
  i('trending-down', 'decline decrease chart fall', [flipY(trend)], [['.pl', 'draw'], ['.h', 'nudgeup .2']]),
  i('sort-desc', 'sort descending order', [K('a', [L('7 4.5, 7 19'), L('3.75 15.75, 7 19, 10.25 15.75', '', .5)]), ...sortBars([7, 5, 3])], [['.a', 'nudgedown'], ['.b0', 'growx'], ['.b1', 'growx .06'], ['.b2', 'growx .12']], { '.b0': '13 7', '.b1': '13 12', '.b2': '13 17' }),
  i('sort-asc', 'sort ascending order', [K('a', [L('7 4.5, 7 19'), L('3.75 15.75, 7 19, 10.25 15.75', '', .5)]), ...sortBars([3, 5, 7])], [['.a', 'nudgedown'], ['.b0', 'growx'], ['.b1', 'growx .06'], ['.b2', 'growx .12']], { '.b0': '13 7', '.b1': '13 12', '.b2': '13 17' }),
  i('login', 'sign in enter', [L('14.25 4.25, 19.25 4.25, 19.25 19.75, 14.25 19.75', '', 2.5), K('a acc', [L('4.25 12, 13.5 12'), L('9.75 8.25, 13.5 12, 9.75 15.75', '', .5)])], [['.a', 'transform:translateX(1.75px)']]),
  i('logout', 'sign out exit leave', [L('9.75 4.25, 4.75 4.25, 4.75 19.75, 9.75 19.75', '', 2.5), K('a acc', [L('10.5 12, 19.75 12'), L('16 8.25, 19.75 12, 16 15.75', '', .5)])], [['.a', 'transform:translateX(1.75px)']]),
  i('external', 'open new tab external link', [L('10.25 6.5, 4.25 6.5, 4.25 19.75, 17.5 19.75, 17.5 13.75', '', 2.5), K('a acc', [L('14 4.25, 19.75 4.25, 19.75 10', '', .5), L('19.75 4.25, 11 13')])], [['.a', 'flyur']]),
];
