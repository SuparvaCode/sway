import { P, R, C, L, Z, D, K, i, flipX, arc, badge } from './_h.mjs';
export const category = 'Communication';
const env = R(3.25, 5.25, 17.5, 13.5, 3);
const flap = L('4 7.5, 12 13.25 1.5, 20 7.5', 'acc', 1.5);
const bubble = Z('4 4.5, 20 4.5, 20 16.25, 8.75 16.25 1.25, 4 19.75 .4', 'bb', 2.75);
const round = P('M12 4.25c4.56 0 8.25 3.08 8.25 6.88S16.56 18 12 18c-.98 0-1.92-.14-2.8-.4L5.3 19.5l1.05-3.35C4.85 14.9 3.75 13.1 3.75 11.13 3.75 7.33 7.44 4.25 12 4.25z', 'bb');
const phone = 'M8.2 3.75H6.3a1.8 1.8 0 0 0-1.8 1.95c.6 7.25 6.55 13.2 13.8 13.8a1.8 1.8 0 0 0 1.95-1.8v-1.9a1.6 1.6 0 0 0-1.2-1.55l-2.65-.65a1.6 1.6 0 0 0-1.5.42l-1.3 1.3a11.5 11.5 0 0 1-5.35-5.35l1.3-1.3a1.6 1.6 0 0 0 .42-1.5L9.75 4.95A1.6 1.6 0 0 0 8.2 3.75z';
const ph = K('ph', [P(phone)]);
const cam = [R(2.75, 6.25, 12.5, 11.5, 2.75), Z('15.25 10.25, 20.75 7.25 .5, 20.75 16.75 .5, 15.25 13.75', 'l acc', .8)];
const dots3 = (y) => [D(8.25, y, 1, 'd1 acc'), D(12, y, 1, 'd2 acc'), D(15.75, y, 1, 'd3 acc')];
const dotsM = [['.d1', 'dot'], ['.d2', 'dot .1'], ['.d3', 'dot .2']];
export default [
  i('mail', 'email envelope inbox message', [K('a', [env, flap])], [['.a', 'hop']], { '.a': '12 18.75' }),
  i('mail-open', 'email read opened', [K('a', [Z('3.25 10 1.2, 12 4.25 2, 20.75 10 1.2, 20.75 18.75, 3.25 18.75', '', 3), L('3.9 10.5, 12 15.5 1.5, 20.1 10.5', 'acc', 1.5)])], [['.a', 'hop']], { '.a': '12 18.75' }),
  i('mail-check', 'email sent verified', [L('20.75 11.5, 20.75 5.25, 3.25 5.25, 3.25 18.75, 12.5 18.75', '', 3), L('4 7.5, 12 13.25 1.5, 20 7.5', '', 1.5), L('15.25 18, 17.25 20, 21 16', 'bd pl acc', .4)], [['.bd', 'draw']]),
  i('mail-plus', 'new email compose', [L('20.75 12, 20.75 5.25, 3.25 5.25, 3.25 18.75, 13 18.75', '', 3), L('4 7.5, 12 13.25 1.5, 20 7.5', '', 1.5), badge.plus(18.25, 18)], [['.bd', 'turn']], { '.bd': '18.25 18' }),
  i('inbox', 'tray received messages', [R(3.75, 4.5, 16.5, 15, 3), L('3.75 13, 8 13, 9.5 15.75, 14.5 15.75, 16 13, 20.25 13', 'a acc', .8)], [['.a', 'nudgedown']]),
  i('send', 'paper plane submit message', [K('a', [P('M4.6 10.6 19.2 4.2c.5-.2 1 .3.8.8l-6.4 14.6c-.3.6-1.1.6-1.3 0l-1.9-5.3a1.2 1.2 0 0 0-.7-.7L4.6 11.9c-.6-.2-.6-1.1 0-1.3z'), L('10.4 13.6, 14.6 9.4', 'acc')])], [['.a', 'flyur']]),
  i('chat', 'message conversation bubble typing', [round, ...dots3(11.15)], [['.d1', 'dot inf'], ['.d2', 'dot .12 inf'], ['.d3', 'dot .24 inf']]),
  i('message-circle', 'chat comment bubble', [K('a', [round])], [['.a', 'tilt']], { '.a': '6 19' }),
  i('message-square', 'comment chat bubble', [K('a', [bubble])], [['.a', 'tilt']], { '.a': '5 19' }),
  i('message-dots', 'typing comment reply', [bubble, ...dots3(10.4)], dotsM),
  i('message-plus', 'new comment add', [bubble, badge.plus(12, 10.4)], [['.bd', 'turn']], { '.bd': '12 10.4' }),
  i('message-check', 'resolved comment done', [bubble, badge.check(12, 10.4, 'bd pl acc')], [['.bd', 'draw']]),
  i('message-alert', 'report flag comment warning', [bubble, L('12 7.25, 12 10.75', 'bd acc'), D(12, 13.25, 1, 'bd acc')], [['.bd', 'shake']], { '.bd': '12 13.25' }),
  i('messages', 'conversations threads chats', [L('15.5 6.25, 15.5 3.75, 2.75 3.75, 2.75 12.25 2, 5.5 12.25', '', 2), K('a', [Z('8.5 8, 21.25 8 2, 21.25 16.25 2, 19.25 16.25, 19.25 19.75 .3, 15.25 16.25 .8, 8.5 16.25', 'acc', 2)])], [['.a', 'nudgeup']]),
  i('phone', 'call telephone contact', [ph], [['.ph', 'ring']]),
  i('phone-call', 'calling ringing voice', [ph, P(arc(14.25, 9.75, 3.25, -90, 0), 'w1 acc'), P(arc(14.25, 9.75, 6.5, -90, 0), 'w2 acc')], [['.ph', 'ring'], ['.w1', 'fade'], ['.w2', 'fade .15']], { '.w1': '14.25 9.75', '.w2': '14.25 9.75' }),
  i('phone-off', 'hang up end call decline', [K('h acc', [P('M3.6 14.05a1.3 1.3 0 0 1-.05-1.8C6.1 9.6 9 8.25 12 8.25s5.9 1.35 8.45 4a1.3 1.3 0 0 1-.05 1.8l-1.7 1.6a1.3 1.3 0 0 1-1.6.15l-2.05-1.3a1.3 1.3 0 0 1-.6-1.1v-1.55a9.3 9.3 0 0 0-4.9 0v1.55a1.3 1.3 0 0 1-.6 1.1l-2.05 1.3a1.3 1.3 0 0 1-1.6-.15z')])], [['.h', 'nudgedown']]),
  i('phone-incoming', 'received call', [ph, K('a acc', [L('20.25 3.75, 14.75 9.25'), L('14.75 5, 14.75 9.25, 19 9.25', '', .4)])], [['.a', 'nudgel'], ['.ph', 'ring']]),
  i('phone-outgoing', 'dial call out', [ph, K('a acc', [L('14.75 9.25, 20.25 3.75'), L('16 3.75, 20.25 3.75, 20.25 8', '', .4)])], [['.a', 'flyur'], ['.ph', 'ring']]),
  i('video', 'camera call record meeting', cam, [['.l', 'nudge']]),
  i('video-off', 'camera off disabled', [...cam, L('3 3.25, 21 20.75', 's pl acc')], [['.s', 'draw']]),
  i('at-sign', 'mention email address', [K('a', [C(12, 12, 3.75), P('M15.75 8.25v5.25a2.5 2.5 0 0 0 5 0V12a8.75 8.75 0 1 0-3.5 7', 'acc')])], [['.a', 'spin']]),
  i('hash', 'hashtag channel number tag', [K('a', [L('9.75 4, 8.25 20'), L('15.75 4, 14.25 20'), L('4.5 9, 19.75 9', 'acc'), L('4.25 15, 19.5 15')])], [['.a', 'jelly']]),
  i('megaphone', 'announce marketing broadcast loud', [K('a', [Z('4.25 9.25 1.25, 15.5 4.5 .8, 15.5 19.5 .8, 4.25 14.75 1.25', '', 1), L('7.75 15.75, 8.75 19.75')]), P('M18.75 9.5c.85.65 1.4 1.5 1.4 2.5s-.55 1.85-1.4 2.5', 'w acc')], [['.a', 'shake'], ['.w', 'fade .1']], { '.a': '4.25 12' }),
  i('voicemail', 'recording message tape', [C(6.75, 12, 3.25, 'a'), C(17.25, 12, 3.25, 'b acc'), L('6.75 15.25, 17.25 15.25')], [['.a', 'spin'], ['.b', 'spin']], { '.a': '6.75 12', '.b': '17.25 12' }),
  i('rss', 'feed subscribe blog', [D(5.75, 18.25, 1.5, 'd acc'), P('M4.5 11.25a8.25 8.25 0 0 1 8.25 8.25', 'w1'), P('M4.5 4.75a14.75 14.75 0 0 1 14.75 14.75', 'w2')], [['.d', 'pop'], ['.w1', 'fade .08'], ['.w2', 'fade .16']], { '.d': '5.75 18.25' }),
  i('contact-card', 'address book person id vcard', [R(3.25, 5, 17.5, 14, 2.75), C(9, 11, 2, 'h acc'), P('M5.75 16.25c.5-1.6 1.75-2.5 3.25-2.5s2.75.9 3.25 2.5'), L('14.5 10, 17.5 10', 'l1'), L('14.5 13.5, 17 13.5', 'l2')], [['.h', 'nod'], ['.l1', 'growx'], ['.l2', 'growx .08']], { '.l1': '14.5 10', '.l2': '14.5 13.5' }),
];
