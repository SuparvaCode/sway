import { P, R, C, L, Z, D, K, G, i, rot, flipX, move, polar, arc, badge } from './_h.mjs';
export const category = 'Actions';
function gearPts(n = 8, Ro = 9, Ri = 6.9) {
  const pts = [];
  for (let k = 0; k < n; k++) { const t = k * (360 / n) - 90; pts.push([...polar(Ri, t - 15.5), .5], [...polar(Ro, t - 8.5), .7], [...polar(Ro, t + 8.5), .7], [...polar(Ri, t + 15.5), .5]); }
  return pts;
}
const eyeShape = 'M2.75 12C4.6 8.1 8 5.75 12 5.75s7.4 2.35 9.25 6.25C19.4 15.9 16 18.25 12 18.25S4.6 15.9 2.75 12z';
const pencil = (c = 'p') => G('rotate(45 12 12)', [K(c, [Z('9.75 4 1.6, 14.25 4 1.6, 14.25 15.75 .3, 12 20 .4, 9.75 15.75 .3', '', 1), L('9.75 7.5, 14.25 7.5')])]);
const lens = [C(10.75, 10.75, 6.25), L('15.4 15.4, 19.75 19.75')];
const circ = (mark, m) => [C(12, 12, 8.75, 'b'), ...mark];
const sq = (mark) => [R(4, 4, 16, 16, 3.5, 'b'), ...mark];
const marks = {
  plus: [K('a acc', [L('12 8, 12 16'), L('8 12, 16 12')])],
  minus: [L('8 12, 16 12', 'a acc')],
  check: [L('8.4 12.3, 10.9 14.7, 15.75 9.5', 'a pl acc', .4)],
  x: [K('a acc', [L('9.5 9.5, 14.5 14.5'), L('14.5 9.5, 9.5 14.5')])],
};
const markMotion = { plus: 'turn', minus: 'squish', check: 'draw', x: 'turn' };
const clip = [L('15 5.25, 19 5.25, 19 20.75, 5 20.75, 5 5.25, 9 5.25', '', 2.5), R(9, 3.25, 6, 4, 1.25, 'c acc')];
const tray = L('4.25 15, 4.25 19.75, 19.75 19.75, 19.75 15', '', 2.75);
const halfA = 'M10.4 13.6a3.75 3.75 0 0 0 5.3 0l2.95-2.95a3.75 3.75 0 0 0-5.3-5.3l-1.1 1.1';
const halfB = 'M13.6 10.4a3.75 3.75 0 0 0-5.3 0l-2.95 2.95a3.75 3.75 0 0 0 5.3 5.3l1.1-1.1';
const sliders = [L('4.25 7, 19.75 7'), L('4.25 12, 19.75 12'), L('4.25 17, 19.75 17'), L('8.5 4.75, 8.5 9.25', 'k1 acc'), L('15.5 9.75, 15.5 14.25', 'k2 acc'), L('10.5 14.75, 10.5 19.25', 'k3 acc')];
const sliderMotion = [['.k1', 'transform:translateX(5px)'], ['.k2', 'transform:translateX(-5px)'], ['.k3', 'transform:translateX(3.5px)']];
const corners = [L('4 8.5, 4 4, 8.5 4', '', 1.5), L('15.5 4, 20 4, 20 8.5', '', 1.5), L('20 15.5, 20 20, 15.5 20', '', 1.5), L('8.5 20, 4 20, 4 15.5', '', 1.5)];
const grip = (xs, ys) => xs.flatMap((x) => ys.map((y) => D(x, y, 1.15)));
export default [
  i('plus', 'add new create', [K('a', [L('12 5.25, 12 18.75'), L('5.25 12, 18.75 12')])], [['.a', 'turn']]),
  i('minus', 'remove subtract collapse', [L('5.25 12, 18.75 12', 'a')], [['.a', 'squish']]),
  i('close', 'x dismiss cancel', [K('a', [L('6.75 6.75, 17.25 17.25'), L('17.25 6.75, 6.75 17.25')])], [['.a', 'turn']]),
  i('check', 'done tick confirm approve', [L('4.75 12.6, 9.25 17, 19.25 6.75', 'a pl', .6)], [['.a', 'draw']]),
  i('check-check', 'read seen double done', [L('2.75 12.75, 6.75 16.75, 15.25 8', 'a pl', .5), L('12 15.25, 13.5 16.75, 21.5 8.5', 'b pl acc', .5)], [['.a', 'draw'], ['.b', 'draw .15']]),
  ...Object.keys(marks).map((k) => i(`circle-${k}`, `${k} round button status`, circ(marks[k]), [['.b', 'pop'], ['.a', markMotion[k] + ' .05']])),
  ...Object.keys(marks).map((k) => i(`square-${k}`, `${k} box button`, sq(marks[k]), [['.b', 'pop'], ['.a', markMotion[k] + ' .05']])),
  i('checkbox', 'unchecked square empty box', [R(4, 4, 16, 16, 3.5, 'a')], [['.a', 'pop']]),
  i('radio', 'option selected circle dot', [C(12, 12, 8.75), D(12, 12, 3.5, 'd acc')], [['.d', 'pop']]),
  i('toggle-left', 'switch off disabled', [R(2.75, 6.5, 18.5, 11, 5.5), C(8.25, 12, 2.75, 'k')], [['.k', 'transform:translateX(2px)']]),
  i('toggle-right', 'switch on enabled', [R(2.75, 6.5, 18.5, 11, 5.5), D(15.75, 12, 2.75, 'k acc')], [['.k', 'transform:translateX(-2px)']]),
  i('more', 'dots ellipsis options menu horizontal', [D(5.75, 12, 1.35, 'd1'), D(12, 12, 1.35, 'd2'), D(18.25, 12, 1.35, 'd3')], [['.d1', 'dot'], ['.d2', 'dot .08'], ['.d3', 'dot .16']]),
  i('more-vertical', 'dots kebab options', [D(12, 5.75, 1.35, 'd1'), D(12, 12, 1.35, 'd2'), D(12, 18.25, 1.35, 'd3')], [['.d1', 'pop'], ['.d2', 'pop .07'], ['.d3', 'pop .14']], { '.d1': '12 5.75', '.d3': '12 18.25' }),
  i('menu', 'hamburger navigation list', [L('4.5 7, 19.5 7'), L('4.5 12, 19.5 12', 'l2'), L('4.5 17, 19.5 17', 'l3 acc')], [['.l2', 'transform:scaleX(.7)'], ['.l3', 'transform:scaleX(.42)']], { '.l2': '4.5 12', '.l3': '4.5 17' }),
  i('search', 'find magnifier lookup', [K('a', [...lens, P('M8.15 9.2a3 3 0 0 1 2.1-1.95', 'acc')])], [['.a', 'scan']]),
  i('zoom-in', 'magnify enlarge plus', [K('a', lens), badge.plus(10.75, 10.75)], [['.a', 'zoom'], ['.bd', 'turn .05']], { '.a': '10.75 10.75', '.bd': '10.75 10.75' }),
  i('zoom-out', 'magnify reduce minus', [K('a', lens), badge.minus(10.75, 10.75)], [['.a', 'shrink'], ['.bd', 'squish .05']], { '.a': '10.75 10.75', '.bd': '10.75 10.75' }),
  i('filter', 'funnel sort narrow', [Z('4.25 5, 19.75 5, 14 12.5 .6, 14 18.75 .6, 10 20.5 .6, 10 12.5 .6', 'a', 1)], [['.a', 'squeeze']], { '.a': '12 5' }),
  i('filter-lines', 'sort refine list narrow', [L('4.25 7, 19.75 7', 'a'), L('7.25 12, 16.75 12', 'b acc'), L('10.25 17, 13.75 17', 'c')], [['.a', 'growx'], ['.b', 'growx .06'], ['.c', 'growx .12']]),
  i('settings', 'gear cog preferences', [Z(gearPts(), 'a', .6), C(12, 12, 2.75, 'acc')], [['.a', 'turn']]),
  i('sliders', 'adjust controls tune filters', sliders, sliderMotion),
  i('sliders-vertical', 'adjust equalizer controls', [rot(90, sliders)], sliderMotion),
  i('eye', 'view show visible preview', [K('a', [P(eyeShape), C(12, 12, 3, 'p acc')])], [['.a', 'blink'], ['.p', 'look .35']]),
  i('eye-off', 'hide hidden invisible', [P(eyeShape), C(12, 12, 3), L('4.5 4.5, 19.5 19.5', 's pl acc')], [['.s', 'draw']]),
  i('copy', 'duplicate clipboard', [L('15.25 8.75, 15.25 4.25, 4.25 4.25, 4.25 15.25, 8.75 15.25', 'b', 2.25), R(8.75, 8.75, 11, 11, 2.5, 'a')], [['.a', 'transform:translate(1px,1px)'], ['.b', 'transform:translate(-1px,-1px)']]),
  i('clipboard', 'paste board', clip, [['.c', 'rise']]),
  i('clipboard-check', 'paste done verified', [...clip, L('9 13.75, 11 15.75, 15 11.5', 'm pl acc', .4)], [['.c', 'rise'], ['.m', 'draw .1']]),
  i('clipboard-list', 'checklist paste items', [...clip, L('9 11, 15 11', 'm1 pl acc'), L('9 14.5, 15 14.5', 'm2 pl acc'), L('9 18, 12.5 18', 'm3 pl acc')], [['.c', 'rise'], ['.m1', 'draw'], ['.m2', 'draw .1'], ['.m3', 'draw .2']]),
  i('pencil', 'edit write draw', [pencil()], [['.p', 'scribble']]),
  i('edit', 'pen line write rename', [move(-1.75, -1.25, [pencil()]), L('13 19.5, 19.5 19.5', 'b pl acc')], [['.p', 'scribble'], ['.b', 'draw .1']]),
  i('square-pen', 'compose new write note', [L('11 4.5, 4.5 4.5, 4.5 19.5, 19.5 19.5, 19.5 13', '', 2.5), P('M17.6 4.2a1.6 1.6 0 0 1 2.2 2.2l-7.1 7.1-3 .8.8-3z', 'a acc')], [['.a', 'scribble']]),
  i('eraser', 'clear rub delete', [G('rotate(-45 12 12)', [K('a', [R(4.25, 9, 15.5, 6.5, 2), L('10.25 9, 10.25 15.5', 'acc')])]), L('10.5 20, 19.5 20')], [['.a', 'scribble']]),
  i('trash', 'delete remove bin', [K('lid', [L('4.25 6.75, 19.75 6.75'), L('9.25 6.75, 9.25 3.75, 14.75 3.75, 14.75 6.75', '', 1.25)]), L('6.25 6.75, 7.1 20.25, 16.9 20.25, 17.75 6.75', '', 2), L('10 10.75, 10 16.25', 'acc'), L('14 10.75, 14 16.25', 'acc')], [['.lid', 'transform:translateY(-1.25px) rotate(-13deg)']], { '.lid': '4.25 6.75' }),
  i('archive', 'box store keep', [R(3.75, 4, 16.5, 4.75, 1.4, 'lid'), L('5.25 8.75, 5.25 20, 18.75 20, 18.75 8.75', '', 2), L('10 12.5, 14 12.5', 'acc')], [['.lid', 'transform:translateY(-1.5px)']]),
  i('download', 'save export', [K('a', [L('12 4.25, 12 14.25'), L('7.75 10, 12 14.25, 16.25 10', '', .5)]), tray], [['.a', 'drop']]),
  i('upload', 'import add file', [K('a', [L('12 14.25, 12 4.25'), L('7.75 8.5, 12 4.25, 16.25 8.5', '', .5)]), tray], [['.a', 'rise']]),
  i('share', 'export send out', [L('8.5 10.5, 5 10.5, 5 20, 19 20, 19 10.5, 15.5 10.5', '', 2.5), K('a acc', [L('12 14, 12 3.75'), L('8.5 7.25, 12 3.75, 15.5 7.25', '', .5)])], [['.a', 'flyup']]),
  i('share-nodes', 'network social connect', [C(17.5, 5.75, 2.5, 'n1'), C(6.5, 12, 2.5, 'n2 acc'), C(17.5, 18.25, 2.5, 'n3'), L('8.7 10.75, 15.3 7'), L('8.7 13.25, 15.3 17')], [['.n2', 'pop'], ['.n1', 'pop .08'], ['.n3', 'pop .16']], { '.n1': '17.5 5.75', '.n2': '6.5 12', '.n3': '17.5 18.25' }),
  i('link', 'url chain connect', [P(halfA, 'a'), P(halfB, 'b')], [['.a', 'aparta'], ['.b', 'apartb']]),
  i('unlink', 'break disconnect remove link', [move(1, -1, [P(halfA, 'a')]), move(-1, 1, [P(halfB, 'b')]), P('M8.25 3.5v2.25M3.5 8.25h2.25M15.75 20.5v-2.25M20.5 15.75h-2.25', 't acc')], [['.a', 'aparta'], ['.b', 'apartb'], ['.t', 'fade']]),
  i('save', 'floppy disk store', [K('a', [Z('4.5 4.5, 16.25 4.5 1, 19.5 7.75 1, 19.5 19.5, 4.5 19.5', '', 2.5), L('8 4.5, 8 8.25, 14.5 8.25, 14.5 4.5', '', .75), L('7.75 19.5, 7.75 13.75, 16.25 13.75, 16.25 19.5', 'acc', .75)])], [['.a', 'drop']]),
  i('power', 'on off shutdown', [P(arc(12, 12.75, 7.75, -55, 235), 'r'), L('12 3.75, 12 11', 'l acc')], [['.l', 'bounce'], ['.r', 'pop']], { '.r': '12 12.75' }),
  i('ban', 'block forbidden prohibited cancel', [C(12, 12, 8.5, 'c'), L('6 6, 18 18', 's pl acc')], [['.s', 'draw'], ['.c', 'pop']]),
  i('loader', 'loading spinner progress busy', [C(12, 12, 8, 'faint'), P(arc(12, 12, 8, -90, 0), 'sp acc')], [['!.sp', 'spin inf']]),
  i('loader-dots', 'loading typing waiting busy', [D(6, 12, 1.5, 'd1'), D(12, 12, 1.5, 'd2 acc'), D(18, 12, 1.5, 'd3')], [['!.d1', 'dot inf'], ['!.d2', 'dot .12 inf'], ['!.d3', 'dot .24 inf']]),
  i('grip-vertical', 'drag handle reorder', [K('a', grip([9, 15], [6, 12, 18]))], [['.a', 'jelly']]),
  i('grip-horizontal', 'drag handle reorder', [K('a', grip([6, 12, 18], [9, 15]))], [['.a', 'jelly']]),
  i('mouse-pointer', 'cursor click select arrow', [Z('5 4.5 .6, 19.25 10.5 .8, 12.75 12.75 .5, 10.5 19.25 .8', 'a', .8)], [['.a', 'pop']], { '.a': '5 4.5' }),
  i('scan', 'scanner capture read qr', [...corners, L('4 12, 20 12', 'a acc')], [['.a', 'sweep']]),
  i('focus', 'target center aim', [...corners, C(12, 12, 3, 'a acc')], [['.a', 'pop']]),
  i('external-link', 'open outside new window', [R(4.25, 4.25, 15.5, 15.5, 3), K('a acc', [L('10 14, 15 9'), L('10.5 9, 15 9, 15 13.5', '', .5)])], [['.a', 'flyur']]),
  i('expand', 'enlarge open diagonal', [K('a', [L('14 4, 20 4, 20 10', '', .5), L('20 4, 13.5 10.5')]), K('b', [L('10 20, 4 20, 4 14', '', .5), L('4 20, 10.5 13.5')])], [['.a', 'transform:translate(1px,-1px)'], ['.b', 'transform:translate(-1px,1px)']]),
  i('shrink', 'reduce collapse diagonal', [K('a', [L('14 4, 14 10, 20 10', '', .5), L('14 10, 20.25 3.75')]), K('b', [L('10 20, 10 14, 4 14', '', .5), L('10 14, 3.75 20.25')])], [['.a', 'transform:translate(-1px,1px)'], ['.b', 'transform:translate(1px,-1px)']]),
];
