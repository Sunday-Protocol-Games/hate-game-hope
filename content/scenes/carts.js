// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { door, hall, sign } from '../art/building.js';
import { hoarders, spenders } from '../art/crowd.js';
import { drawing } from '../../src/picture/sprites.js';

/** The same, for somebody to push. It's only one picture, but the traffic never notices. */
export const CART = [
  drawing(`
.....rrrr..YYYY.....
..BB.rrrr..YYYY.nnn.
.BBBBrrrrmmYYYYnnnnn
.kkkkkkkkkkkkkkkkkkk
..lklklklklklklklkl.
..klklklklklklklklk.
..lklklklklklklklkl.
...kkkkkkkkkkkkkkk..
....k..........k....
....kkkkkkkkkkkk....
....dk........dk....
....kk........kk....`),
];

/** A shopping cart, 24 wide, with whatever they couldn't do without. */
export function cart(pen, x, y, load, near = y) {
  pen
    .near(near)
    .ink('k')
    .poly(x, y - 18, x + 24, y - 16, x + 20, y - 6, x + 4, y - 6)
    .ink('l')
    .poly(x + 2, y - 16, x + 22, y - 15, x + 19, y - 8, x + 5, y - 8);
  pen
    .ink('d')
    .line(x + 7, y - 16, x + 8, y - 8)
    .line(x + 12, y - 16, x + 12, y - 8)
    .line(x + 17, y - 16, x + 16, y - 8);
  pen
    .ink(load)
    .rect(x + 4, y - 23, 8, 7)
    .ink('k')
    .rect(x + 12, y - 25, 7, 9)
    .ink('Y')
    .rect(x + 13, y - 24, 5, 8);
  pen
    .ink('k')
    .line(x + 4, y - 6, x + 20, y - 4)
    .rect(x + 4, y - 3, 3, 3)
    .rect(x + 17, y - 3, 3, 3)
    .near(0);
}

export function paint(pen, game) {
  hall(pen, { wall: 80, lamps: [50, 160, 270], back: 'bk', floor: 'dl' });
  door(pen, 14, 80, { wide: 24, high: 44, paint: 'g', words: '3' });
  sign(pen, 96, 34, 128, ['HAVE', 'WANT'], { ground: 'b', letters: 'Y' });
  // Two lanes, with arrows, and a good deal of what fell off.
  pen.ink('W').rect(0, 112, 320, 1).rect(0, 146, 320, 1);
  for (let x = 6; x < 320; x += 34) pen.ink('Y').rect(x, 129, 16, 2);
  for (const x of [60, 180, 290]) pen.ink('W').poly(x, 117, x + 8, 121, x, 125);
  for (const x of [30, 140, 250]) pen.poly(x + 8, 134, x, 138, x + 8, 142);
  pen.ink('R').rect(108, 124, 4, 3).ink('B').rect(214, 139, 5, 3).ink('G').rect(82, 134, 3, 3);
  // The pay machine, whose name is Plutus. He used to be the god of it.
  pen
    .near(100)
    .ink('k')
    .rect(54, 48, 32, 54)
    .ink('Y')
    .rect(55, 49, 30, 52)
    .ink('n')
    .rect(55, 90, 30, 11);
  pen
    .ink('k')
    .rect(59, 53, 22, 12)
    .ink('g')
    .rect(60, 54, 20, 10)
    .ink('G')
    .rect(63, 57, 3, 2)
    .rect(74, 57, 3, 2)
    .rect(64, 61, 12, 1);
  pen
    .ink('k')
    .rect(62, 70, 2, 7)
    .rect(70, 69, 11, 3)
    .rect(68, 82, 12, 6)
    .ink('d')
    .rect(69, 83, 10, 4);
  if (!game.is('quarter')) pen.ink('W').rect(72, 85, 4, 2);
  pen.near(0);
  // The corral, on the near side, and the door on the far one.
  pen.near(168).ink('k').rect(220, 150, 92, 2).rect(220, 150, 2, 18).rect(310, 150, 2, 18).near(0);
  if (!game.is('cart')) for (const x of [226, 250, 274]) cart(pen, x, 168, 'r');
  else for (const x of [250, 274]) cart(pen, x, 168, 'r');
  door(pen, 276, 80, { wide: 30, high: 46, paint: 'r', words: '5' });
}

/** Up the garage in one lane with everything they kept, and down it in the other with everything they bought. */
export const people = (game, time) => {
  const across = (at, speed) => ((((at + time * speed) % 380) + 380) % 380) - 30;
  return [0, 130, 250].flatMap((at, each) => [
    { drawings: hoarders[each % 2 ? 1 : 0], x: across(at, 34), y: 124 },
    { drawings: CART, x: across(at, 34) + 16, y: 125 },
    { drawings: spenders[each % 2 ? 0 : 1], x: across(at + 60, -30), y: 142, mirrored: true },
    { drawings: CART, x: across(at + 60, -30) - 16, y: 143, mirrored: true },
  ]);
};

export const name = 'Level 4: carts';
export const start = [30, 100];
export const tune = 'march';
export const floor = [[4, 86, 312, 86]];
export const blocks = [
  [52, 86, 36, 15],
  [222, 152, 92, 20],
];
export const dangers = [{ area: [0, 114, 320, 32], death: 'carts' }];
export const guide = [104, 102];

