import { P, R, C, L, Z, D, K, i } from './_h.mjs';
export const category = 'Devices';
const batt = R(2.75, 7, 16.5, 10, 2.5);
const nub = L('21.25 10.5, 21.25 13.5');
const keyRow = (y, xs, c) => xs.map((x) => D(x, y, .75, c));
export default [
  i('monitor', 'display screen desktop computer', [K('a', [R(3, 4, 18, 12.5, 2.5), L('6.5 7.5, 9.5 7.5', 'g acc')]), L('12 16.5, 12 20'), L('8.5 20, 15.5 20')], [['.a', 'hop'], ['.g', 'growx']], { '.a': '12 16.5', '.g': '6.5 7.5' }),
  i('laptop', 'computer notebook macbook', [R(5, 4.75, 14, 10.25, 2, 's'), Z('3.5 15, 20.5 15, 21.75 18.5 .6, 2.25 18.5 .6', 'acc', 1)], [['.s', 'transform:scaleY(.9)']], { '.s': '12 15' }),
  i('smartphone', 'phone mobile cell', [K('a', [R(6.25, 2.75, 11.5, 18.5, 2.75), L('10.75 18.25, 13.25 18.25', 'acc')])], [['.a', 'shake']]),
  i('tablet', 'ipad device screen', [K('a', [R(4.25, 3, 15.5, 18, 2.5), D(12, 18, .9, 'acc')])], [['.a', 'tilt']]),
  i('watch', 'smartwatch wearable time', [R(6.5, 6.25, 11, 11.5, 3), L('9 6.25, 9.5 3.25, 14.5 3.25, 15 6.25', '', .8), L('9 17.75, 9.5 20.75, 14.5 20.75, 15 17.75', '', .8), L('12 9.5, 12 12, 13.75 13', 'h acc', .5)], [['.h', 'spin']]),
  i('tv', 'television screen show', [R(2.75, 7, 18.5, 13, 2.75), L('8 3, 12 7, 16 3', 'a acc', .5)], [['.a', 'wiggle']], { '.a': '12 7' }),
  i('keyboard', 'typing input keys', [R(2.75, 6, 18.5, 12, 2.5), ...keyRow(9.5, [6.5, 9.5, 12.5, 15.5], 'k1'), ...keyRow(12, [8, 11, 14, 17.5], 'k2'), L('8.5 14.75, 15.5 14.75', 'k3 acc')], [['.k1', 'dot'], ['.k2', 'dot .08'], ['.k3', 'nudgedown .16']]),
  i('mouse', 'pointer device click', [R(6.5, 3.25, 11, 17.5, 5.5), L('12 7, 12 9.5', 'w acc')], [['.w', 'nudgedown inf']]),
  i('printer', 'print paper output', [L('7 8.5, 7 3.75, 17 3.75, 17 8.5', '', 1.2), R(3.5, 8.5, 17, 8.5, 2.5), L('7 14, 7 20.25, 17 20.25, 17 14', 'p acc', 1.2), D(16.75, 11.25, .8)], [['.p', 'nudgedown']]),
  i('hard-drive', 'disk storage drive', [Z('3.25 13 .5, 6.25 5 1, 17.75 5 1, 20.75 13 .5, 20.75 19, 3.25 19', '', 2), L('3.25 13, 20.75 13'), D(7, 16, .9, 'l1 acc'), D(10, 16, .9, 'l2')], [['.l1', 'flicker inf'], ['.l2', 'flicker .4 inf']]),
  i('cpu', 'chip processor hardware', [R(6, 6, 12, 12, 2), R(9.25, 9.25, 5.5, 5.5, 1, 'c acc'), K('pins', [L('9.5 3.25, 9.5 6'), L('14.5 3.25, 14.5 6'), L('9.5 18, 9.5 20.75'), L('14.5 18, 14.5 20.75'), L('3.25 9.5, 6 9.5'), L('3.25 14.5, 6 14.5'), L('18 9.5, 20.75 9.5'), L('18 14.5, 20.75 14.5')])], [['.c', 'pulse inf'], ['.pins', 'fade']]),
  i('battery', 'power charge empty', [batt, nub, L('6 9.75, 6 14.25', 'l acc')], [['.l', 'flicker inf']]),
  i('battery-full', 'power charged', [batt, nub, ...[6, 9, 12, 15].map((x, k) => L(`${x} 9.75, ${x} 14.25`, `b${k} acc`))], [['.b0', 'grow'], ['.b1', 'grow .06'], ['.b2', 'grow .12'], ['.b3', 'grow .18']]),
  i('battery-charging', 'power charging plugged', [batt, nub, Z('12 8.75, 8.75 12.5, 11.75 12.5, 10.5 15.25, 13.75 11.5, 10.75 11.5', 'z acc', .35)], [['.z', 'flash']], { '.z': '11 12' }),
  i('gamepad', 'controller game play console', [K('a', [P('M7.25 6.5h9.5a4.5 4.5 0 0 1 4.4 3.55l1 4.9a2.75 2.75 0 0 1-4.9 2.2l-1.4-1.9H8.15l-1.4 1.9a2.75 2.75 0 0 1-4.9-2.2l1-4.9A4.5 4.5 0 0 1 7.25 6.5z'), L('7.5 9.5, 7.5 12.5'), L('6 11, 9 11')]), D(15.5, 10, .95, 'b1 acc'), D(17.5, 12, .95, 'b2')], [['.a', 'jelly'], ['.b1', 'pop'], ['.b2', 'pop .1']], { '.b1': '15.5 10', '.b2': '17.5 12' }),
  i('speaker', 'audio sound device', [R(5.5, 2.75, 13, 18.5, 2.75), C(12, 14.5, 3.5, 'c acc'), D(12, 7, 1)], [['.c', 'beat']], { '.c': '12 14.5' }),
  i('webcam', 'camera video call', [C(12, 10, 6.75), C(12, 10, 2.5, 'l acc'), L('12 16.75, 12 20.5'), L('8.5 20.5, 15.5 20.5')], [['.l', 'look']]),
  i('server', 'host machine self-hosted', [R(4, 4, 16, 7, 2.25), R(4, 13, 16, 7, 2.25), D(7.75, 7.5, 1, 'l1 acc'), D(7.75, 16.5, 1, 'l2 acc'), L('11.5 7.5, 16.5 7.5'), L('11.5 16.5, 16.5 16.5')], [['.l1', 'flicker inf'], ['.l2', 'flicker .4 inf']]),
  i('router', 'modem network wifi box', [R(3, 13, 18, 7, 2.25), L('7 13, 5.5 6', 'a1'), L('17 13, 18.5 6', 'a2'), D(7, 16.5, .9, 'l1 acc'), D(10, 16.5, .9, 'l2'), L('14 16.5, 17.5 16.5')], [['.a1', 'wiggle'], ['.a2', 'wiggle .1'], ['.l1', 'flicker inf']], { '.a1': '7 13', '.a2': '17 13' }),
];
