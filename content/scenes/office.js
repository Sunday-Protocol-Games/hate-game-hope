// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { door, sign } from '../art/building.js';
import { breathing, dressed } from '../art/crowd.js';

export const staff = [
  breathing(dressed('seated', 'nRrgkWnkY')),
  breathing(dressed('seated', 'YRrckWdkm')),
  breathing(dressed('seated', 'kRrmkWbkY')),
];

/** Level Eight is ten ditches, one inside the other. They've put cubicles in them. */
export function paint(pen, game) {
  pen.near(0).ink('l').rect(0, 0, 320, 16).fade('Wl', 0, 16, 320, 72);
  for (let x = 0; x < 320; x += 32) pen.ink('d').rect(x, 0, 1, 16);
  for (const x of [56, 160, 264])
    pen
      .ink('W')
      .rect(x - 26, 3, 52, 8)
      .ink('Y')
      .rect(x - 26, 10, 52, 1);
  sign(pen, 94, 24, 132, ['MALEBOLGE', 'DITCH 2: OUTREACH'], { ground: 'm', letters: 'W' });
  // A poster, and a plant that has seen it.
  pen
    .ink('k')
    .rect(234, 24, 47, 30)
    .ink('B')
    .rect(235, 25, 45, 28)
    .ink('Y')
    .textMiddle('YOU ARE', 258, 30)
    .textMiddle('GREAT', 258, 40);
  door(pen, 20, 88, { wide: 30, high: 50, paint: 'd', words: '7' });
  door(pen, 286, 88, { wide: 28, high: 50, paint: 'd', words: '4' });
  pen
    .fade('bk', 0, 88, 320, 88)
    .ink('b')
    .rect(0, 88, 320, 1)
    .ink('B')
    .specks(60, 0, 94, 320, 80, 5);
  // Three cubicles.
  for (const x of [74, 142, 210]) {
    pen
      .near(122)
      .ink('k')
      .rect(x - 1, 84, 62, 38)
      .ink('lc', 5)
      .rect(x, 85, 60, 36)
      .ink('d')
      .rect(x, 85, 60, 2);
    pen
      .ink('W')
      .rect(x + 6, 90, 9, 7)
      .rect(x + 44, 91, 8, 6)
      .ink('Y')
      .rect(x + 18, 90, 6, 6);
    pen
      .near(127)
      .ink('k')
      .rect(x + 2, 116, 56, 12)
      .ink('n')
      .rect(x + 3, 116, 54, 4)
      .ink('nk', 7)
      .rect(x + 3, 120, 54, 7);
    pen
      .ink('k')
      .rect(x + 36, 104, 15, 12)
      .ink('d')
      .rect(x + 37, 105, 13, 9)
      .ink('k')
      .rect(x + 42, 115, 4, 2);
    pen
      .ink('W')
      .rect(x + 8, 113, 9, 3)
      .near(0);
  }
  // What the place smells like, drawn as it would be in a comic.
  if (!game.is('hung'))
    for (const [x, y] of [
      [66, 84],
      [138, 76],
      [206, 82],
      [274, 74],
      [104, 74],
      [240, 80],
    ])
      pen.ink('g').line(x, y, x + 3, y - 4, x, y - 8, x + 3, y - 12, x, y - 16);
  else
    pen
      .ink('W')
      .line(168, 56, 168, 62)
      .ink('k')
      .poly(168, 60, 178, 76, 158, 76)
      .rect(165, 76, 7, 4)
      .ink('G')
      .poly(168, 62, 176, 75, 160, 75)
      .rect(166, 76, 5, 3);
}

export const people = () => [
  { drawings: staff[0], x: 94, y: 125, every: 1.1, near: 126 },
  { drawings: staff[1], x: 162, y: 125, every: 0.9, near: 126 },
  { drawings: staff[2], x: 230, y: 125, every: 1.3, near: 126 },
];

export const name = 'Level 8: the office';
export const start = [36, 146];
export const tune = 'muzak';
export const floor = [[4, 98, 312, 74]];
export const blocks = [[70, 98, 204, 32]];
export const guide = [54, 118];

export const look = (game) =>
  game.is('hung')
    ? 'It’s an office, and it smells of pine, very strongly, like a forest that’s been told about lemons. In the cubicles, people are lifting their heads. One of them has stopped smiling, and looks a good deal happier. The door to Ditch Four’s on the far side.'
    : [
        'It’s an office. Level Eight is ten ditches, one inside another, for ten kinds of fraud; and this is the one for flatterers. In the poem they were sunk in filth. Now they have cubicles, and the filth’s in the ventilation.',
        'The smell’s quite extraordinary. It’s between you and the door on the far side, and it seems to have opinions. “*Love* that coat,” says somebody.',
      ];

