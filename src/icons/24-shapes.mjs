import { P, R, C, L, Z, D, K, G, i, polar } from './_h.mjs';
export const category = 'Shapes';
const ngon = (n, r, rot = -90, cx = 12, cy = 12, rr = 1.2) => Array.from({ length: n }, (_, k) => { const q = polar(r, rot + k * 360 / n, cx, cy); return `${q[0]} ${q[1]} ${rr}`; }).join(', ');
export default [
  i('circle', 'round shape dot ellipse', [C(12, 12, 8.75, 'a f')], [['.a', 'pop']]),
  i('square', 'box shape rectangle stop', [R(3.75, 3.75, 16.5, 16.5, 3, 'a f')], [['.a', 'turn']]),
  i('rectangle-horizontal', 'wide rectangle shape', [R(2.75, 6.25, 18.5, 11.5, 2.5, 'a f')], [['.a', 'squish']]),
  i('triangle', 'shape delta warning', [Z(ngon(3, 9.5, -90, 12, 13.25, 1.6), 'a f', 1)], [['.a', 'turn120']], { '.a': '12 13.25' }),
  i('diamond-shape', 'rhombus shape', [Z('12 2.75 1.2, 21.25 12 1.2, 12 21.25 1.2, 2.75 12 1.2', 'a f', 1)], [['.a', 'flip']]),
  i('pentagon', 'shape five sides', [Z(ngon(5, 9, -90, 12, 12.5), 'a f', 1)], [['.a', 'turn72']], { '.a': '12 12.5' }),
  i('hexagon', 'shape six sides honeycomb', [Z(ngon(6, 9), 'a f', 1)], [['.a', 'turn']]),
  i('octagon', 'shape eight sides stop', [Z(ngon(8, 9, -67.5, 12, 12, 1), 'a f', 1)], [['.a', 'turn']]),
  i('cylinder', 'shape tube storage 3d', [['e', 12, 6, 7, 2.75], P('M5 6v12c0 1.5 3.15 2.75 7 2.75s7-1.25 7-2.75V6', 'a f'), P('M5 12c0 1.5 3.15 2.75 7 2.75s7-1.25 7-2.75', 'b acc')], [['.b', 'nudgeup']]),
  i('cube', 'box 3d package shape', [K('a', [Z('12 2.75 .6, 20 7.25 .6, 20 16.75 .6, 12 21.25 .6, 4 16.75 .6, 4 7.25 .6', 'f', 1), L('4 7.25, 12 11.75, 20 7.25', 'acc', .5), L('12 11.75, 12 21.25', 'acc')])], [['.a', 'flip']]),
  i('cone', 'shape 3d', [P('M12 3 4.75 17.5M12 3l7.25 14.5'), ['e', 12, 17.75, 7.25, 2.75, 'a acc']], [['.a', 'squish']], { '.a': '12 17.75' }),
  i('pyramid', 'shape 3d egypt', [K('a', [Z('12 3 .8, 21 17.5 .8, 13.75 21 .6, 3 17.5 .8', 'f', 1), L('12 3, 13.75 21', 'acc')])], [['.a', 'flip']]),
  i('shapes', 'geometry shape tools', [C(7.5, 7.75, 4.5, 'c'), R(12.5, 12.5, 8.5, 8.5, 1.5, 'r acc'), Z('16.75 3 .6, 21 10 .6, 12.5 10 .6', 't', 1)], [['.c', 'pop'], ['.r', 'turn .06'], ['.t', 'hop .12']], { '.c': '7.5 7.75', '.r': '16.75 16.75', '.t': '16.75 7.5' }),
  i('squircle', 'superellipse app icon shape', [P('M12 3.25c7 0 8.75 1.75 8.75 8.75S19 20.75 12 20.75 3.25 19 3.25 12 5 3.25 12 3.25z', 'a f')], [['.a', 'jelly']]),
  i('spade', 'cards suit game', [K('a', [P('M12 3c-3 3.75-7.75 6.25-7.75 10a3.75 3.75 0 0 0 6.75 2.25L9.5 20.75h5L13 15.25a3.75 3.75 0 0 0 6.75-2.25c0-3.75-4.75-6.25-7.75-10z', 'f')])], [['.a', 'pop']]),
  i('club', 'cards suit game', [K('a', [P('M12 3.5a3.75 3.75 0 0 0-2.75 6.3 3.75 3.75 0 1 0 1.75 5.7l-1.5 5.25h5L13 15.5a3.75 3.75 0 1 0 1.75-5.7A3.75 3.75 0 0 0 12 3.5z', 'f')])], [['.a', 'pop']]),
];
