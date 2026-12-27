// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { drawing } from '../../src/picture/sprites.js';

// Most people are the same shape, and it's the clothes that differ. In a pattern, the numbers are places for a color:
// 1 hair, 2 skin, 3 the mouth, 4 the coat, 5 its shadow, 6 the shirt, 7 the trousers, 8 the shoes, 9 a tie or a trim.

const patterns = {
  standing: `
.....11111.....
....1111111....
...111111111...
...112222211...
...12k222k21...
...122222221...
....2233322....
....2222222....
.....66966.....
....4669664....
...444696444...
..44446964444..
..45446964454..
..45446964454..
..45444944454..
..45444444454..
..45455555454..
..45444k44454..
..22444k44422..
..22444k44422..
...4444k4444...
....777k777....
....777k777....
....777.777....
....777.777....
....777.777....
....777.777....
....777.777....
....777.777....
...8888.8888...`,
  arms: `
.....11111.....
....1111111....
...111111111...
...112222211...
...12k222k21...
...122222221...
....2233322....
....2222222....
.....66966.....
2..44669664.44.
22444696444442.
.444446964444..
..44446964454..
....446964454..
....444944454..
....444444454..
....455555454..
....444k44454..
....444k44422..
....444k44422..
....444k4444...
....777k777....
....777k777....
....777.777....
....777.777....
....777.777....
....777.777....
....777.777....
....777.777....
...8888.8888...`,
  robed: `
.....11111.....
....1111111....
...112222211...
...12k222k21...
...122222221...
....2233322....
....2222222....
.....66666.....
....4466644....
...444464444...
..44454445444..
..45445454454..
..45444544454..
..45445444454..
..45454445454..
..44544454544..
..22444544422..
..22445444522..
...454445444...
...445444544...
...454454454...
...445444544...
...454454454...
...445445444...
...454454454...
..44544454454..
..45445445444..
..44544544554..
..55555555555..
....88...88....`,
  seated: `
.....11111.....
....1111111....
...111111111...
...112222211...
...12k222k21...
...122222221...
....2233322....
....2222222....
.....66966.....
....4669664....
...444696444...
..44446964444..
..45446964454..
..45446964454..
..45444944454..
..22444444422..
..22777777722..
...777777777...
...777...777...
...777...777...
...777...777...
..8888...8888..`,
};

/** `colors` are for the numbers, in order. */
export function dressed(pattern, colors) {
  return drawing(patterns[pattern].replace(/\d/g, (place) => colors[place - 1]));
}

/** Puts something on somebody: a hat, horns, a wreath. `x` and `y` are from the top left of whoever it is. */
export function wearing(person, thing, x, y) {
  const hat = drawing(thing);
  const above = Math.max(0, -y);
  const left = Math.max(0, -x);
  const wide = Math.max(person.wide, x + hat.wide) + left;
  const rows = Array.from({ length: above + person.high }, (_, down) => {
    const row = [
      ...('.'.repeat(left) + (person.rows[down - above] ?? '').padEnd(wide - left, '.')),
    ];
    for (const [across, color] of [...(hat.rows[down - above - y] ?? '')].entries())
      if (color !== '.') row[left + x + across] = color === '_' ? '.' : color;
    return row.join('');
  });
  return drawing(rows.join('\n'));
}

/** Two pictures that differ by a breath: in the second, the top half has sunk by a square. */
export function breathing(person) {
  const middle = Math.floor(person.high * 0.55);
  const rows = [
    '.'.repeat(person.wide),
    ...person.rows.slice(0, middle),
    ...person.rows.slice(middle + 1),
  ];
  return [person, { ...person, rows }];
}

const LAUREL = `
..gGg.gGg..
.gGgGgGgGg.
gG.......Gg`;
const HORNS = `
k.........k
dk.......kd
.dk.....kd.
..dk...kd..`;
const HELMET = `
...YYYYY...
..YYYYYYY..
.nYYYYYYYn.
.nnnnnnnnn.`;

