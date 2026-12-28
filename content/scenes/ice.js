// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { sign } from '../art/building.js';

/** Level Nine. It isn't fire at the bottom; it's ice, because nobody down here would talk to anybody. */
export function paint(pen) {
  pen.near(0).fade('kkb', 0, 0, 320, 70).ink('W').specks(50, 0, 0, 320, 66, 8);
  pen
    .ink('k')
    .poly(0, 74, 0, 40, 30, 58, 60, 44, 96, 66, 130, 74)
    .poly(320, 74, 320, 36, 290, 54, 256, 48, 220, 74)
    .ink('bk', 6)
    .poly(0, 74, 0, 44, 30, 62, 60, 48, 92, 68, 120, 74)
    .poly(320, 74, 320, 40, 290, 58, 256, 52, 226, 74);
  pen.fade('BCWC', 0, 72, 320, 104).ink('W');
  for (const [x, y, wide] of [
    [40, 84, 60],
    [180, 80, 90],
    [90, 118, 40],
    [230, 150, 70],
    [10, 166, 80],
  ])
    pen.rect(x, y, wide, 1);
  // Cars, frozen in up to their windows, with people looking out.
  for (const [x, y, paint_, shade] of [
    [60, 94, 'r', 'n'],
    [150, 90, 'b', 'k'],
    [232, 96, 'g', 'k'],
    [96, 160, 'n', 'k'],
    [202, 128, 'm', 'k'],
  ]) {
    pen
      .near(y)
      .ink('k')
      .poly(x + 8, y, x + 14, y - 11, x + 34, y - 11, x + 42, y)
      .ink(paint_)
      .poly(x + 10, y, x + 15, y - 10, x + 33, y - 10, x + 40, y)
      .ink('C')
      .rect(x + 16, y - 8, 7, 7)
      .rect(x + 26, y - 8, 7, 7)
      .ink('R')
      .rect(x + 18, y - 6, 3, 4)
      .ink('k')
      .rect(x, y - 1, 50, 2)
      .ink(shade)
      .rect(x + 1, y - 1, 48, 1)
      .ink('W')
      .rect(x + 12, y - 12, 24, 2)
      .near(0);
    pen.ink('C').rect(x - 2, y + 1, 54, 2);
  }
  // Holes, with black water in them.
  for (const [x, y, wide, high] of HOLES)
    pen
      .ink('W')
      .oval(x, y, wide + 2, high + 2)
      .ink('c')
      .oval(x, y, wide + 1, high + 1)
      .ink('k')
      .oval(x, y, wide, high);
  // Orange cones, for whoever can read them.
  for (const [x, y] of [
    [52, 124],
    [118, 134],
    [170, 150],
    [236, 134],
    [284, 118],
  ])
    pen
      .near(y)
      .ink('k')
      .poly(x - 5, y + 1, x, y - 11, x + 5, y + 1)
      .ink('R')
      .poly(x - 4, y, x, y - 10, x + 4, y)
      .ink('W')
      .rect(x - 2, y - 5, 5, 2)
      .near(0);
  sign(pen, 40, 54, 62, ['THIN ICE'], { ground: 'B' });
}

const HOLES = [
  [78, 144, 18, 7],
  [136, 112, 16, 6],
  [214, 162, 26, 7],
  [262, 114, 14, 5],
];

export const name = 'Level 9: the ice';
export const start = [26, 112];
export const tune = 'ice';
export const weather = 'snow';
export const floor = [[4, 100, 312, 72]];
export const blocks = [
  [94, 152, 52, 10],
  [200, 120, 54, 10],
];
export const dangers = HOLES.map(([x, y, wide, high]) => ({
  area: [x - wide, y - high, wide * 2, high * 2],
  death: 'ice',
}));
export const guide = [28, 138];

export const look = [
  'It isn’t fire, at the bottom. It’s ice: a flat white lake of it, going off into the dark, and very quiet. There are cars in it, up to the windows, and there are people in the cars. These are the ones who kept something from somebody who trusted them.',
  'There are holes in the ice, with black water in them, and a line of orange cones between them. A cold wind comes and goes from the right, like something enormous sighing.',
];

export const things = {
  frozen: {
    name: 'the people in the cars',
    called: /\b(people|cars?|frozen|souls|faces|traitors?|drivers?|windows?)\b/,
    area: [58, 78, 220, 20],
    look: 'You wipe the frost from a window with your sleeve. There’s a woman at the wheel, looking straight ahead. Her lips are moving. You read them. *I’ll tell him tomorrow. I’ll tell him tomorrow.* You go along the row, and wipe each one, and they’re all saying it. None of them is Dan.',
    chat: [
      'You knock on the glass. She looks around, startled. “Was it that long?” says her mouth. You say that it’s never too long, and you don’t know if it’s true. But she puts her hand on the door handle.',
    ],
    topics: {
      dan: 'She points, through the frost, on past the cones, toward the wind.',
      other: 'She can’t hear you through the ice.',
    },
  },
  cones: {
    name: 'the cones',
    called: /\b(cones?|line|path|way)\b/,
    area: [40, 104, 250, 48],
    isAllOver: true,
    look: 'They’re orange, and there’s a strip of tape on each, with an arrow drawn in ballpoint. It’s Dan’s arrow. He draws them with too much head. He’s put them out so that nobody would fall in.',
  },
  holes: {
    name: 'the holes',
    called: /\b(holes?|water|lake|ice)\b/,
    area: [60, 136, 36, 14],
    look: 'The water’s black. You’d not last, and you wouldn’t be warm.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the garden',
    called: /\b(back|garden|left|west|up)\b/,
    area: [4, 102, 8, 30],
    picture: [0, 40, 24, 60],
    stand: [18, 116],
    to: 'garden',
    arrive: [284, 128],
    look: 'Back to the garden. It’s got a light on.',
  },
  {
    id: 'wind',
    name: 'on, toward the wind',
    called: /\b(wind|on|toward the wind|down|right|east|sigh|sighing)\b/,
    area: [308, 100, 12, 60],
    picture: [300, 74, 20, 90],
    stand: [298, 136],
    to: 'bottom',
    arrive: [30, 150],
    look: 'There’s something very big over there, and it isn’t happy.',
  },
];

export const says = {};

export const hints = [
  'Somebody’s put out cones. That was considerate.',
  'If you’ll follow them, you won’t get wet. If you only point to where you’d like to be, you’ll go around by yourself.',
  'GO TOWARD THE WIND.',
];