export const things = {
  flatterers: {
    name: 'the staff',
    called: /\b(staff|flatterers?|people|workers?|employees?|cubicles?|somebody|desks?)\b/,
    stand: [160, 146],
    area: [74, 84, 196, 44],
    look: 'They were people who told other people what they wanted to hear, for money or advancement. Each has a headset, a plant, and a screen that says YOU’RE DOING AMAZING. None of them has been told the truth since they got here, either.',
    do: ['Talk to staff'],
    chat: (game) =>
      game.is('hung')
        ? [
            '“Can I tell you something?” says the nearest one, taking off the headset. “That scarf doesn’t go with the coat.” There’s a silence. “Oh, that felt *wonderful*.”',
            '“It does get easier,” says another. “I told Marcus about his poetry.”',
          ]
        : [
            '“LOVE the coat,” says the nearest. “Love the purse. Love your *energy*.” You ask if they’ve seen a man in a blue suit. “Love that *question*!”',
            '“You look *so* rested,” says another. It’s midnight, and you’ve been to Hell.',
          ],
    topics: {
      dan: (game) =>
        game.is('hung')
          ? '“He looked terrible,” says the one in the middle, frankly. “I told him he looked great. I’ve been thinking about it.”'
          : '“*Great* guy,” they say. “*Killing* it.” You’re given to understand that everybody is.',
      smell: '“What smell?” they all say, brightly, breathing through their mouths.',
      other: '“*Love* that,” they say.',
    },
  },
  smell: {
    name: 'the smell',
    called: /\b(smell|stink|stench|air|odou?r|vent|ventilation|filth)\b/,
    look: (game) =>
      game.is('hung')
        ? 'Pine. Only pine. The little tree’s turning on its string over the middle cubicle, and you could swear that it was singing.'
        : 'It’s flattery, and it’s been in the pipes since Rome. Your eyes are watering. You’d need something quite heroic to stand up to it.',
  },
  poster: {
    name: 'poster',
    called: /\b(poster|sign|picture)\b/,
    area: [234, 24, 47, 30],
    look: 'YOU ARE GREAT. In the corner: *Results not typical.*',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the elevator',
    called: /\b(back|elevator|seven|left|west|up)\b/,
    area: [18, 92, 34, 8],
    picture: [18, 24, 34, 64],
    stand: [34, 108],
    to: 'elevator',
    arrive: [160, 136],
    look: 'The elevator. He’s waving.',
  },
  {
    id: 'door',
    name: 'the door to Ditch 4',
    called: /\b(door|ditch 4|ditch four|ditch|four|on|down|right|east)\b/,
    area: [284, 92, 32, 8],
    picture: [284, 24, 32, 64],
    stand: [298, 108],
    to: 'ditch',
    arrive: [34, 146],
    look: 'It’s marked 4. You can hear somebody on the other side of it, laughing at his own joke.',
  },
];

export const says = {
  hang: [
    'You hold up the little tree by its string. “*Here?*” it says. It breathes in, all the way down to the cardboard. “Oh, it’s *awful*. Oh, it’s the best thing that has ever happened to me.”',
    'You hang it over the middle cubicle. There’s a pause, as when somebody opens a window in a hospital. Then it’s all pine, right down to the carpet; and one after another, along the row, people put down their headsets.',
  ],
  stopped:
    'You put your scarf over your nose, and make a run at it. You get as far as the first cubicle. “*Stunning* effort,” says somebody, and you have to go back and sit down.',
};

export const hints = (game) =>
  game.is('hung')
    ? [
        'I can breathe again. I don’t, but I could.',
        'The door’s on the far side.',
        'GO TO DITCH FOUR.',
      ]
    : game.has('freshener')
      ? [
          'I said that you’d know.',
          'It asked you to bring it somewhere terrible.',
          'HANG UP THE TREE.',
        ]
      : [
          'We need something to take the edge off that. I’m thinking of pine.',
          'There was a wood on Level Seven, and one of the trees was within reach. The elevator goes up as well: ask him for anything but what you want.',
          'Go back up to the wood, and TAKE THE LITTLE TREE.',
        ];
