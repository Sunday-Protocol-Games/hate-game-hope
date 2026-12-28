// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { column, hall, parked, sign, spaces, stairs } from '../art/building.js';

/** An animal's face, on a board. So that you'll remember where you parked. */
function beast(pen, x, y, kind) {
  if (kind === 'leopard') {
    pen
      .ink('Y')
      .oval(x, y, 9, 8)
      .oval(x - 8, y - 7, 3, 3)
      .oval(x + 8, y - 7, 3, 3)
      .ink('n')
      .specks(20, x - 8, y - 7, 17, 12, 4);
  } else if (kind === 'lion') {
    pen
      .ink('n')
      .oval(x, y, 12, 11)
      .ink('Y')
      .oval(x, y + 1, 8, 7);
  } else {
    pen
      .ink('l')
      .poly(
        x - 10,
        y - 11,
        x - 3,
        y - 6,
        x + 3,
        y - 6,
        x + 10,
        y - 11,
        x + 9,
        y + 2,
        x,
        y + 11,
        x - 9,
        y + 2,
      )
      .ink('d')
      .poly(x - 9, y - 9, x - 5, y - 6, x - 8, y - 2)
      .poly(x + 9, y - 9, x + 5, y - 6, x + 8, y - 2);
  }
  pen
    .ink('k')
    .rect(x - 5, y - 2, 3, 2)
    .rect(x + 3, y - 2, 3, 2)
    .rect(x - 1, y + 3, 3, 2)
    .ink('W')
    .rect(x - 5, y - 2, 1, 1)
    .rect(x + 3, y - 2, 1, 1);
  if (kind === 'wolf')
    pen
      .ink('W')
      .rect(x - 3, y + 6, 1, 2)
      .rect(x + 3, y + 6, 1, 2);
}

/** Level One. The columns go on like trees, and each part of it has an animal. */
export function paint(pen, game) {
  hall(pen, { wall: 90, lamps: [40, 150, 270] });
  spaces(pen, 92, 22, [76, 118, 160, 202, 244]);
  // The farther columns, which are only drawn, and the dark between them.
  for (const x of [84, 126, 194, 236, 278])
    pen
      .ink('k')
      .rect(x - 7, 30, 14, 62)
      .ink('dk', 5)
      .rect(x - 6, 30, 5, 62);
  parked(pen, 92, 108, ['r', 'n']);
  parked(pen, 214, 104, ['b', 'k']);
  // The stairs up, on the left.
  pen.ink('k').rect(22, 40, 40, 50).fade('ddl', 24, 42, 36, 48);
  stairs(pen, 24, 90, 36, 9, { up: true });
  sign(pen, 24, 30, 36, ['UP'], { ground: 'g' });
  // The ramp down, in the middle, and the way it breathes.
  pen
    .ink('k')
    .poly(156, 104, 212, 104, 230, 128, 138, 128)
    .fadeIn('kkr', 159, 106, 209, 106, 224, 126, 144, 126);
  pen.ink('Y').poly(180, 112, 188, 112, 188, 118, 193, 118, 184, 125, 175, 118, 180, 118);
  sign(pen, 161, 60, 46, ['LEVELS', '2 TO 9'], { ground: 'r' });
  // The attendant's booth, and the door to the waiting room.
  pen
    .ink('k')
    .rect(0, 58, 18, 62)
    .ink('g')
    .rect(0, 60, 16, 58)
    .ink('Y')
    .rect(0, 68, 12, 20)
    .ink('n')
    .rect(0, 88, 14, 3);
  pen
    .ink('k')
    .rect(292, 42, 28, 50)
    .ink('W')
    .rect(294, 44, 26, 48)
    .ink('Wl', 6)
    .rect(294, 60, 26, 32)
    .ink('b')
    .text('WAIT', 296, 48)
    .ink('k')
    .rect(296, 68, 2, 5);
  // The nearer ones, with the animals.
  for (const [x, y, kind, band] of [
    [82, 142, 'leopard', 'g'],
    [128, 156, 'lion', 'r'],
    [254, 146, 'wolf', 'b'],
  ]) {
    column(pen, x, y, { top: 0, wide: 32, band });
    pen
      .near(y)
      .ink('k')
      .rect(x - 15, y - 78, 30, 30)
      .ink(band)
      .rect(x - 14, y - 77, 28, 28);
    beast(pen, x, y - 63 + (game.is('virgil') ? 1 : 0), kind);
    pen.ink('W').textMiddle({ leopard: 'LPRD', lion: 'LION', wolf: 'WOLF' }[kind], x, y - 40);
  }
  pen.near(0);
}

export const name = 'Level 1: the columns';
export const start = [52, 122];
export const tune = 'muzak';
export const floor = [[4, 96, 312, 76]];
export const blocks = [
  [64, 134, 36, 10],
  [110, 148, 36, 10],
  [236, 138, 36, 10],
  [89, 96, 46, 13],
  [211, 96, 46, 9],
];

export const look = [
  'Level One. The columns stand around you like trees, and it’s dark between them, and you’ve no idea which way you came. You’re told that this is common, about halfway.',
  'Each part has an animal painted on it, so that you’ll remember where you parked: the LEOPARD, the LION, and the WOLF. A ramp goes down between them. There’s a green booth on the left, and a white door on the right that says WAIT.',
];

