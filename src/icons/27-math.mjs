import { P, R, C, L, Z, D, K, G, i } from './_h.mjs';
export const category = 'Math';
export default [
  i('calculator', 'math numbers count finance', [R(4.5, 2.75, 15, 18.5, 2.5), R(7.5, 5.75, 9, 3.75, 1, 'sc acc'), ...[[8.5, 13], [12, 13], [15.5, 13], [8.5, 17], [12, 17]].map(([x, y], k) => D(x, y, 1, 'k' + k)), L('15.5 16, 15.5 18')], [['.sc', 'flicker'], ...[0, 1, 2, 3, 4].map((k) => [`.k${k}`, `pop ${k * .05}`])], { '.k0': '8.5 13', '.k1': '12 13', '.k2': '15.5 13', '.k3': '8.5 17', '.k4': '12 17' }),
  i('divide', 'math division operator', [L('5 12, 19 12'), D(12, 6.5, 1.4, 'a acc'), D(12, 17.5, 1.4, 'b acc')], [['.a', 'nudgeup'], ['.b', 'nudgedown']], { '.a': '12 6.5', '.b': '12 17.5' }),
  i('equal', 'math equals same', [L('5 9, 19 9', 'a'), L('5 15, 19 15', 'b acc')], [['.a', 'transform:translateY(-1.25px)'], ['.b', 'transform:translateY(1.25px)']]),
  i('equal-not', 'not equal different math', [L('5 9, 19 9'), L('5 15, 19 15'), L('16.5 4.5, 7.5 19.5', 's acc')], [['.s', 'draw']]),
  i('sigma', 'sum total math', [K('a', [L('17.5 5.75, 17.5 4.5, 6.5 4.5, 12.5 12, 6.5 19.5, 17.5 19.5, 17.5 18.25', '', .6)])], [['.a', 'pop']]),
  i('pi', 'math constant circle', [K('a', [L('5 6.5, 19 6.5'), L('9.5 6.5, 8.5 19'), P('M15 6.5v10a2.5 2.5 0 0 0 4 2', 'acc')])], [['.a', 'jelly']], { '.a': '12 19' }),
  i('infinity', 'forever loop endless', [P('M12 12c-2.25 2.75-3.75 4-5.5 4a4 4 0 0 1 0-8c1.75 0 3.25 1.25 5.5 4s3.75 4 5.5 4a4 4 0 0 0 0-8c-1.75 0-3.25 1.25-5.5 4z', 'a pl acc')], [['.a', 'draw']]),
  i('function-square', 'math formula fx', [R(3.5, 3.5, 17, 17, 3), K('a acc', [P('M13.5 7.25h-.5a2 2 0 0 0-2 2v8M8.75 11.25h5'), L('14 13, 17 17'), L('17 13, 14 17')])], [['.a', 'pop']]),
  i('radical', 'square root math', [L('3 13, 6 13, 9 20, 13 4.5, 21 4.5', 'a pl acc', .5)], [['.a', 'draw']]),
  i('plus-minus', 'math tolerance range', [L('12 3.5, 12 12.5', 'v'), L('7.5 8, 16.5 8'), L('7.5 17.5, 16.5 17.5', 'm acc')], [['.v', 'turn180'], ['.m', 'growx']], { '.v': '12 8', '.m': '12 17.5' }),
  i('percent-square', 'percentage rate math', [R(3.5, 3.5, 17, 17, 3), L('15.5 8.5, 8.5 15.5', 's'), D(9, 9, 1.25, 'a acc'), D(15, 15, 1.25, 'b acc')], [['.a', 'pop'], ['.b', 'pop .1']], { '.a': '9 9', '.b': '15 15' }),
  i('ratio', 'math proportion division', [L('5 18.5, 19 5.5', 's'), D(7.25, 8, 1.35, 'a acc'), D(16.75, 16, 1.35, 'b acc')], [['.a', 'nudgeup'], ['.b', 'nudgedown']], { '.a': '7.25 8', '.b': '16.75 16' }),
];
