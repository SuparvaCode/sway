import { P, R, C, L, Z, D, K, i, arc, seal, badge } from './_h.mjs';
export const category = 'Security';
const shield = P('M12 20.75c4-1.5 7-5.1 7-9.5V6.6a1 1 0 0 0-.7-.95L12.6 3.4a2 2 0 0 0-1.2 0L5.7 5.65a1 1 0 0 0-.7.95v4.65c0 4.4 3 8 7 9.5z', 'sh');
const body = R(5, 10.25, 14, 10, 2.75);
export default [
  i('lock', 'secure private password', [body, P('M8.25 10.25V7.75a3.75 3.75 0 0 1 7.5 0v2.5', 'sk'), L('12 14.25, 12 16.25', 'k acc')], [['.sk', 'transform:translateY(-1.75px)'], ['.k', 'transform:rotate(90deg)']], { '.k': '12 15.25' }),
  i('unlock', 'open unsecure access', [body, P('M8.25 10.25V7.75a3.75 3.75 0 0 1 7.2-1.45', 'sk'), L('12 14.25, 12 16.25', 'k acc')], [['.sk', 'transform:translateY(-1.5px)'], ['.k', 'transform:rotate(-90deg)']], { '.k': '12 15.25' }),
  i('key', 'api secret password credential', [K('a', [C(8.25, 15.75, 4), L('11.1 12.9, 19.5 4.5'), L('16.25 7.75, 18.75 10.25', 'acc'), L('14.25 9.75, 16 11.5', 'acc')])], [['.a', 'wiggle']], { '.a': '8.25 15.75' }),
  i('shield', 'security protection safe', [K('a', [shield])], [['.a', 'hop']], { '.a': '12 20.75' }),
  i('shield-check', 'verified secure protected safe', [shield, badge.check(12, 12, 'bd pl acc')], [['.bd', 'draw'], ['.sh', 'pop']]),
  i('shield-alert', 'threat warning risk', [shield, L('12 8, 12 12.25', 'm acc'), D(12, 15.25, 1, 'm acc')], [['.m', 'shake']], { '.m': '12 15' }),
  i('shield-x', 'unprotected blocked danger', [shield, badge.x(12, 12)], [['.bd', 'turn']], { '.bd': '12 12' }),
  i('shield-off', 'unprotected disabled insecure', [shield, L('3.5 3.5, 20.5 20.5', 's pl acc')], [['.s', 'draw']]),
  i('fingerprint', 'biometric touch id identity', [P('M4.75 15.5v-3.25a7.25 7.25 0 0 1 12.5-5', 'f1 pl'), P('M19.25 11v2.25c0 1.75-.2 3.4-.65 5', 'f5 pl'), P('M7.75 18.75c.5-1.3.75-2.75.75-4.5v-2a3.5 3.5 0 0 1 7 0v1.5c0 2.4-.35 4.6-1.1 6.75', 'f2 pl'), P('M11 20.75c.65-1.85 1-4 1-6.5v-1.75', 'f3 pl acc')], [['.f1', 'draw'], ['.f5', 'draw .1'], ['.f2', 'draw .08'], ['.f3', 'draw .16']]),
  i('scan-face', 'face id recognition unlock', [L('4 8.5, 4 4, 8.5 4', '', 1.5), L('15.5 4, 20 4, 20 8.5', '', 1.5), L('20 15.5, 20 20, 15.5 20', '', 1.5), L('8.5 20, 4 20, 4 15.5', '', 1.5), L('9 9, 9 10.5', 'e'), L('15 9, 15 10.5', 'e'), P('M9 14.75a4.25 4.25 0 0 0 6 0', 'm acc')], [['.e', 'blink'], ['.m', 'nod .1']], { '.e': '12 9.75' }),
  i('asterisk', 'password required wildcard star', [K('a', [L('12 4.5, 12 19.5'), L('5.5 8.25, 18.5 15.75'), L('5.5 15.75, 18.5 8.25')])], [['.a', 'turn60']]),
  i('badge-check', 'verified certified approved seal', [P(seal(), 'b'), badge.check(12, 12, 'bd pl acc')], [['.b', 'turn36'], ['.bd', 'draw .1']]),
  i('vault', 'safe money secure storage', [R(3.75, 3.75, 16.5, 16.5, 3), K('d acc', [C(12, 12, 4), L('12 8, 12 9.75'), L('12 14.25, 12 16'), L('8 12, 9.75 12'), L('14.25 12, 16 12')]), L('3.75 8, 2.75 8'), L('3.75 16, 2.75 16')], [['.d', 'spin']]),
  i('password', 'pin code dots secret', [R(2.75, 6.5, 18.5, 11, 3), D(7.25, 12, 1.2, 'd1 acc'), D(11, 12, 1.2, 'd2 acc'), D(14.75, 12, 1.2, 'd3 acc'), L('17.5 10, 17.5 14', 'c')], [['.d1', 'pop'], ['.d2', 'pop .08'], ['.d3', 'pop .16'], ['.c', 'cursor inf']], { '.d1': '7.25 12', '.d2': '11 12', '.d3': '14.75 12' }),
];
