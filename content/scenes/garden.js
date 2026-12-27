// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { candide } from '../art/crowd.js';

/** Somebody has made a garden, on a ledge between Eight and Nine, under one lamp. */
export function paint(pen, game) {
  pen
    .near(0)
    .fade('kkb', 0, 0, 320, 88)
    .ink('dk', 5)
    .poly(0, 88, 0, 30, 40, 50, 70, 40, 90, 88)
    .poly(320, 88, 320, 24, 280, 46, 250, 38, 226, 88);
  // The lamp, which is a street lamp, and what it makes of things.
  pen
    .ink('Yk', 12)
    .poly(150, 26, 170, 26, 236, 92, 84, 92)
    .ink('k')
    .rect(158, 0, 4, 20)
    .ink('l')
    .rect(148, 19, 24, 6)
    .ink('Y')
    .rect(150, 25, 20, 2);
  pen
    .fade('gk', 0, 88, 320, 88)
    .ink('G')
    .specks(160, 60, 92, 200, 76, 4)
    .ink('g')
    .rect(0, 88, 320, 1);
  // Rows, in dirt that he's brought down in a bucket.
  for (const [row, y] of [104, 120, 138].entries()) {
    const [x, wide] = [100 - row * 14, 120 + row * 28];
    pen
      .ink('k')
      .rect(x - 1, y - 1, wide + 2, 8)
      .ink('n')
      .rect(x, y, wide, 6)
      .ink('k')
      .specks(14, x, y, wide, 6, row + 2);
    for (let plant = x + 8; plant < x + wide - 4; plant += 16) {
      pen
        .near(y + 4)
        .ink('g')
        .line(plant, y + 2, plant, y - 8 - row)
        .ink('G')
        .rect(plant - 3, y - 6 - row, 3, 2)
        .rect(plant + 1, y - 9 - row, 3, 2)
        .rect(plant - 2, y - 11 - row, 4, 2);
      if ((plant + row) % 3 === 0) pen.ink('R').rect(plant + 1, y - 5, 3, 3);
      pen.near(0);
    }
  }
  // Tools, a bucket, and a row of paper cups with names on.
  pen.near(150).ink('k').rect(238, 138, 16, 13).ink('l').rect(239, 139, 14, 11).near(0);
  pen.ink('n').line(272, 90, 264, 60).ink('l').rect(262, 54, 6, 8);
  for (const x of [260, 268, 290, 298])
    pen
      .near(156)
      .ink('W')
      .rect(x, 148, 6, 7)
      .ink('g')
      .rect(x + 2, 143, 1, 5)
      .ink('G')
      .rect(x, 143, 5, 2)
      .near(0);
  if (!game.has('seedling'))
    pen
      .near(160)
      .ink('W')
      .rect(276, 151, 8, 8)
      .ink('g')
      .rect(279, 143, 1, 8)
      .ink('G')
      .rect(276, 143, 8, 2)
      .rect(277, 146, 6, 1)
      .near(0);
  // The way down, which is white, and breathes out.
  pen
    .ink('k')
    .poly(292, 100, 320, 96, 320, 136, 296, 136)
    .fadeIn('CWc', 296, 103, 320, 100, 320, 134, 299, 134);
  pen.ink('k').rect(0, 60, 14, 50).ink('d').rect(0, 62, 12, 48);
}

export const people = () => [{ drawings: candide, x: 222, y: 130, every: 1.8 }];

export const name = 'A garden';
export const start = [30, 146];
export const tune = 'garden';
export const floor = [[4, 98, 312, 74]];
export const blocks = [
  [96, 100, 128, 14],
  [82, 116, 154, 14],
  [68, 134, 186, 16],
  [258, 148, 44, 12],
];
export const guide = [46, 128];

export const look = [
  'You come out onto a ledge, in the dark, over a great cold drop; and somebody has made a garden on it. There are three rows of tomatoes, in real dirt, under one street lamp. It’s the first thing that you’ve smelled in hours that was alive.',
  'A young man in a straw hat is watering. Beyond him is a gap in the rock, and white air coming out of it.',
];