export const look = [
  'Level Four is where they keep the people who wouldn’t let go of it, and the people who couldn’t hold on to it. They push shopping carts at one another, in two lanes, forever. “WHY DO YOU KEEP IT?” shouts one lot. “WHY DO YOU SPEND IT?” shouts the other. The sign says HAVE and WANT.',
  'You’re on the far side of the traffic, by a yellow pay machine. The door to Level Five is just along the wall. Something’s scratching at it from inside, quite low down.',
];

export const things = {
  plutus: {
    name: 'the pay machine',
    called: /\b(pay machine|machine|plutus|kiosk)\b/,
    stand: [70, 106],
    area: [54, 48, 32, 54],
    look: 'PLUTUS, it says, in raised letters. He was the god of money, and now he takes it. On his little screen: PAPE SATÀN, PAPE SATÀN ALEPPE. Nobody has ever known what that means. There’s a button for English, and it says PAPE SATÀN.',
    chat: [
      'PAPE SATÀN ALEPPE, says the machine. PLEASE TAKE YOUR — PLEASE TAKE YOUR — PLEASE.',
      'PAPE SATÀN, it says, more quietly. There’s a rattle in it.',
    ],
    topics: {
      dan: 'D. ALGIERI, says the screen. 31 DAYS. ALWAYS SAYS THANK YOU. PAPE SATÀN.',
      other: 'PAPE SATÀN ALEPPE, it says, and prints you a receipt for asking.',
    },
    do: ['Look in coin return'],
  },
  return: {
    name: 'coin return',
    called: /\b(coin return|return|slot|flap|quarter|coin)\b/,
    stand: [70, 106],
    area: [66, 80, 16, 9],
    look: (game) =>
      game.is('quarter')
        ? 'Nothing. You looked again. Everybody does.'
        : 'A little steel flap. You can never pass one.',
    do: ['Search coin return'],
  },
  carts: {
    name: 'carts',
    called: /\b(carts?|corral|trolley|shopping cart)\b/,
    area: [220, 146, 92, 26],
    look: 'There’s a line of carts, chained nose to tail, on the other side of the traffic, where you’d have to be in order to want one. A sign says 25 CENTS. YOU GET IT BACK. *Somebody* gets it back.',
  },
  souls: {
    name: 'the people with carts',
    called: /\b(people|souls|hoarders?|spenders?|shoppers?|traffic|lanes?|crowd)\b/,
    area: [0, 94, 320, 50],
    isAllOver: true,
    look: 'One lane has kept everything: string, lids, the good china that was too good to use. The other has bought it all twice. They crash, they shout, they turn around, and they do it again. You’ve had both of them as clients.',
    chat: [
      '“WHY DO YOU KEEP IT?” shouts a man with eleven toasters. You realize that he isn’t talking to you, and never will be.',
      '“I MIGHT NEED IT!” shouts a woman with a cart full of twist ties.',
    ],
    topics: {
      dan: '“HE HAD ONE SANDWICH,” somebody shouts, going by. “ONE!” They’re still shocked.',
      other: '“WHY DO YOU ASK?” they shout; and then, going the other way, “WHY DON’T YOU?”',
    },
  },
  sign: {
    name: 'sign',
    called: /\b(sign)\b/,
    area: [96, 34, 128, 23],
    look: 'HAVE on one line, and WANT on the next. The arrows have been painted over so often that it’s anybody’s guess.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to Room 3',
    called: /\b(back|room 3|three|up|left|west)\b/,
    area: [12, 82, 28, 6],
    picture: [12, 22, 28, 58],
    stand: [28, 94],
    to: 'committee',
    arrive: [286, 114],
    look: 'The way back to Room 3.',
  },
  {
    id: 'door',
    name: 'the door to 5',
    called: /\b(door|on|down|five|level five|level 5|right|east)\b/,
    area: [274, 82, 34, 6],
    picture: [274, 20, 34, 60],
    stand: [290, 94],
    to: 'lilliput',
    arrive: [40, 148],
    look: 'A red door with a 5 on it. The scratching stops when you look.',
  },
];

export const says = {
  quarter:
    'You put two fingers through the flap, not hoping for anything, and there’s a quarter. It’s ridiculous how happy that makes you. You look around for somebody to show it to, and then you remember.',
  noQuarter: 'You’ve had it. You put your fingers in again regardless.',
  stuck: [
    'You push the door. It opens an inch, and stops, on a chain; and in the gap, at the height of your ankle, is a very small man in a very small hat, with a very large ledger. He says something in a voice like a wristwatch.',
    'You bend down. “Toll,” he says. “One silver moon.” He holds his arms out as wide as they go, to show you the size of it. It’s about as big as a quarter.',
  ],
  pay: 'You lay the quarter on the floor. Six of them come out and roll it away, singing. The chain comes off. “Mind your feet,” says the small man, with feeling.',
  cross:
    'You look at the gap between a man with eleven toasters and a woman with thirty lamps, and you decide that you aren’t in such a hurry as that.',
};

export const hints = (game) =>
  game.is('toll')
    ? [
        'The door’s open. Do look where you step.',
        'It’s the door marked 5.',
        'GO TO THE DOOR TO 5.',
      ]
    : game.has('quarter')
      ? [
          'I think that you’ve found the moon.',
          'The small gentleman at the door would like it.',
          'GIVE QUARTER to him: GO TO THE DOOR TO 5.',
        ]
      : [
          'That door has somebody behind it. I should try it, and hear what they want.',
          'Everybody looks in the coin return. Everybody.',
          'LOOK IN COIN RETURN. Then GO TO THE DOOR TO 5.',
        ];
