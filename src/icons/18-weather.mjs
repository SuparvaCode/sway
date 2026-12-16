import { P, R, C, L, Z, D, K, G, i, move, polar, arc } from './_h.mjs';
export const category = 'Weather';
const rays = (cx = 12, cy = 12, r1 = 6.15, r2 = 8.9, angles = [0, 45, 90, 135, 180, 225, 270, 315]) => angles.map((t, k) => { const a = polar(r1, t - 90, cx, cy), b = polar(k % 2 && r2 > 8 ? r2 - .55 : r2, t - 90, cx, cy); return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; }).join('');
const hi = 'M7.5 15.5a3.75 3.75 0 0 1-.5-7.45 5.25 5.25 0 0 1 10.1-1A4.25 4.25 0 0 1 16.75 15.5z';
const cloudHi = P(hi, 'cl');
const drops = (cls, kind) => [[8, 0], [12, 1], [16, 2]].map(([x, k]) => kind === 'dot' ? D(x - .5, 18.75 + (k % 2) * 1.25, .95, `${cls}${k} acc`) : L(`${x} 17.75, ${x - 1} 20.5`, `${cls}${k} acc`));
const fall = (cls) => [0, 1, 2].map((k) => [`.${cls}${k}`, `fall ${k * .3} inf`]);
const sunAt = (cx, cy, r) => [P(arc(cx, cy, r, 110, 340), 'sun'), P(rays(cx, cy, r + 2, r + 4, [270, 315, 0, 225, 180]), 'ry acc')];
const moonPath = 'M19.6 14.4A8 8 0 1 1 9.6 4.4a7.5 7.5 0 0 0 10 10z';
export default [
  i('sun', 'light theme day bright', [C(12, 12, 3.75, 'c'), P(rays(), 'r acc')], [['.r', 'rays'], ['.c', 'pop']]),
  i('sun-dim', 'brightness low dim', [C(12, 12, 3.75, 'c'), K('r acc', [0, 45, 90, 135, 180, 225, 270, 315].map((t) => { const p = polar(7.75, t - 90); return D(p[0], p[1], .75); }))], [['.r', 'rays'], ['.c', 'pop']]),
  i('moon', 'dark theme night', [P(moonPath, 'a'), P('M18.25 3.25c.2 1.15.6 1.6 1.75 1.75-1.15.15-1.55.6-1.75 1.75-.2-1.15-.6-1.6-1.75-1.75 1.15-.15 1.55-.6 1.75-1.75z', 's acc')], [['.a', 'tilt'], ['.s', 'twinkle .1']], { '.s': '18.25 5' }),
  i('cloud-sun', 'partly cloudy weather day', [...sunAt(8.5, 8, 3.25), move(2.25, 3.5, [cloudHi])], [['.ry', 'shine'], ['.cl', 'drift']], { '.ry': '8.5 8' }),
  i('cloud-moon', 'partly cloudy night weather', [P('M13.5 6.75A4 4 0 0 1 8.2 2.75 4.75 4.75 0 0 0 5 10.5', 'mn acc'), move(2.25, 3.5, [cloudHi])], [['.mn', 'tilt'], ['.cl', 'drift']], { '.mn': '9 7' }),
  i('cloud-rain', 'rain weather shower wet', [cloudHi, ...drops('r')], fall('r')),
  i('cloud-drizzle', 'light rain drizzle weather', [cloudHi, ...drops('r', 'dot')], fall('r')),
  i('cloud-snow', 'snow winter cold weather', [cloudHi, ...[[8, 0], [12, 1], [16, 2]].map(([x, k]) => P(`M${x - 1.25} ${19 + (k % 2)}h2.5M${x} ${17.75 + (k % 2)}v2.5`, `r${k} acc`))], fall('r')),
  i('cloud-lightning', 'storm thunder weather', [cloudHi, L('12.75 13.25, 10.25 17.25, 13.75 17.25, 11.25 21.25', 'b acc', .3)], [['.b', 'flash'], ['.cl', 'shake']], { '.cl': '12 15', '.b': '12 17.25' }),
  i('cloud-fog', 'fog mist haze weather', [cloudHi, L('5 18.25, 19 18.25', 'f1 acc'), L('7.5 21, 16.5 21', 'f2')], [['.f1', 'sway inf'], ['.f2', 'sway .3 inf']]),
  i('wind', 'air breeze weather blow', [P('M3.5 8.75h10a2.5 2.5 0 1 0-2.5-2.5', 'w1'), P('M3.5 15.25h13a2.75 2.75 0 1 1-2.75 2.75', 'w2 acc'), L('3.5 12, 19.5 12', 'w3')], [['.w1', 'sway inf'], ['.w2', 'sway .2 inf'], ['.w3', 'sway .4 inf']]),
  i('snowflake', 'winter cold frozen ice', [K('a', [0, 60, 120].flatMap((t) => [G(`rotate(${t} 12 12)`, [L('12 3.25, 12 20.75'), L('9.75 4.75, 12 7, 14.25 4.75', 'acc', .3), L('9.75 19.25, 12 17, 14.25 19.25', 'acc', .3)])]))], [['.a', 'turn60']]),
  i('umbrella', 'rain protection insurance cover', [K('a', [P('M12 3.5a8.75 8.75 0 0 1 8.75 8.75H3.25A8.75 8.75 0 0 1 12 3.5z'), L('12 3.5, 12 2.5')]), P('M12 12.25v6a2 2 0 0 0 4 0', 'h acc')], [['.a', 'swing']], { '.a': '12 12' }),
  i('thermometer', 'temperature heat climate', [P('M14.25 14.1V5.25a2.25 2.25 0 0 0-4.5 0v8.85a4 4 0 1 0 4.5 0z'), L('12 16.75, 12 9.5', 'm acc')], [['.m', 'grow']], { '.m': '12 16.75' }),
  i('droplet', 'water liquid drop humidity', [K('a', [P('M12 3.5c-3.25 3.9-6 7.25-6 10.75a6 6 0 0 0 12 0c0-3.5-2.75-6.85-6-10.75z'), P('M9.25 14.5a2.75 2.75 0 0 0 2.25 2.5', 'acc')])], [['.a', 'jelly']], { '.a': '12 20' }),
  i('rainbow', 'colors pride weather arc', [P(arc(12, 18, 8.75, 180, 360), 'r1 pl'), P(arc(12, 18, 6, 180, 360), 'r2 pl acc'), P(arc(12, 18, 3.25, 180, 360), 'r3 pl')], [['.r1', 'draw'], ['.r2', 'draw .1'], ['.r3', 'draw .2']]),
  i('tornado', 'storm twister cyclone weather', [L('3.5 5, 20.5 5', 't0'), L('5.5 9, 18 9', 't1 acc'), L('8 13, 16 13', 't2'), L('10 17, 14.5 17', 't3'), L('11.5 20.5, 13 20.5', 't4')], [0, 1, 2, 3, 4].map((k) => [`.t${k}`, `sway ${k * .12} inf`])),
  i('sunrise', 'morning dawn day start', [P(arc(12, 17, 4.25, 180, 360)), L('3 17, 21 17'), L('5 21, 19 21', 'op'), P('M4.6 13.2l1.3.75M19.4 13.2l-1.3.75M6.75 8.5l1 1M17.25 8.5l-1 1', 'r'), K('a acc', [L('12 9.25, 12 2.75'), L('9.75 5, 12 2.75, 14.25 5', '', .4)])], [['.a', 'rise'], ['.r', 'fade .1']]),
  i('sunset', 'evening dusk day end', [P(arc(12, 17, 4.25, 180, 360)), L('3 17, 21 17'), L('5 21, 19 21', 'op'), P('M4.6 13.2l1.3.75M19.4 13.2l-1.3.75M6.75 8.5l1 1M17.25 8.5l-1 1', 'r'), K('a acc', [L('12 2.75, 12 9.25'), L('9.75 7, 12 9.25, 14.25 7', '', .4)])], [['.a', 'drop'], ['.r', 'fade .1']]),
];
