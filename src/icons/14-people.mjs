import { P, R, C, L, Z, D, K, i, badge } from './_h.mjs';
export const category = 'People';
const left = [C(9.5, 8.25, 3.5, 'h'), P('M3.25 19.75c.8-3.2 3.25-5 6.25-5s5.45 1.8 6.25 5')];
const face = C(12, 12, 8.75, 'fc');
const eyes = [D(9, 9.75, 1.05, 'e'), D(15, 9.75, 1.05, 'e')];
export default [
  i('user', 'person account profile', [C(12, 8.25, 3.75, 'h'), P('M5 19.75c.9-3.3 3.7-5.25 7-5.25s6.1 1.95 7 5.25')], [['.h', 'nod']]),
  i('users', 'people team group', [C(9.5, 8.5, 3.25), P('M3.75 19.5c.75-2.9 3-4.75 5.75-4.75s5 1.85 5.75 4.75'), K('b acc', [P('M15.5 5.35a3.25 3.25 0 0 1 0 6.3'), P('M17.25 14.9c1.6.6 2.65 2.1 3 4.6')])], [['.b', 'transform:translateX(1.25px)']]),
  i('user-plus', 'add person invite member', [...left, badge.plus(18.5, 9.5)], [['.bd', 'turn'], ['.h', 'nod']], { '.bd': '18.5 9.5' }),
  i('user-minus', 'remove person member', [...left, badge.minus(18.5, 9.5)], [['.bd', 'squish'], ['.h', 'nod']], { '.bd': '18.5 9.5' }),
  i('user-check', 'verified person approved member', [...left, badge.check(18.5, 9.5, 'bd pl acc')], [['.bd', 'draw'], ['.h', 'nod']]),
  i('user-x', 'remove block person', [...left, badge.x(18.5, 9.5)], [['.bd', 'turn'], ['.h', 'nod']], { '.bd': '18.5 9.5' }),
  i('user-circle', 'avatar account profile', [C(12, 12, 8.75), C(12, 10, 3, 'h acc'), P('M6.5 18.25c1.2-2.1 3.2-3.25 5.5-3.25s4.3 1.15 5.5 3.25')], [['.h', 'nod']]),
  i('smile', 'happy emoji face good', [face, ...eyes, P('M8.5 14a4.25 4.25 0 0 0 7 0', 'm acc')], [['.e', 'blink'], ['.m', 'jelly']], { '.e': '12 9.75', '.m': '12 15' }),
  i('frown', 'sad emoji face unhappy', [face, ...eyes, P('M8.5 16.25a4.25 4.25 0 0 1 7 0', 'm acc')], [['.e', 'blink'], ['.m', 'nudgedown']], { '.e': '12 9.75' }),
  i('meh', 'neutral emoji face ok', [face, ...eyes, L('9 15, 15 15', 'm acc')], [['.e', 'blink'], ['.m', 'squish']], { '.e': '12 9.75', '.m': '12 15' }),
  i('laugh', 'joy emoji face funny', [face, P('M8 9.75c.4-.75 1.75-.75 2.15 0M13.85 9.75c.4-.75 1.75-.75 2.15 0', 'e'), P('M8 13.25h8a4 4 0 0 1-8 0z', 'm acc')], [['.m', 'jelly'], ['.e', 'nudgeup']], { '.m': '12 15' }),
  i('wink', 'emoji face playful', [face, D(9, 9.75, 1.05), P('M13.75 9.75h2.5', 'w'), P('M8.5 14a4.25 4.25 0 0 0 7 0', 'm acc')], [['.w', 'squish'], ['.m', 'jelly']], { '.w': '15 9.75', '.m': '12 15' }),
  i('hand', 'wave hello hi palm', [P('M8 12.5V6.5a1.5 1.5 0 0 1 3 0v5M11 11.5V4.75a1.5 1.5 0 0 1 3 0v6.75M14 11.5V6.25a1.5 1.5 0 0 1 3 0V14a6.5 6.5 0 0 1-6.5 6.5h-.75a6 6 0 0 1-4.6-2.15l-2.6-3.1a1.6 1.6 0 0 1 2.3-2.2L8 14.5', 'a')], [['.a', 'swing']], { '.a': '12 20.5' }),
  i('accessibility', 'a11y person inclusive', [C(12, 12, 8.75), D(12, 7.25, 1.3, 'h acc'), L('7.25 10, 12 10.75, 16.75 10', 'ar', .5), L('12 10.75, 12 13.75'), L('9.75 18, 12 13.75, 14.25 18', 'lg', .5)], [['.ar', 'transform:translateY(-1px)'], ['.h', 'nod']]),
  i('person-standing', 'human figure stand', [C(12, 4.75, 1.75, 'h acc'), L('6 9, 12 9.75, 18 9', 'ar', .5), L('12 9.75, 12 14'), L('9 20, 12 14, 15 20', 'lg', .5)], [['.ar', 'jelly'], ['.h', 'nod']], { '.ar': '12 9.5' }),
  i('baby', 'child kid infant', [C(12, 12, 8.75, 'fc'), D(9.25, 11.5, .95, 'e'), D(14.75, 11.5, .95, 'e'), P('M10.25 15.25a2.5 2.5 0 0 0 3.5 0', 'm acc'), P('M12 3.25c-1.25 1.5-.75 3 .75 3', 'c')], [['.e', 'blink'], ['.c', 'wiggle']], { '.e': '12 11.5', '.c': '12 4.5' }),
];
