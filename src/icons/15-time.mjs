import { P, R, C, L, Z, D, K, i, badge } from './_h.mjs';
export const category = 'Time';
const cal = [R(3.75, 5.25, 16.5, 15, 3), L('3.75 9.75, 20.25 9.75'), L('8.25 3.5, 8.25 7', 'r'), L('15.75 3.5, 15.75 7', 'r')];
const calM = (mark, motion) => ({ s: [...cal, ...mark], m: [['.r', 'rise'], ...motion] });
export default [
  i('clock', 'time wait pending hour', [C(12, 12, 8.5), L('12 7.25, 12 12', 'm acc'), L('12 12, 15 14', 'h')], [['.m', 'spin'], ['.h', 'transform:rotate(30deg)']]),
  i('alarm-clock', 'wake reminder alert time', [K('a', [C(12, 13, 7.25), L('12 9.25, 12 13, 14.25 14.5', 'acc', .4), L('3.75 5.75, 6.5 3.25'), L('20.25 5.75, 17.5 3.25'), L('6.75 18.75, 5.25 20.5'), L('17.25 18.75, 18.75 20.5')])], [['.a', 'ring']], { '.a': '12 13' }),
  i('timer', 'stopwatch countdown duration', [C(12, 13.25, 7.5), L('9.75 3, 14.25 3'), L('12 3, 12 5.75'), L('18 6.25, 19.25 5', 'b'), L('12 13.25, 14.75 10.5', 'h acc')], [['.h', 'spin'], ['.b', 'nudgeup']], { '.h': '12 13.25' }),
  i('hourglass', 'wait loading sand time', [K('a', [L('6.25 3.5, 17.75 3.5'), L('6.25 20.5, 17.75 20.5'), P('M7.5 3.5v2.25c0 2 1.4 3.4 3.1 4.65L12 11.5l1.4-1.1c1.7-1.25 3.1-2.65 3.1-4.65V3.5M7.5 20.5v-2.25c0-2 1.4-3.4 3.1-4.65L12 12.5l1.4 1.1c1.7 1.25 3.1 2.65 3.1 4.65v2.25'), L('10 18.5, 14 18.5', 'acc')])], [['.a', 'flipy']]),
  i('calendar', 'date schedule day event', [...cal, D(15.25, 15.25, 1.35, 'd acc')], [['.r', 'rise'], ['.d', 'pop .1']], { '.d': '15.25 15.25' }),
  i('calendar-plus', 'add event schedule new', ...Object.values(calM([badge.plus(12, 15)], [['.bd', 'turn .05']])), { '.bd': '12 15' }),
  i('calendar-check', 'scheduled confirmed done event', ...Object.values(calM([badge.check(12, 15, 'bd pl acc')], [['.bd', 'draw .05']]))),
  i('calendar-x', 'cancel event remove', ...Object.values(calM([badge.x(12, 15)], [['.bd', 'turn .05']])), { '.bd': '12 15' }),
  i('calendar-days', 'month view dates schedule', [...cal, ...[[8, 13.5], [12, 13.5], [16, 13.5], [8, 17], [12, 17]].map(([x, y], k) => D(x, y, .9, 'd' + k + (k === 4 ? ' acc' : '')))], [['.r', 'rise'], ...[0, 1, 2, 3, 4].map((k) => [`.d${k}`, `pop ${k * .05}`])], { '.d0': '8 13.5', '.d1': '12 13.5', '.d2': '16 13.5', '.d3': '8 17', '.d4': '12 17' }),
  i('calendar-clock', 'event time deadline schedule', [L('20.25 11, 20.25 5.25, 3.75 5.25, 3.75 20.25, 10.5 20.25', '', 3), L('3.75 9.75, 13 9.75'), L('8.25 3.5, 8.25 7', 'r'), L('15.75 3.5, 15.75 7', 'r'), C(16.75, 16.75, 4.25), L('16.75 14.75, 16.75 16.75, 18.25 17.75', 'h acc', .4)], [['.h', 'spin'], ['.r', 'rise']], { '.h': '16.75 16.75' }),
];