export const things = {
  leopard: {
    name: 'leopard',
    called: /\b(leopard)\b/,
    stand: [104, 146],
    area: [68, 65, 28, 28],
    look: (game) =>
      game.is('virgil')
        ? 'A leopard, in house paint. She’s looking the other way, rather pointedly.'
        : 'A leopard, in house paint, very quick about the eyes. She wasn’t facing you before.',
  },
  lion: {
    name: 'lion',
    called: /\b(lion)\b/,
    stand: [152, 160],
    area: [114, 79, 28, 28],
    look: (game) =>
      game.is('virgil')
        ? 'A lion, in house paint, with his chin on his paws.'
        : 'A lion, in house paint. He has his head up, and looks hungry, and you’d swear that the air was afraid of him.',
  },
  wolf: {
    name: 'wolf',
    called: /\b(wolf|she ?wolf)\b/,
    stand: [228, 150],
    area: [240, 69, 28, 28],
    look: (game) =>
      game.is('virgil')
        ? 'A wolf, in house paint, lying down. You’d almost say that she was sorry.'
        : 'A wolf, in house paint. She’s thin, and looks as if she had wanted everything, and had got some of it, and it hadn’t helped.',
  },
  animals: {
    name: 'animals',
    called: /\b(animals?|beasts?|paintings?|pictures?|columns?|trees?|pillars?)\b/,
    look: 'A leopard, a lion and a wolf, one to a column. People take a picture of the column so that they’ll find their car again, and then, down here, they lose the phone.',
  },
  cars: {
    name: 'cars',
    called: /\b(cars?|red car|blue car)\b/,
    area: [92, 81, 40, 27],
    look: 'Neither of them is yours. Yours is gray, and has a dent, and a sticker from a lake.',
  },
};

export const exits = [
  {
    id: 'upstairs',
    name: 'stairs up',
    called: /\b(stairs|steps|up|gate|back)\b/,
    area: [24, 92, 36, 7],
    picture: [24, 30, 36, 62],
    stand: [42, 104],
    to: 'gate',
    arrive: [168, 116],
    look: 'The stairs up, to the rain.',
  },
  {
    id: 'ramp',
    name: 'ramp down',
    called: /\b(ramp|down|level two|level 2|levels?|river)\b/,
    area: [152, 106, 64, 20],
    picture: [146, 104, 82, 24],
    stand: [184, 132],
    to: 'river',
    arrive: [40, 128],
    look: 'The ramp goes down to Levels Two through Nine, and there’s a warm red light at the end of it, as there is in some restaurants.',
  },
  {
    id: 'booth',
    name: 'booth',
    called: /\b(booth|green|attendant|office|left|west)\b/,
    area: [0, 96, 14, 40],
    picture: [0, 60, 16, 76],
    stand: [22, 122],
    to: 'booth',
    arrive: [250, 142],
    look: 'A green booth, with a lit window and nobody in it.',
  },
  {
    id: 'limbo',
    name: 'waiting room',
    called: /\b(waiting room|wait|white door|door|limbo|right|east)\b/,
    area: [296, 92, 24, 12],
    picture: [294, 44, 26, 48],
    stand: [304, 110],
    to: 'limbo',
    arrive: [40, 140],
    look: 'A white door that says WAIT. It doesn’t say for what.',
  },
];

export const guide = [284, 134];

export const says = {
  first:
    'You start down the ramp. On the column to your left, the LEOPARD turns her head. It’s only paint. You stop anyway, and find that you’ve taken a step back.',
  second:
    'You try again, at a brisker pace. The LION has put his head up. There’s no sound at all, except that you can hear him not making one. You’ve taken three steps back.',
  third: [
    'This time it’s the WOLF, and she comes to the very edge of the paint, and looks at you as if she knew exactly what you were worried about. You back up until there’s a column behind you. Then the column says “Excuse me.”',
  ],
  meet: [
    'I do beg your pardon. I’ve been standing here for some time, thinking how to begin, and then you reversed into me. I’m Virgil. I was a poet. I’ve been dead for two thousand and forty-five years, but I know the building.',
    'You’re looking for somebody who went down. People generally are. A lady upstairs telephoned about you: she said that you’d be cross, and that you’d read all the signs, and that I was to stay with you as far as I can.',
    'Never mind these three. They’re only here to help you remember where you left things.',
  ],
  after:
    'He says a few words to the wolf, in Latin, in the voice that one uses to a dog on somebody else’s sofa. She lies down. (Virgil’s with you now. ASK VIRGIL ABOUT anything, or type HINT.)',
};

export const hints = (game) =>
  game.is('virgil')
    ? [
        'There’s a good deal on this level that’s worth a look before we go down. People leave things in that booth.',
        'The gentlemen in the waiting room are friends of mine. They have something that the ferryman will want.',
        'The booth’s on the left, and the waiting room’s on the right. After those, GO DOWN the ramp.',
      ]
    : [
        'You want to go down, and three painted animals would rather that you didn’t. It’s only paint.',
        'Keep trying the ramp. Somebody is bound to notice.',
        'GO DOWN, and again, and again.',
      ];
