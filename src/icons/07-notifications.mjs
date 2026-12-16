import { P, R, C, L, Z, D, K, i, badge, seal } from './_h.mjs';
export const category = 'Notifications';
const bell = K('a', [P('M6.25 16.25c.85-1.05 1.25-2.35 1.25-3.7V10.5a4.5 4.5 0 0 1 9 0v2.05c0 1.35.4 2.65 1.25 3.7l.45.56c.4.5.05 1.24-.6 1.24H6.4c-.65 0-1-.74-.6-1.24z'), L('12 4.25, 12 6')]);
const clap = P('M10.1 20.25a2.1 2.1 0 0 0 3.8 0', 'b acc');
const tri = Z('12 3.75, 21 19.5, 3 19.5', 'b', 2.25);
const oct = Z('8.5 3.5, 15.5 3.5, 20.5 8.5, 20.5 15.5, 15.5 20.5, 8.5 20.5, 3.5 15.5, 3.5 8.5', 'b', 1.25);
const bang = (y1, y2, dy) => [L(`12 ${y1}, 12 ${y2}`, 'm acc'), D(12, dy, 1.05, 'm acc')];
export default [
  i('bell', 'notification alert reminder', [bell, clap], [['.a', 'ring'], ['.b', 'clap .05']], { '.a': '12 4.25' }),
  i('bell-ring', 'ringing alarm notification active', [bell, clap, P('M3.75 9.25c.3-1.75 1.1-3.25 2.3-4.4', 'w1 acc'), P('M20.25 9.25c-.3-1.75-1.1-3.25-2.3-4.4', 'w2 acc')], [['.a', 'ring'], ['.b', 'clap .05'], ['.w1', 'fade inf'], ['.w2', 'fade inf']], { '.a': '12 4.25' }),
  i('bell-off', 'mute silent notifications off', [bell, clap, L('4 4, 20 20', 's pl acc')], [['.s', 'draw'], ['.a', 'shake']], { '.a': '12 4.25' }),
  i('bell-plus', 'add reminder subscribe', [bell, clap, badge.plus(18.5, 5.5)], [['.a', 'ring'], ['.bd', 'turn']], { '.a': '12 4.25', '.bd': '18.5 5.5' }),
  i('bell-dot', 'unread new notification badge', [bell, clap, D(17.5, 5.5, 2.25, 'bd acc')], [['.a', 'ring'], ['.bd', 'pop']], { '.a': '12 4.25', '.bd': '17.5 5.5' }),
  i('alert-triangle', 'warning caution danger', [K('a', [tri, ...bang(9.75, 13.5, 16.5)])], [['.a', 'shake']], { '.a': '12 19' }),
  i('alert-circle', 'error warning attention', [C(12, 12, 8.5, 'b'), ...bang(7.75, 12.5, 15.75)], [['.m', 'shake'], ['.b', 'pop']], { '.m': '12 15.75' }),
  i('alert-octagon', 'stop error critical', [oct, ...bang(7.75, 12.5, 15.75)], [['.b', 'turn'], ['.m', 'shake']], { '.m': '12 15.75' }),
  i('info', 'about details help', [C(12, 12, 8.5), L('12 11, 12 16'), D(12, 8, 1.05, 'd acc')], [['.d', 'dot']]),
  i('help', 'question support faq', [C(12, 12, 8.5), K('q acc', [P('M9.6 9.5a2.5 2.5 0 0 1 4.85.85c0 1.65-2.45 2.15-2.45 3.65'), D(12, 16.75, 1.05)])], [['.q', 'wiggle']], { '.q': '12 14' }),
  i('badge-alert', 'attention status warning seal', [P(seal(), 'b'), ...bang(8.25, 12.5, 15.5)], [['.b', 'turn36'], ['.m', 'shake']], { '.m': '12 15.5' }),
  i('siren', 'emergency alarm police alert', [K('a', [L('6 17.75, 6 12 6, 18 12 6, 18 17.75'), R(4, 17.75, 16, 2.75, .8)]), L('12 12.5, 12 15', 'acc'), L('12 2.75, 12 4.25', 'w1 acc'), L('4.5 5.25, 5.6 6.35', 'w2 acc'), L('19.5 5.25, 18.4 6.35', 'w3 acc')], [['.w1', 'flicker inf'], ['.w2', 'flicker .2 inf'], ['.w3', 'flicker .4 inf'], ['.a', 'shake']], { '.a': '12 20' }),
];
