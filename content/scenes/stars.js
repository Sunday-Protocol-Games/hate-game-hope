// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { car } from '../art/building.js';
import { bea } from '../art/bea.js';
import { dan } from '../art/crowd.js';

/** Up on the hill, a little before four, with the rain gone. The last word of the poem is "stars". */
export function paint(pen, game) {
  pen.near(0).fade('kkbbB', 0, 0, 320, 122);
  pen
    .ink('B')
    .specks(120, 0, 0, 320, 100, 31)
    .ink('W')
    .specks(110, 0, 0, 320, 96, 5)
    .ink('W')
    .specks(16, 0, 0, 320, 80, 9, 2)
    .ink('Y')
    .specks(12, 0, 0, 320, 90, 77);
  for (const [x, y] of [
    [58, 24],
    [212, 16],
    [276, 50],
    [128, 44],
  ])
    pen
      .ink('W')
      .line(x - 3, y, x + 3, y)
      .line(x, y - 3, x, y + 3);
  // The town, and the structure in it, with its sign off.
  for (const [x, wide, top] of [
    [8, 22, 104],
    [32, 30, 98],
    [66, 20, 107],
    [90, 34, 101],
    [196, 26, 105],
    [226, 34, 97],
    [264, 22, 103],
    [290, 28, 107],
  ]) {
    pen
      .ink('k')
      .rect(x, top, wide, 24)
      .ink('Y')
      .specks(4, x + 3, top + 3, wide - 6, 12, x + 5);
  }
  pen
    .ink('d')
    .rect(128, 104, 60, 16)
    .ink('k')
    .rect(131, 107, 54, 2)
    .rect(131, 111, 54, 2)
    .rect(146, 115, 24, 5);
  // The hill, and a road to it.
  pen
    .ink('k')
    .poly(0, 132, 80, 118, 200, 116, 320, 126, 320, 176, 0, 176)
    .ink('gk', 9)
    .poly(0, 134, 80, 120, 200, 118, 320, 128, 320, 176, 0, 176);
  pen.ink('dk', 5).poly(210, 176, 232, 128, 246, 128, 262, 176);
  car(pen, 118, 158, ['l', 'd'], { lit: true });
  if (game.is('gave plant') || game.has('seedling'))
    pen.ink('W').rect(172, 141, 5, 5).ink('G').rect(171, 136, 7, 2).ink('g').rect(174, 137, 1, 4);
}

export const people = () => [
  { drawings: [bea.back[0]], x: 96, y: 163 },
  { drawings: dan, x: 78, y: 163, every: 2.6 },
];

export const name = 'The stars';
export const isClose = true;
export const isTall = true;
export const start = [140, 166];
export const tune = 'stars';
export const floor = [[130, 160, 20, 10]];

export const look = 'There are more of them than you remembered.';
export const things = {
  stars: {
    name: 'the stars',
    called: /\b(stars?|sky|night)\b/,
    area: [0, 0, 320, 96],
    look: 'You look at them. So does he.',
  },
};
export const exits = [];

export const says = {
  end: (extra) => [
    'You come out into the street, and it’s stopped raining. The Selva Oscura’s dark. The clock on the dash says ten to four, and it’s the fifteenth of April.',
    'Neither of you wants to go straight home. Dan drives up to the top of the hill, where he used to take you when all that you had was the car, and turns off the engine. You both get out. It’s cold, and it’s very clear.',
    extra,
    '“What do we do now?” says Dan. You think about it. There are nine windows lit, down there, and in every one of them there’s somebody who’s left something until the last night. “Well,” you say. “I could use somebody who’s good with people.”',
    'He laughs. It isn’t fixed. It’s only said. But he takes your hand, and you stand there by the car, which you both know exactly where it is, and look up.',
    '*And so you came out, and saw again the stars.*',
  ],
  plant:
    'He puts the tomato plant on the hood, so that it can see. “Farinata says that there’ll be more of those,” you say. “Who’s Farinata?” says Dan.',
  noPlant:
    '“A man in a tomb told me that you’ll be growing tomatoes,” you say. Dan looks at the dirt under his nails. “Huh,” he says.',
};

export const hints = ['There’s nothing left to do. It’s nice, isn’t it?'];
