import { P, R, C, L, Z, D, K, i, rot, flipX } from './_h.mjs';
export const category = 'Layout';
const box = R(3.75, 4.5, 16.5, 15, 3);
const tiles = (x, y, w, h, cls) => R(x, y, w, h, 2, cls);
export default [
  i('grid', 'apps dashboard tiles', [tiles(4, 4, 6.75, 6.75, 'q1'), tiles(13.25, 4, 6.75, 6.75, 'q2 acc'), tiles(4, 13.25, 6.75, 6.75, 'q3'), tiles(13.25, 13.25, 6.75, 6.75, 'q4')], [['.q1', 'pop'], ['.q2', 'pop .06'], ['.q4', 'pop .12'], ['.q3', 'pop .18']], { '.q1': '7.4 7.4', '.q2': '16.6 7.4', '.q3': '7.4 16.6', '.q4': '16.6 16.6' }),
  i('grid-3x3', 'table cells matrix', [R(4, 4, 16, 16, 3), K('a acc', [L('9.33 4, 9.33 20'), L('14.67 4, 14.67 20')]), K('b', [L('4 9.33, 20 9.33'), L('4 14.67, 20 14.67')])], [['.a', 'growx'], ['.b', 'grow .08']]),
  i('layout-list', 'rows items view', [R(4, 4.5, 5.5, 5.5, 1.5, 'q1 acc'), L('12.5 6, 20 6'), L('12.5 8.5, 17 8.5', 'op'), R(4, 14, 5.5, 5.5, 1.5, 'q2'), L('12.5 15.5, 20 15.5'), L('12.5 18, 17 18', 'op')], [['.q1', 'pop'], ['.q2', 'pop .1']], { '.q1': '6.75 7.25', '.q2': '6.75 16.75' }),
  i('layout-dashboard', 'dashboard panels tiles overview', [tiles(4, 4, 7, 9, 't1'), tiles(13, 4, 7, 5, 't2 acc'), tiles(13, 11, 7, 9, 't3'), tiles(4, 15, 7, 5, 't4')], [['.t1', 'grow'], ['.t2', 'grow .06'], ['.t3', 'grow .12'], ['.t4', 'grow .18']], { '.t1': '7.5 13', '.t2': '16.5 9', '.t3': '16.5 20', '.t4': '7.5 20' }),
  i('columns', 'split two column', [box, L('12 4.5, 12 19.5', 'd acc')], [['.d', 'transform:scaleY(.7)']]),
  i('columns-3', 'three column layout', [box, L('9.25 4.5, 9.25 19.5', 'd1 acc'), L('14.75 4.5, 14.75 19.5', 'd2 acc')], [['.d1', 'transform:translateX(-1px)'], ['.d2', 'transform:translateX(1px)']]),
  i('rows', 'split horizontal two row', [box, L('3.75 12, 20.25 12', 'd acc')], [['.d', 'transform:scaleX(.7)']]),
  i('panel-left', 'sidebar layout toggle', [box, L('9.25 4.5, 9.25 19.5', 'd acc'), L('5.9 8.5, 7.1 8.5', 'c'), L('5.9 11, 7.1 11', 'c')], [['.d', 'transform:translateX(1.75px)']]),
  i('panel-right', 'sidebar inspector details', [flipX([box, L('9.25 4.5, 9.25 19.5', 'd acc'), L('5.9 8.5, 7.1 8.5', 'c'), L('5.9 11, 7.1 11', 'c')])], [['.d', 'transform:translateX(1.75px)']]),
  i('panel-top', 'header bar layout', [box, L('3.75 9.5, 20.25 9.5', 'd acc')], [['.d', 'transform:translateY(1.5px)']]),
  i('panel-bottom', 'footer console drawer', [box, L('3.75 14.5, 20.25 14.5', 'd acc')], [['.d', 'transform:translateY(-1.5px)']]),
  i('app-window', 'browser window application', [box, L('3.75 9, 20.25 9'), D(6.75, 6.75, .75, 'd1 acc'), D(9.25, 6.75, .75, 'd2'), D(11.75, 6.75, .75, 'd3')], [['.d1', 'dot'], ['.d2', 'dot .07'], ['.d3', 'dot .14']]),
  i('kanban', 'board columns tasks progress', [R(3.75, 3.75, 16.5, 16.5, 3), L('8 7.5, 8 16.5', 'k1'), L('12 7.5, 12 12', 'k2 acc'), L('16 7.5, 16 14', 'k3')], [['.k1', 'grow'], ['.k2', 'grow .07'], ['.k3', 'grow .14']], { '.k1': '8 7.5', '.k2': '12 7.5', '.k3': '16 7.5' }),
  i('table', 'spreadsheet rows data grid', [R(3.75, 4.5, 16.5, 15, 3), L('3.75 9.25, 20.25 9.25', 'h acc'), L('3.75 14.25, 20.25 14.25', 'r'), L('9.5 4.5, 9.5 19.5')], [['.h', 'growx'], ['.r', 'growx .08']]),
  i('picture-in-picture', 'pip mini player floating window', [L('20.25 10.5, 20.25 4.5, 3.75 4.5, 3.75 19.5, 10.5 19.5', '', 3), R(13, 13.25, 8, 6.25, 1.75, 'a acc')], [['.a', 'transform:translate(-1px,-1px)']]),
  i('layers', 'stack levels order', [Z('12 3.75, 20.25 8 1.25, 12 12.25, 3.75 8 1.25', 't acc', .9), L('3.9 12.25, 12 16.4, 20.1 12.25', 'm', .9), L('3.9 16.25, 12 20.4, 20.1 16.25', '', .9)], [['.t', 'transform:translateY(-1.5px)'], ['.m', 'transform:translateY(-.75px)']]),
  i('gallery', 'images grid photos album', [R(3.75, 3.75, 16.5, 11.5, 2.5, 'a'), R(3.75, 17.25, 4.5, 3, 1, 'b1 acc'), R(9.75, 17.25, 4.5, 3, 1, 'b2'), R(15.75, 17.25, 4.5, 3, 1, 'b3')], [['.b1', 'pop'], ['.b2', 'pop .07'], ['.b3', 'pop .14'], ['.a', 'nudgeup']], { '.b1': '6 18.75', '.b2': '12 18.75', '.b3': '18 18.75' }),
  i('layout-template', 'wireframe page blocks', [R(3.75, 3.75, 16.5, 6.5, 2, 'a'), R(3.75, 13, 8, 7.25, 2, 'b acc'), R(14.5, 13, 5.75, 7.25, 2, 'c')], [['.a', 'nudgeup'], ['.b', 'pop .06'], ['.c', 'pop .12']], { '.b': '7.75 16.5', '.c': '17.4 16.5' }),
  i('blocks', 'components modules add block', [L('10.5 13.5, 10.5 4, 4 4, 4 20, 20 20, 20 13.5, 4 13.5', '', 2), R(13.5, 3.75, 6.75, 6.75, 1.75, 'a acc')], [['.a', 'transform:translate(-1px,1px) rotate(-12deg)']], { '.a': '16.9 7.1' }),
  i('split', 'divide compare side by side', [R(3.75, 4.5, 16.5, 15, 3), L('12 2.75, 12 21.25', 'd acc'), L('9 12, 6.5 12', 'l'), L('15 12, 17.5 12', 'r')], [['.l', 'nudgel'], ['.r', 'nudge']]),
];
