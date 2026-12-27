// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { car, column, hall, sign } from '../art/building.js';
import { angry } from '../art/crowd.js';

/** The ramp between Five and Six is one lane wide, and there are two cars on it. */
export function paint(pen, game) {
  hall(pen, { wall: 82, lamps: [40, 160, 280], back: 'rk', tint: 'kkr', floor: 'dn' });
  sign(pen, 116, 34, 88, ['ONE LANE', 'YIELD TO OTHER'], { ground: 'Y', letters: 'k' });
  // The marsh, along the wall, with the sulkers in it, up to their hats.
  pen.fade('kg', 0, 82, 320, 18).ink('g').specks(60, 0, 84, 320, 14, 6);
  for (const [x, hat] of [
    [52, 'n'],
    [96, 'k'],
    [214, 'b'],
    [262, 'd'],
  ])
    pen
      .ink('k')
      .rect(x - 7, 89, 15, 2)
      .ink(hat)
      .rect(x - 4, 84, 9, 5)
      .ink('G')
      .oval(x, 93, 10, 1);
  pen.ink('G').oval(150, 92, 2, 1).oval(158, 88, 1, 1).oval(240, 94, 2, 1);
  pen.ink('W').rect(0, 100, 320, 2).rect(0, 142, 320, 2);
  if (game.is('jam')) {
    car(pen, 6, 134, ['r', 'n'], { lit: true });
    car(pen, 250, 134, ['b', 'k'], { left: true, lit: true });
  } else {
    car(pen, 92, 134, ['r', 'n'], { lit: true });
    car(pen, 160, 134, ['b', 'k'], { left: true, lit: true });
    // What there is between them, after all this time.
    pen.ink('Y').line(156, 112, 150, 104).line(158, 111, 158, 102).line(160, 112, 166, 104);
  }
  // The public address, which reaches everybody.
  column(pen, 40, 160, { top: 0, wide: 26, band: 'r', words: '5' });
  pen
    .near(160)
    .ink('k')
    .rect(33, 72, 15, 26)
    .ink('l')
    .rect(34, 73, 13, 24)
    .ink('k')
    .oval(40, 80, 4, 4)
    .ink('d')
    .oval(40, 80, 3, 3)
    .ink('r')
    .rect(38, 89, 5, 4)
    .near(0);
  pen.ink('k').rect(286, 40, 34, 44).fade('kR', 289, 43, 31, 41).ink('Y').textMiddle('6', 305, 32);
}

export const people = (game) =>
  game.is('jam')
    ? [
        { drawings: angry[0], x: 82, y: 138 },
        { drawings: angry[1], x: 238, y: 138, mirrored: true },
      ]
    : [
        { drawings: angry[0], x: 138, y: 142, every: 0.5 },
        { drawings: angry[1], x: 178, y: 142, every: 0.4, mirrored: true },
      ];

export const name = 'Level 5: the ramp';
export const start = [70, 152];
export const tune = 'tango';
export const floor = (game) =>
  game.is('jam')
    ? [[4, 102, 312, 70]]
    : [
        [4, 146, 312, 26],
        [4, 102, 84, 60],
      ];
export const blocks = [[26, 150, 28, 12]];
export const guide = [90, 166];

export const look = (game) =>
  game.is('jam')
    ? 'The ramp’s clear. The red car has backed up, and so has the blue one, and each driver’s waving the other through. They’ve been doing it for some time. They may have a new problem. The way to Level Six is on the right.'
    : [
        'Here’s the ramp to Level Six. It’s one lane wide, and there are two cars on it, nose to nose. Both have the right of way. Their drivers are out on the road, shouting, with their hats off. They’ve been there since 1974.',
        'Along the wall is a marsh, and in the marsh, up to their hats, sit those who were just as angry, and said that they were *fine*. On the column by you is a public address box, with a button.',
      ];

