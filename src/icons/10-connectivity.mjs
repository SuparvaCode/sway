import { P, R, C, L, Z, D, K, G, i, arc, smooth, polar } from './_h.mjs';
export const category = 'Connectivity';
const cloud = 'M7.25 18.75a4 4 0 0 1-.55-7.96 5.5 5.5 0 0 1 10.6-1.04 4.5 4.5 0 0 1-.55 9z';
const wifi = [D(12, 18.75, 1.25, 'w0 acc'), P(arc(12, 19, 4.6, -135, -45), 'w1'), P(arc(12, 19, 8.6, -135, -45), 'w2'), P(arc(12, 19.25, 12.4, -133, -47), 'w3')];
const up = K('a acc', [L('12 17.25, 12 11.5'), L('9.5 14, 12 11.5, 14.5 14', '', .4)]);
const down = K('a acc', [L('12 11, 12 16.75'), L('9.5 14.25, 12 16.75, 14.5 14.25', '', .4)]);
const sig = [[5, 16, 19], [9.67, 12.5, 19], [14.33, 9, 19], [19, 5, 19]];
export default [
  i('wifi', 'wireless internet signal network', wifi, [['.w0', 'pop'], ['.w1', 'fade .05'], ['.w2', 'fade .12'], ['.w3', 'fade .19']], { '.w0': '12 18.75' }),
  i('wifi-off', 'offline no internet disconnected', [...wifi, L('4 4, 20 20', 's pl acc')], [['.s', 'draw']]),
  i('bluetooth', 'wireless pairing connect', [L('6.75 7.75, 17 16.5, 12 20.75, 12 3.25, 17 7.5, 6.75 16.25', 'a', .6)], [['.a', 'jelly']]),
  i('signal', 'cellular bars strength reception', sig.map(([x, y1, y2], k) => L(`${x} ${y1}, ${x} ${y2}`, 'b' + k + (k === 3 ? ' acc' : ''))), sig.map((s, k) => [`.b${k}`, `grow ${k * .07}`]), Object.fromEntries(sig.map(([x], k) => [`.b${k}`, `${x} 19`]))),
  i('radio-tower', 'antenna broadcast transmit signal', [D(12, 8.75, 1.25, 'c acc'), L('9.25 20.25, 12 11, 14.75 20.25', '', .5), L('10.3 16.75, 13.7 16.75'), P(arc(12, 8.75, 4, 135, 225), 'l1'), P(arc(12, 8.75, 4, -45, 45), 'r1'), P(arc(12, 8.75, 7.5, 140, 220), 'l2'), P(arc(12, 8.75, 7.5, -40, 40), 'r2')], [['.l1', 'fade'], ['.r1', 'fade'], ['.l2', 'fade .12'], ['.r2', 'fade .12']]),
  i('network', 'topology lan nodes infrastructure', [R(9, 3.5, 6, 5, 1.25, 'n0'), R(3.5, 15.5, 6, 5, 1.25, 'n1'), R(14.5, 15.5, 6, 5, 1.25, 'n2 acc'), L('12 8.5, 12 12'), L('6.5 15.5, 6.5 12, 17.5 12, 17.5 15.5', '', 1.2)], [['.n0', 'pop'], ['.n1', 'pop .08'], ['.n2', 'pop .16']], { '.n0': '12 6', '.n1': '6.5 18', '.n2': '17.5 18' }),
  i('globe', 'web internet world language', [C(12, 12, 8.5), ['e', 12, 12, 3.75, 8.5, 'm acc'], L('3.5 12, 20.5 12')], [['.m', 'meridian inf']]),
  i('earth', 'planet world global map', [C(12, 12, 8.5), K('a acc', [P(smooth([polar(8.5, -140), [8.4, 8.3], [10.3, 9.7], [10.5, 11.8], [8.9, 13.2], [9.5, 15.7], [11.4, 17.3], polar(8.5, 98)])), P(smooth([polar(8.5, -58), [14.9, 6.5], [14.3, 8.6], [16, 10.4], [18.2, 10.1], polar(8.5, -12)]))])], [['.a', 'rock']]),
  i('cloud', 'hosting online sync weather', [P(cloud, 'a')], [['.a', 'drift']]),
  i('cloud-upload', 'backup sync upload online', [P(cloud), up], [['.a', 'rise']]),
  i('cloud-download', 'sync download offline copy', [P(cloud), down], [['.a', 'drop']]),
  i('cloud-check', 'synced saved backup done', [P(cloud), L('9.5 14, 11.25 15.75, 14.75 12', 'a pl acc', .4)], [['.a', 'draw']]),
  i('cloud-off', 'offline disconnected sync error', [P(cloud), L('3.5 3.5, 20.5 20.5', 's pl acc')], [['.s', 'draw']]),
];