export const things = {
  candide: {
    name: 'Candide',
    called: /\b(candide|man|young man|gardener|farmer|hat)\b/,
    who: 'candide',
    stand: [206, 158],
    area: [208, 96, 28, 36],
    look: 'He’s been shipwrecked, flogged, robbed, and through an earthquake, and has dirt up to his elbows, and is beaming at a tomato.',
    refuses: 'You’re very good, but I’ve got a bucket.',
    do: ['Talk to Candide'],
    chat: [
      'Good evening! Mind the peas. I’m Candide. I was taught that everything happens for the best, in the best of all possible worlds. I’ve since seen a good deal of it. I grow tomatoes.',
      'It isn’t that it’s all right, you see. It’s that there’s watering to do. I find that by the time I’ve done the watering, it’s a bit more all right.',
      'We must cultivate our garden. That’s all I’ve got, really. But it does work on nearly everything.',
    ],
    topics: {
      dan: 'Dan’s my Tuesday and Thursday! And lately all the days. He came to look at the view, and I didn’t like how he was looking at it, so I gave him a trowel. One of those cups is his. Take it to him, would you? He forgot it today. He had something on his mind.',
      hell: 'It’s very poor soil. But you’d be surprised.',
      job: 'He told me about that, over the beans. He said that he’d made the same part for twenty-six years, and never seen anybody use it. I said, well, a tomato, you can *eat*.',
      plants: 'You just keep on. They don’t know where they are, you see. Nobody’s told them.',
      hope: 'Oh, that. I’d be careful of it. But a *seed* is all right.',
      other: 'I couldn’t tell you. I had a teacher who could, and he was wrong.',
    },
  },
  plants: {
    name: 'tomato plant',
    called:
      /\b(tomato(es)?|tomato plants?|plants?|cups?|seedlings?|paper cups?|vegetables|garden|peas|beans)\b/,
    stand: [280, 166],
    area: [256, 140, 46, 22],
    look: (game) =>
      game.has('seedling')
        ? 'The rows are doing very well. There’s a gap at the end of the cups.'
        : 'There are rows of them, and by the path, some seedlings in paper cups. One of the cups says DAN on it, in marker.',
    do: ['Take tomato plant'],
  },
  drop: {
    name: 'the drop',
    called: /\b(drop|view|dark|ledge|cliff)\b/,
    look: 'It goes down to something flat and white. You look at it for a moment, and then you look at the tomatoes. That’s what Dan did, you think. You’d like to buy that boy in the hat a car.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to Ditch Seven',
    called: /\b(back|ditch|left|west|up)\b/,
    area: [4, 100, 8, 64],
    picture: [0, 58, 14, 60],
    stand: [20, 142],
    to: 'faustus',
    arrive: [290, 114],
    look: 'Back to the library.',
  },
  {
    id: 'gap',
    name: 'the gap in the rock',
    called: /\b(gap|rock|white air|on|down|right|east|cold|ice|nine|level nine|level 9)\b/,
    area: [298, 100, 18, 38],
    picture: [292, 94, 28, 44],
    stand: [286, 134],
    to: 'ice',
    arrive: [26, 112],
    look: 'White air’s coming out of it, very slowly, like breath.',
  },
];

export const says = {
  plant:
    'You pick up the cup that says DAN. It’s four inches high, and has three leaves, and is leaning hopefully toward the wrong light. You button your coat around it.',
  water:
    'You do one row with the watering can. It takes about as long as you’d think. At the end of it nothing’s changed, except that there’s a row that’s been watered.',
};

export const hints = (game) =>
  game.has('seedling')
    ? [
        'It’s cold from here on. I should button up.',
        'It’s through the gap in the rock.',
        'GO DOWN.',
      ]
    : [
        'There’s no hurry here. I’d talk to him.',
        'One of those cups has a name on it that you’d know.',
        'TAKE THE TOMATO PLANT. Then GO DOWN.',
      ];