export const things = {
  drivers: {
    name: 'the drivers',
    called: /\b(drivers?|men|people|angry|shouters?|argument|right of way)\b/,
    stand: [140, 152],
    area: [126, 104, 66, 40],
    look: (game) =>
      game.is('jam')
        ? 'They’re called Ron and Walter. It had never come up.'
        : 'One’s in a white shirt and one’s in a blue one. They’ve worn two grooves in the concrete. You can tell that neither can remember where it was that he was going.',
    chat: (game) =>
      game.is('jam')
        ? [
            '“After you,” says Ron. “No, no,” says Walter. “After *you*.”',
            '“I had a wife who read to me,” says Walter. “I’d just like to sit here a moment, if nobody’s behind me.”',
          ]
        : [
            '“I WAS HERE FIRST,” says the one in white, to you, to the other man, and to the ceiling. “I had my BLINKER on!”',
            '“HE had his blinker on,” says the one in blue. “In NINETEEN SEVENTY-FOUR.” They can’t hear you. They can’t hear anything that isn’t louder than they are.',
          ],
    topics: {
      dan: '“That guy WAVED at me,” they both say, as if it had been the last straw.',
      other: '“WHAT?” they say. “WHAT?” You’d need to be a good deal louder than this.',
    },
  },
  sulkers: {
    name: 'hats in the marsh',
    called: /\b(hats?|marsh|sulkers?|sullen|swamp|bubbles?|water|mud)\b/,
    area: [0, 82, 280, 16],
    look: 'There are hats on the surface, and under each hat somebody’s sitting quite still. Bubbles come up. You lean over. The bubbles say *I’m fine*. They say *no, nothing’s wrong*. They say *do whatever you want*. You’ve made that very bubble yourself. You’ve heard Dan make it, this spring, over the soup.',
    chat: [
      '*I’m fine*, says a bubble.',
      '*It doesn’t matter*, says another, and it goes all the way across the marsh, and nobody asks it.',
    ],
    topics: {
      dan: 'The bubbles stop for a moment. *He sat with us*, says one, at last. *He was fine too.*',
      other: '*Nothing*, says a bubble. *Why?*',
    },
  },
  speaker: {
    name: 'public address',
    called: /\b(public address|address|speaker|microphone|mic|pa|intercom|loudspeaker|button)\b/,
    stand: [48, 166],
    area: [32, 71, 17, 28],
    look: 'PUBLIC ADDRESS. HOLD BUTTON AND SPEAK. It reaches every level. It’s for announcements about headlights.',
    do: ['Push button'],
  },
  cars: {
    name: 'cars',
    called: /\b(cars?|red car|blue car)\b/,
    area: [92, 109, 130, 25],
    look: 'A red one and a blue one, and their bumpers have grown together a little. Neither of them is Dan’s.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the little town',
    called: /\b(back|town|left|west|up|little town)\b/,
    area: [4, 104, 8, 36],
    picture: [0, 100, 6, 70],
    stand: [16, 144],
    to: 'lilliput',
    arrive: [272, 158],
    look: 'The way back to the little town.',
  },
  {
    id: 'ramp',
    name: 'the ramp to 6',
    called: /\b(ramp|on|down|six|level six|level 6|right|east|door)\b/,
    area: [300, 102, 20, 68],
    picture: [286, 28, 34, 56],
    stand: [288, 152],
    to: 'dis',
    arrive: [72, 152],
    look: 'It goes down to Level Six, and there’s a red light on the walls, and somebody’s typing.',
  },
];

/** For somebody who'd rather not type: some things that a queen might say. */
export const offers = (game) =>
  game.is('reading') && !game.is('jam')
    ? ['“Then don’t tell me.”', '“Tell me anyway.”', '“I knew by lunchtime.”']
    : [];

export const says = {
  stopped:
    'There’s no room to pass. You try to squeeze by, and are told by both of them, at the top of their voices, that there’s a LINE. It’s them.',
  button:
    'You hold down the button. “Excuse me,” you say; and all over the building nine hundred thousand people look up. You’d meant to have something ready. You let go of it. It wants to be something worth stopping for.',
  noBook: 'You’ve nothing with you to read that would stop a fight. It wants a story.',
  paper:
    'You hold down the button, and read them the news. TAXES DUE TOMORROW. It doesn’t calm anybody.',
  begin: [
    'You hold down the button, open the book where it opens by itself, and begin. You’ve got a good voice for it. You read to Dan, the winter that his back was out, and you’d forgotten that until now.',
    '*“‘My lord,’ said the Queen, ‘you’ve been somewhere all day, and I don’t think that it was hunting.’ And Lancelot looked at his hands.”*',
    'The one in white stops with his mouth open. The one in blue says “Shh,” to nobody. In the marsh, one at a time, the hats come up, with faces under them.',
    '*“‘I thought,’ said he, ‘that if I told you, it would be true.’ She put down her sewing. And then she said—”*',
    'And that’s where the page has been torn out.',
  ],
  ask: 'Nobody’s honking. Nobody’s breathing, though down here that isn’t much to go by. “*Well?*” says the man in white. “What did she say?” They’re all looking up at the loudspeaker. (There isn’t any more. You’ll have to say how it ends: type what the Queen says, or choose it under “Do …”.)',
  after: [
    'It’s very quiet. Then someone in the marsh begins to cry, properly, out loud, like somebody taking off tight shoes. The hat next to him says, “I’m not fine either, actually.”',
    '“Go ahead,” says the man in white. “What?” says the man in blue. “I said go ahead. I’ve been here since 1974. I don’t even like where I was going.” They both back up. It takes them eleven seconds.',
    'They argue a little about who’s to stamp your ticket, and then they do it together. The fifth box says *Both of you*.',
  ],
  again: 'You read it to them again. They want the same ending. They join in.',
};

export const hints = (game) =>
  game.is('jam')
    ? [
        'I’ve never been able to do that with one of mine. But then, mine has a good deal of stabbing.',
        'The ramp’s clear.',
        'GO DOWN.',
      ]
    : game.is('reading')
      ? [
          'It’s your ending. I shouldn’t dream of helping.',
          'Whatever she’d say. Whatever *you* would.',
          'Type anything that the Queen might say, and press Enter.',
        ]
      : [
          'They can’t hear anything quieter than themselves. But there’s that box on the column.',
          'Francesca gave you a book. She always said that it could stop a person in their tracks.',
          'READ THE BOOK. The button’s by your hand.',
        ];
