import { P, R, C, L, Z, D, K, i, flipX, polar, arc } from './_h.mjs';
export const category = 'Media';
const speaker = K('sp', [Z('3.75 9, 7.25 9, 12.25 5 .6, 12.25 19 .6, 7.25 15, 3.75 15', '', 1)]);
const w1 = P('M15.5 9.5a3.5 3.5 0 0 1 0 5', 'w1 acc'), w2 = P('M18 7a7 7 0 0 1 0 10', 'w2 acc');
const cam = Z('3.25 7.25, 8 7.25 .5, 9.5 4.75 .8, 14.5 4.75 .8, 16 7.25 .5, 20.75 7.25, 20.75 19.25, 3.25 19.25', 'b', 2.75);
const mic = [R(9, 3.75, 6, 10.5, 3, 'a'), P('M5.75 11.25a6.25 6.25 0 0 0 12.5 0'), L('12 17.5, 12 20.25')];
const blades = Array.from({ length: 6 }, (_, k) => { const a = k * 60 - 90, p = polar(8.6, a), q = polar(3.6, a + 100); return L(`${p[0]} ${p[1]}, ${q[0]} ${q[1]}`); });
const bars = [[4, 10, 14], [8, 6.5, 17.5], [12, 4, 20], [16, 8, 16], [20, 10.5, 13.5]];
export default [
  i('play', 'run start resume', [Z('8 5.5, 19.25 12, 8 18.5', 'a', 1.8)], [['.a', 'pop']], { '.a': '12.5 12' }),
  i('pause', 'hold wait', [R(6.75, 5.5, 3.5, 13, 1.4, 'a'), R(13.75, 5.5, 3.5, 13, 1.4, 'b')], [['.a', 'bars'], ['.b', 'bars .1']]),
  i('stop', 'halt end square', [R(5.75, 5.75, 12.5, 12.5, 3.25, 'a')], [['.a', 'stop']]),
  i('skip-forward', 'next track', [Z('5 5.75, 14.5 12, 5 18.25', 'a', 1.2), L('18.75 5.75, 18.75 18.25', 'b acc')], [['.a', 'nudge'], ['.b', 'nudge .05']]),
  i('skip-back', 'previous track', [flipX([Z('5 5.75, 14.5 12, 5 18.25', 'a', 1.2), L('18.75 5.75, 18.75 18.25', 'b acc')])], [['.a', 'nudge'], ['.b', 'nudge .05']]),
  i('fast-forward', 'skip ahead speed', [Z('3.25 6.5, 11.5 12, 3.25 17.5', 'a', 1), Z('12.25 6.5, 20.5 12, 12.25 17.5', 'b acc', 1)], [['.a', 'nudge'], ['.b', 'nudge .07']]),
  i('rewind', 'back skip behind', [flipX([Z('3.25 6.5, 11.5 12, 3.25 17.5', 'a', 1), Z('12.25 6.5, 20.5 12, 12.25 17.5', 'b acc', 1)])], [['.a', 'nudge'], ['.b', 'nudge .07']]),
  i('play-circle', 'video start button', [C(12, 12, 8.75), Z('10.25 8.5, 15.75 12, 10.25 15.5', 'a acc', .9)], [['.a', 'pop']], { '.a': '12.5 12' }),
  i('pause-circle', 'hold button', [C(12, 12, 8.75), L('10 8.75, 10 15.25', 'a acc'), L('14 8.75, 14 15.25', 'b acc')], [['.a', 'bars'], ['.b', 'bars .1']]),
  i('record', 'rec live capture', [C(12, 12, 8.75), D(12, 12, 3.75, 'd acc')], [['.d', 'pulse inf']]),
  i('volume', 'speaker sound audio', [speaker], [['.sp', 'nudgel']]),
  i('volume-1', 'speaker quiet low sound', [speaker, w1], [['.w1', 'fade inf']]),
  i('volume-2', 'speaker loud sound', [speaker, w1, w2], [['.w1', 'fade inf'], ['.w2', 'fade .2 inf']]),
  i('volume-x', 'mute silent off', [speaker, P('M15.75 9.5l5 5M20.75 9.5l-5 5', 'x acc')], [['.x', 'turn']], { '.x': '18.25 12' }),
  i('mic', 'voice microphone record dictate', [...mic, L('12 7.25, 12 10.75', 'w acc')], [['.a', 'nod'], ['.w', 'bars inf']], { '.w': '12 9' }),
  i('mic-off', 'mute voice off', [...mic, L('4 4, 20 20', 's pl acc')], [['.s', 'draw']]),
  i('music', 'song notes audio', [K('a', [C(7, 17.25, 2.25), C(17, 15.25, 2.25, 'acc'), L('9.25 17.25, 9.25 6.25, 19.25 4.25, 19.25 15.25', '', .6)])], [['.a', 'swing']], { '.a': '14 5' }),
  i('music-note', 'note song tune', [K('a', [C(8.5, 17.25, 2.75), L('11.25 17.25, 11.25 4.5'), P('M11.25 4.5c1.6 2.5 5.4 2.6 6 6', 'acc')])], [['.a', 'swing']], { '.a': '11.25 4.5' }),
  i('headphones', 'audio listen music', [K('a', [P('M4 18v-5.5a8 8 0 0 1 16 0V18'), R(3.75, 13.25, 4.5, 7, 1.75), R(15.75, 13.25, 4.5, 7, 1.75, 'acc')])], [['.a', 'jelly']]),
  i('camera', 'photo picture capture', [cam, C(12, 13, 3.5, 'l acc')], [['.l', 'pop'], ['.b', 'flash']], { '.l': '12 13' }),
  i('camera-off', 'photo disabled', [cam, C(12, 13, 3.5), L('3 3, 21 21', 's pl acc')], [['.s', 'draw']]),
  i('image', 'picture photo', [R(3.75, 4.75, 16.5, 14.5, 3), C(9, 9.75, 1.6, 's acc'), L('4 16.75, 9.8 11 1, 18 19.2', '', 1.2), L('14.25 15.5, 15.85 13.9 1, 20 18', '', 1)], [['.s', 'rise']]),
  i('images', 'gallery photos album pictures', [L('5.5 17.5, 2.75 17.5, 2.75 5.75, 16.5 5.75, 16.5 8', 'b', 2.25), K('a', [R(7, 9.25, 14.25, 11, 2.5), L('7.25 18.25, 11.75 13.75 .8, 16.5 18.5', '', 1), C(16.75, 12.75, 1.25, 'acc')])], [['.a', 'nudgeup'], ['.b', 'nudgedown .06']]),
  i('film', 'movie video reel strip', [R(4, 3.75, 16, 16.5, 2.5), L('8 3.75, 8 20.25'), L('16 3.75, 16 20.25'), K('h acc', [L('4 8, 8 8'), L('4 12, 8 12'), L('4 16, 8 16'), L('16 8, 20 8'), L('16 12, 20 12'), L('16 16, 20 16')])], [['.h', 'nudgedown']]),
  i('clapperboard', 'movie action scene director', [R(3.75, 9.5, 16.5, 10.75, 2.5), K('c', [R(3.75, 4.5, 16.5, 5, 1.25), L('9 4.5, 7 9.5', 'acc'), L('14.5 4.5, 12.5 9.5', 'acc')])], [['.c', 'rewind']], { '.c': '3.75 9.5' }),
  i('disc', 'cd vinyl record album', [K('a', [C(12, 12, 8.5), C(12, 12, 2.25, 'acc'), P(arc(12, 12, 5.5, 200, 250))])], [['.a', 'spin']]),
  i('cast', 'screen mirror stream chromecast', [L('3.75 9, 3.75 5.75, 20.25 5.75, 20.25 18.25, 13.5 18.25', '', 2.5), D(4.25, 18, 1.1, 'w0 acc'), P('M3.75 14.25a4.75 4.75 0 0 1 4.5 4.25', 'w1 acc'), P('M3.75 10.75a8.25 8.25 0 0 1 8 7.75', 'w2 acc')], [['.w0', 'fade'], ['.w1', 'fade .1'], ['.w2', 'fade .2']]),
  i('airplay', 'stream screen share wireless', [L('6.75 16.75, 3.75 16.75, 3.75 4.75, 20.25 4.75, 20.25 16.75, 17.25 16.75', '', 2.5), Z('12 14, 16 19.75, 8 19.75', 'a acc', .8)], [['.a', 'rise']]),
  i('audio-lines', 'waveform sound voice equalizer', bars.map(([x, y1, y2], k) => L(`${x} ${y1}, ${x} ${y2}`, 'b' + k + (k === 2 ? ' acc' : ''))), bars.map((_, k) => [`.b${k}`, `bars ${[0, .15, .05, .2, .1][k]} inf`])),
  i('aperture', 'camera lens shutter photo', [C(12, 12, 8.75), K('a acc', blades)], [['.a', 'turn60']]),
  i('captions', 'subtitles cc closed captions', [R(3.25, 5.25, 17.5, 13.5, 3), P(arc(9.25, 12, 2.25, 45, 315), 'c1 acc'), P(arc(15, 12, 2.25, 45, 315), 'c2 acc')], [['.c1', 'pop'], ['.c2', 'pop .08']], { '.c1': '9.25 12', '.c2': '15 12' }),
  i('podcast', 'broadcast show audio episode', [C(12, 10.5, 2.25, 'c acc'), L('12 13.5, 12 20.5'), P('M8.25 14.25a5.25 5.25 0 1 1 7.5 0', 'w1'), P('M5.75 17a8.75 8.75 0 1 1 12.5 0', 'w2')], [['.c', 'pop'], ['.w1', 'fade .08'], ['.w2', 'fade .16']], { '.c': '12 10.5' }),
];