const VIRGIL = wearing(wearing(dressed('robed', 'WllWlWWln'), LAUREL, 2, 0), 'b\nb\nb\nW\nW', 7, 9);
export const virgil = breathing(VIRGIL);
export const poets = [
  breathing(dressed('seated', 'WllBbWBnn')), // Homer
  breathing(wearing(dressed('seated', 'dllcCWcnn'), LAUREL, 2, 0)), // Horace
  breathing(wearing(dressed('seated', 'nllmMWmnn'), LAUREL, 2, 0)), // Ovid
  breathing(wearing(dressed('seated', 'kllrRWrnn'), HELMET, 2, -2)), // Lucan
];
export const charon = breathing(
  wearing(
    wearing(dressed('robed', 'WllYnYYkk'), '.bbbbbbb.\nbbbbbbbbb\n.kkkkkkkk', 3, -1),
    'WWWWW\nWWWWW\n.WWW.\n..W..',
    5,
    6,
  ),
);
export const minos = breathing(
  wearing(
    wearing(
      dressed('standing', 'krkrkYkkY'),
      `
dd...rrr...dd
.dd.rYYYr.dd.
..ddrrrrrdd..`,
      1,
      -2,
    ),
    'kkkkk\nkkkkk\n.kkk.',
    5,
    6,
  ),
);
export const lovers = [
  breathing(dressed('seated', 'RRrbBWbkb')),
  breathing(dressed('seated', 'kRrgGWgkg')),
];
export const suits = [
  breathing(dressed('seated', 'lllddWdkr')),
  breathing(dressed('seated', 'YlldkWdkb')),
  breathing(dressed('seated', 'dllbkWdkY')),
  breathing(dressed('seated', 'nlldkWdkg')),
];
export const swift = breathing(
  wearing(
    dressed('seated', 'lRrkdWkkW'),
    'l.........l\nl.........l\nll.......ll\nll.......ll',
    2,
    5,
  ),
);
export const hoarders = [
  breathing(dressed('arms', 'nllgkWnkY')),
  breathing(dressed('arms', 'kllnkWdkr')),
];
export const spenders = [
  breathing(dressed('arms', 'YRrmMWbkY')),
  breathing(dressed('arms', 'RRrcCWdkM')),
];
export const angry = [
  breathing(dressed('arms', 'nRrlWWbkr')),
  breathing(dressed('arms', 'kRrBbWdkY')),
];
export const farinata = breathing(dressed('arms', 'dRrrkldkr'));
export const minotaur = breathing(
  wearing(
    dressed('standing', 'nnnYWYnkn'),
    `
W.............W
Wn...nnnnn...nW
.WnnnnnnnnnnnW.
...nnnnnnnnn...
...nWknnnWkn...
...nnnnnnnnn...
...nnRRRRRnn...
....RkRYRkR....
.....RRRRR.....`,
    0,
    -1,
  ),
);
export const faustus = breathing(
  wearing(
    wearing(dressed('robed', 'nRrkdWkkW'), '..kkkkkk.\n.kkkkkkkk\nkkkkkkkkk', 3, -1),
    'nnnnn\n.nnn.\nWWWWW',
    5,
    5,
  ),
);
export const mephisto = breathing(wearing(dressed('standing', 'kllddWdkg'), HORNS, 2, -3));
export const lawyer = breathing(dressed('standing', 'dlldkWdkr'));
export const candide = breathing(
  wearing(dressed('standing', 'YRrGgWnnn'), '....YYYYY....\n...YYYYYYY...\nnYYYYYYYYYYYn', 1, -1),
);
export const pilgrim = breathing(
  wearing(
    dressed('standing', 'nRrnkWdkn'),
    'nnnnnnnnnnn\nnYnnnnnnnYn\nnnnnnnnnnnn\nnYnnnnnnnYn\nnnnnnnnnnnn',
    2,
    -5,
  ),
);
export const author = breathing(dressed('seated', 'nRndkrbdr'));
export const angel = [
  drawing(`
W.........WWW.........W
WW.......WWWWW.......WW
WWW......nnnnn......WWW
WWWW.....nWnWn.....WWWW
WWWWW....nnnnn....WWWWW
WWWWWW....nnn....WWWWWW
lWWWWWW..RYYYR..WWWWWWl
.WWWWWWWRRYYYRRWWWWWWW.
.lWWWWWnRRYYYRRnWWWWWl.
..WWWWnnRRYYYRRnnWWWW..
..lWWWnnRRYYYRRnnWWWl..
...WWWn.RRYYYRR.nWWW...
...lWWn.RRRRRRR.nWWl...
....WWn.WWWWWWW.nWW....
....lWn.WWWWWWW.nWl....
.....Wn.WWlWlWW.nW.....
......n.WWlWlWW.n......
........WWlWlWW........
........WWlWlWW........
.......WWWlWlWWW.......
.......WWWlWlWWW.......
.......WWWlWlWWW.......
.......WWlWWWlWW.......
........nn...nn........
........nn...nn........`),
];
export const dan = breathing(dressed('standing', 'kRrbkBbkr'));
