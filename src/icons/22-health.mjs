import { P, R, C, L, Z, D, K, G, i } from './_h.mjs';
export const category = 'Health';
const heart = 'M12 20.25s-8.25-4.6-8.25-10.6A4.65 4.65 0 0 1 12 6.85a4.65 4.65 0 0 1 8.25 2.8c0 6-8.25 10.6-8.25 10.6z';
export default [
  i('heart-pulse', 'health cardio vitals rate', [P(heart, 'h'), L('3.5 12.5, 8.5 12.5, 10 10, 12.25 15, 14 12.5, 20.5 12.5', 'l pl acc', .4)], [['.l', 'draw'], ['.h', 'beat']], { '.h': '12 13' }),
  i('pill', 'medicine drug capsule pharmacy', [K('a', [R(3.25, 8.25, 17.5, 7.5, 3.75, 'f'), L('12 8.25, 12 15.75', 'acc')])], [['.a', 'tilt']]),
  i('pills', 'medication tablets pharmacy', [C(8, 8, 4.75, 'a'), L('4.75 11.25, 11.25 4.75', 'a acc'), C(16.75, 16.25, 3.5, 'b')], [['.a', 'turn180'], ['.b', 'pop .1']], { '.a': '8 8', '.b': '16.75 16.25' }),
  i('stethoscope', 'doctor medical checkup', [P('M5 3.25H4.25v5a5 5 0 0 0 10 0v-5H13.5'), P('M9.25 13.25v1.5a5.25 5.25 0 0 0 10.5 0V12.5', 't'), C(19.75, 10.25, 2.25, 'c acc')], [['.c', 'pulse inf']], { '.c': '19.75 10.25' }),
  i('syringe', 'injection vaccine shot medical', [K('a', [L('17.5 2.75, 21.25 6.5'), L('19.4 4.6, 15.75 8.25'), Z('14 6.5 .5, 17.5 10 .5, 8.5 19 .5, 5 15.5 .5', '', 1), L('5 19, 3 21'), L('10 12, 11.25 13.25', 'acc'), L('12.25 9.75, 13.5 11', 'acc')])], [['.a', 'nudge']]),
  i('bandage', 'plaster first aid injury', [K('a', [G('rotate(-45 12 12)', [R(2.25, 8, 19.5, 8, 4), R(8.25, 8, 7.5, 8, .5, 'acc op'), D(10.5, 10.5, .6), D(13.5, 10.5, .6), D(10.5, 13.5, .6), D(13.5, 13.5, .6)])])], [['.a', 'squish']]),
  i('hospital', 'clinic medical emergency building', [R(4.5, 6.25, 15, 14.25, 2), L('3 20.5, 21 20.5'), K('x acc', [L('12 9, 12 14'), L('9.5 11.5, 14.5 11.5')]), P('M9 6.25V3.5h6v2.75')], [['.x', 'pulse inf']], { '.x': '12 11.5' }),
  i('first-aid', 'kit emergency medical box', [R(3, 6.5, 18, 13.5, 3), P('M9 6.5V4.75h6V6.5'), K('x acc', [L('12 10, 12 16.5'), L('8.75 13.25, 15.25 13.25')])], [['.x', 'turn']], { '.x': '12 13.25' }),
  i('dna', 'genetics biology science helix', [P('M7 3c0 4.5 10 4.5 10 9s-10 4.5-10 9', 'a'), P('M17 3c0 4.5-10 4.5-10 9s10 4.5 10 9', 'b acc'), L('8.5 6, 15.5 6', 'op'), L('8.5 18, 15.5 18', 'op'), L('9.75 12, 14.25 12', 'op')], [['.a', 'flip'], ['.b', 'flip']]),
  i('accessibility-wheelchair', 'wheelchair accessible disability', [C(11, 4.25, 1.75, 'h acc'), P('M10.5 8.5v5.5h5.5l2.5 5.5 2-1'), P('M10.5 10.75h5', ''), P('M7.25 11.25a5.5 5.5 0 1 0 8 6.25', 'w')], [['.w', 'spin']], { '.w': '10.5 16.5' }),
  i('dumbbell', 'fitness gym workout exercise', [K('a', [L('8 12, 16 12'), R(4.5, 7, 3.5, 10, 1.25), R(16, 7, 3.5, 10, 1.25), L('2.75 10, 2.75 14', 'acc'), L('21.25 10, 21.25 14', 'acc')])], [['.a', 'nudgeup']]),
  i('footprints', 'steps walking tracking activity', [P('M7 14.75c-1.5 0-2.75-1.75-3-4.75-.25-3 .5-5.5 2.5-5.5s3 2.25 3 4.75c0 3-1 5.5-2.5 5.5zM5 17.5l4-.5.25 2a2 2 0 0 1-4 .5z', 'a'), P('M17 10.75c1.5 0 2.75-1.75 3-4.75.25-3-.5-5.5-2.5-5.5s-3 2.25-3 4.75c0 3 1 5.5 2.5 5.5zM19 13.5l-4-.5-.25 2a2 2 0 0 0 4 .5z', 'b acc')], [['.a', 'hop'], ['.b', 'hop .15']], { '.a': '6.75 13', '.b': '17.25 9' }),
];
