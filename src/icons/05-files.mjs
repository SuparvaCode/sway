import { P, R, C, L, Z, D, K, G, i, move, scale, badge } from './_h.mjs';
export const category = 'Files';
const page = [Z('5 3.75, 14 3.75 .5, 19 8.75 .5, 19 20.25, 5 20.25', 'pg', 2.5), L('14 4, 14 8.75, 18.75 8.75', 'fd', 1.25)];
const folder = [Z('3.75 4.75, 9.75 4.75 1, 11.75 7.25 1, 20.25 7.25, 20.25 19.25, 3.75 19.25', 'fo', 2.5)];
const lens = (x, y, r = 2.5) => K('bd acc', [C(x, y, r), L(`${x + r * .72} ${y + r * .72}, ${x + r * .72 + 2.2} ${y + r * .72 + 2.2}`)]);
const lock = (x, y) => K('bd acc', [R(x - 3, y - .75, 6, 4.75, 1.25), P(`M${x - 1.75} ${y - .75}v-1.25a1.75 1.75 0 0 1 3.5 0v1.25`)]);
const arrowUp = (x, y) => K('bd acc', [L(`${x} ${y + 3.25}, ${x} ${y - 3}`), L(`${x - 2.75} ${y - .25}, ${x} ${y - 3}, ${x + 2.75} ${y - .25}`, '', .4)]);
const arrowDown = (x, y) => K('bd acc', [L(`${x} ${y - 3.25}, ${x} ${y + 3}`), L(`${x - 2.75} ${y + .25}, ${x} ${y + 3}, ${x + 2.75} ${y + .25}`, '', .4)]);
const fileMarks = {
  text: [[L('8.5 12.5, 15.5 12.5', 'bd pl acc'), L('8.5 16, 13 16', 'bd2 pl')], [['.bd', 'draw'], ['.bd2', 'draw .12']], 'document page lines doc'],
  plus: [[badge.plus(12, 14.5)], [['.bd', 'turn']], 'new add create'],
  minus: [[badge.minus(12, 14.5)], [['.bd', 'squish']], 'remove delete'],
  check: [[badge.check(12, 14.5, 'bd pl acc')], [['.bd', 'draw']], 'done approved verified'],
  x: [[badge.x(12, 14.5)], [['.bd', 'turn']], 'delete remove error'],
  code: [[K('bd acc', [L('10 12, 8 14.25, 10 16.5', '', .4), L('14 12, 16 14.25, 14 16.5', '', .4)])], [['.bd', 'jelly']], 'source script developer'],
  image: [[C(9.5, 12, 1.25, 'bd acc'), L('5 19, 10.5 14.5 1, 14 18', '', 1), L('12.75 16.75, 14.75 15 1, 19 18.25', '', 1)], [['.bd', 'rise']], 'picture photo'],
  audio: [[K('bd acc', [C(10, 17, 1.75), L('11.75 17, 11.75 11.25, 15 12.25', '', .5)])], [['.bd', 'nod']], 'sound music song'],
  video: [[Z('10 11.75, 15 14.5, 10 17.25', 'bd acc', .6)], [['.bd', 'pop']], 'movie film clip'],
  lock: [[lock(12, 14.75)], [['.bd', 'nod']], 'secure private protected'],
  search: [[lens(11.25, 13.75)], [['.bd', 'scan']], 'find lookup'],
  up: [[arrowUp(12, 14.5)], [['.bd', 'rise']], 'upload send'],
  down: [[arrowDown(12, 14.5)], [['.bd', 'drop']], 'download save'],
  chart: [[L('8.75 17.25, 8.75 14.25', 'b1 acc'), L('12 17.25, 12 11.75', 'b2 acc'), L('15.25 17.25, 15.25 13.25', 'b3 acc')], [['.b1', 'grow'], ['.b2', 'grow .07'], ['.b3', 'grow .14']], 'report stats analytics'],
  spreadsheet: [[R(8, 11.25, 8, 6.5, 1, 'bd acc'), L('8 14.5, 16 14.5'), L('12 11.25, 12 17.75')], [['.bd', 'pop']], 'table sheet csv excel'],
  archive: [[L('10.25 6.25, 11.75 6.25', 'z'), L('11.75 8.25, 13.25 8.25', 'z'), L('10.25 10.25, 11.75 10.25', 'z'), R(10, 12.75, 3.5, 4.25, 1, 'bd acc')], [['.bd', 'drop']], 'zip compressed package'],
};
const folderMarks = {
  plus: [[badge.plus(12, 13.25)], [['.bd', 'turn']], 'new add create'],
  minus: [[badge.minus(12, 13.25)], [['.bd', 'squish']], 'remove'],
  check: [[badge.check(12, 13.25, 'bd pl acc')], [['.bd', 'draw']], 'done synced'],
  x: [[badge.x(12, 13.25)], [['.bd', 'turn']], 'delete remove'],
  search: [[lens(11.25, 12.5)], [['.bd', 'scan']], 'find'],
  lock: [[lock(12, 13.5)], [['.bd', 'nod']], 'private secure'],
  up: [[arrowUp(12, 13.25)], [['.bd', 'rise']], 'upload'],
  down: [[arrowDown(12, 13.25)], [['.bd', 'drop']], 'download'],
  code: [[K('bd acc', [L('10 10.75, 8 13, 10 15.25', '', .4), L('14 10.75, 16 13, 14 15.25', '', .4)])], [['.bd', 'jelly']], 'project repo source'],
  heart: [[P('M12 16.25c-.15 0-.3-.05-.42-.13C10.3 15.3 8.75 14 8.75 12.3a1.8 1.8 0 0 1 3.25-1.08 1.8 1.8 0 0 1 3.25 1.08c0 1.7-1.55 3-2.83 3.82-.12.08-.27.13-.42.13z', 'bd acc')], [['.bd', 'beat']], 'favourite saved'],
};
export default [
  i('file', 'document page blank', page, [['.pg', 'hop']], { '.pg': '12 20.25' }),
  ...Object.entries(fileMarks).map(([k, [s, m, t]]) => i(`file-${k}`, t + ' file', [...page, ...s], m, { '.bd': '12 14.5', '.b1': '8.75 17.25', '.b2': '12 17.25', '.b3': '15.25 17.25' })),
  i('files', 'documents copies multiple stack', [L('8 6.5, 4.75 6.5, 4.75 20.75, 15.25 20.75, 15.25 19', 'b', 2), K('a', [Z('8 3.25, 15.25 3.25 .4, 19.25 7.25 .4, 19.25 16.75, 8 16.75', '', 2), L('15.25 3.5, 15.25 7.25, 19 7.25', '', 1)])], [['.a', 'transform:translate(.75px,-.75px)'], ['.b', 'transform:translate(-.75px,.75px)']]),
  i('folder', 'directory files', [K('a', [...folder, L('3.75 10.75, 20.25 10.75', 'f2 acc')])], [['.a', 'hop']], { '.a': '12 19.25' }),
  i('folder-open', 'directory browse open', [L('19.25 9.5, 19.25 7.25, 11.75 7.25 1, 9.75 4.75 1, 3.75 4.75, 3.75 19.25', '', 2.5), Z('3.75 19.25 .6, 6.5 11.25 .8, 21.75 11.25 .8, 18.75 19.25 .8', 'fl acc', 1)], [['.fl', 'transform:skewX(-6deg) translateY(-.5px)']], { '.fl': '12 19.25' }),
  ...Object.entries(folderMarks).map(([k, [s, m, t]]) => i(`folder-${k}`, t + ' folder directory', [...folder, ...s], m, { '.bd': '12 13.25' })),
  i('book', 'read library manual guide', [P('M5.25 18.25V6A2.25 2.25 0 0 1 7.5 3.75h11.25V16.5H7a1.75 1.75 0 0 0 0 3.5h11.75'), L('9 8, 15 8', 'a acc pl')], [['.a', 'draw']]),
  i('book-open', 'read docs guide learn', [K('l', [P('M12 7.25c-1.9-1.65-4.5-2.5-8.25-2.5v13c3.75 0 6.35.85 8.25 2.5')]), K('r acc', [P('M12 7.25c1.9-1.65 4.5-2.5 8.25-2.5v13c-3.75 0-6.35.85-8.25 2.5')]), L('12 7.25, 12 20.25')], [['.l', 'transform:rotate(-4deg)'], ['.r', 'transform:rotate(4deg)']], { '.l': '12 20', '.r': '12 20' }),
  i('notebook', 'memory knowledge notes journal', [P('M5.25 18.25V6A2.25 2.25 0 0 1 7.5 3.75h11.25V16.5H7a1.75 1.75 0 0 0 0 3.5h11.75'), L('14.75 3.75, 14.75 9.25, 13 8, 11.25 9.25, 11.25 3.75', 'r acc', .3)], [['.r', 'drop']]),
  i('sticky-note', 'memo note post it', [Z('4.25 4.25, 19.75 4.25, 19.75 13.5 .5, 13.5 19.75 .5, 4.25 19.75', 'a', 2.5), L('19.5 13.5, 15.25 13.5, 13.5 15.25, 13.5 19.5', 'c acc', 1.25)], [['.c', 'transform:translate(-.6px,-.6px)'], ['.a', 'transform:rotate(-2deg)']]),
  i('paperclip', 'attach attachment file', [P('M19.6 11.3l-7.7 7.7a4.9 4.9 0 0 1-6.9-6.9l8-8a3.3 3.3 0 0 1 4.6 4.6l-7.9 7.9a1.6 1.6 0 0 1-2.3-2.3l7.2-7.2', 'a')], [['.a', 'wiggle']]),
  i('library', 'books shelf collection', [L('5 4.5, 5 18.5', 'b1'), L('9 4.5, 9 18.5', 'b2'), K('b3 acc', [L('12.6 5.4, 16.3 18.5')]), L('3.75 20, 20.25 20', 'base')], [['.b1', 'nudgeup'], ['.b2', 'nudgeup .06'], ['.b3', 'tilt .12']], { '.b3': '16.3 18.5' }),
  i('newspaper', 'news article press', [P('M16.75 19.75H6.75a2.5 2.5 0 0 1-2.5-2.5V5.75a1.5 1.5 0 0 1 1.5-1.5h9.5a1.5 1.5 0 0 1 1.5 1.5v11.5a2.5 2.5 0 0 0 5 0V9.5a1.25 1.25 0 0 0-1.25-1.25h-3.75'), R(7.5, 7.25, 6, 4, 1, 'a acc'), L('7.5 14.5, 13.5 14.5', 'l1'), L('7.5 17, 11.5 17', 'l2')], [['.a', 'pop'], ['.l1', 'growx .08'], ['.l2', 'growx .14']], { '.a': '10.5 9.25', '.l1': '7.5 14.5', '.l2': '7.5 17' }),
];
