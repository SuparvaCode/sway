import { P, R, C, L, Z, D, K, i, arc } from './_h.mjs';
export const category = 'Charts';
const axes = L('3.75 3.75, 3.75 20.25, 20.25 20.25', 'ax', 1.5);
const grow = (n, ys, x0, step) => ys.map((y, k) => [`.b${k}`, `grow ${k * .07}`]);
export default [
  i('bar-chart', 'chart graph analytics stats', [axes, ...[[8, 13], [12.5, 8], [17, 11]].map(([x, y], k) => L(`${x} 16.75, ${x} ${y}`, 'b' + k + (k === 1 ? ' acc' : '')))], [['.b0', 'grow'], ['.b1', 'grow .07'], ['.b2', 'grow .14']], { '.b0': '8 16.75', '.b1': '12.5 16.75', '.b2': '17 16.75' }),
  i('bar-chart-horizontal', 'chart graph ranking compare', [axes, ...[[7.75, 15], [11.75, 18], [15.75, 11]].map(([y, x], k) => L(`7.25 ${y}, ${x} ${y}`, 'b' + k + (k === 1 ? ' acc' : '')))], [['.b0', 'growx'], ['.b1', 'growx .07'], ['.b2', 'growx .14']], { '.b0': '7.25 7.75', '.b1': '7.25 11.75', '.b2': '7.25 15.75' }),
  i('chart-column', 'columns bars stats', [...[[3.75, 12], [9.25, 7], [14.75, 3.75]].map(([x, y], k) => R(x, y, 5.5, 20.25 - y, 1.5, 'b' + k + (k === 2 ? ' acc' : '')))], [['.b0', 'grow'], ['.b1', 'grow .07'], ['.b2', 'grow .14']], { '.b0': '6.5 20.25', '.b1': '12 20.25', '.b2': '17.5 20.25' }),
  i('line-chart', 'graph trend analytics', [axes, L('7.5 15.25, 11 11, 14 13.5, 19.25 7.25', 'l pl acc', .8)], [['.l', 'draw']]),
  i('area-chart', 'graph volume analytics', [axes, Z('7.25 16.75 .5, 7.25 12.75 .5, 11 9.25 .5, 14.25 12 .5, 19.25 7.25 .5, 19.25 16.75 .5', 'a acc', .5)], [['.a', 'grow']], { '.a': '12 16.75' }),
  i('pie-chart', 'share percentage breakdown', [P('M10.5 4.4A8 8 0 1 0 19.6 13.5H10.5z'), P('M13.5 3.25a7.25 7.25 0 0 1 7.25 7.25H13.5z', 's acc')], [['.s', 'transform:translate(.75px,-.75px)']]),
  i('donut-chart', 'ring progress share', [C(12, 12, 8.5), C(12, 12, 4), K('s acc', [L('12 3.5, 12 8'), L('15.46 14, 19.36 16.25'), L('8.54 14, 4.64 16.25')])], [['.s', 'turn120']]),
  i('activity', 'pulse heartbeat health monitor', [L('3 12, 7 12, 9.5 5.5, 14.5 18.5, 17 12, 21 12', 'a pl', .6)], [['.a', 'draw']]),
  i('gauge', 'speed meter performance dashboard', [P(arc(12, 14.5, 8.5, 180, 360)), L('5.5 18.5, 3.75 18.5'), L('18.5 18.5, 20.25 18.5'), L('12 14.5, 15.75 10', 'n acc'), D(12, 14.5, 1.3)], [['.n', 'compass']], { '.n': '12 14.5' }),
  i('scatter-chart', 'plot points correlation data', [axes, ...[[8, 15.5], [11, 12], [13.5, 14.5], [16, 9.5], [18.5, 7]].map(([x, y], k) => D(x, y, 1.1, 'd' + k + (k === 3 ? ' acc' : '')))], [0, 1, 2, 3, 4].map((k) => [`.d${k}`, `pop ${k * .05}`]), { '.d0': '8 15.5', '.d1': '11 12', '.d2': '13.5 14.5', '.d3': '16 9.5', '.d4': '18.5 7' }),
  i('candlestick-chart', 'stocks trading finance market', [L('8 4, 8 20', 'w1'), R(5.75, 7.5, 4.5, 8, 1.25, 'b0'), L('16 4, 16 20', 'w2'), R(13.75, 9, 4.5, 6.5, 1.25, 'b1 acc')], [['.b0', 'grow'], ['.b1', 'grow .1']], { '.b0': '8 11.5', '.b1': '16 12.25' }),
  i('presentation', 'slides board deck meeting', [R(3, 3.5, 18, 12, 2), L('12 15.5, 12 18'), L('8.5 20.5, 12 18, 15.5 20.5', '', .5), L('6.75 11.75, 9.75 9, 12.5 11, 17 7', 'l pl acc', .6)], [['.l', 'draw']]),
  i('target', 'goal aim objective focus', [C(12, 12, 8.75, 'r1'), C(12, 12, 5.25, 'r2'), D(12, 12, 1.75, 'r3 acc')], [['.r3', 'pop'], ['.r2', 'pop .08'], ['.r1', 'pop .16']]),
  i('chart-spline', 'curve smooth trend graph', [axes, P('M7.25 16c2.5 0 3-7.5 6-7.5s2.75 5 6 5', 'l pl acc')], [['.l', 'draw']]),
];
