// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { car, column, hall, sign } from '../art/building.js';
import { minotaur } from '../art/crowd.js';

/** Row 7G, or 7C. The labyrinth was built to keep something in, and then somebody added bays. */
export function paint(pen, game) {
  hall(pen, { wall: 86, lamps: [60, 160, 260], back: 'nk', floor: 'ln' });
  // Walls that turn into other walls.
  for (const [x, high, wide] of [
    [60, 40, 44],
    [118, 46, 30],
    [168, 38, 52],
    [236, 44, 30],
  ]) {
    pen
      .ink('k')
      .rect(x - 1, 88 - high, wide + 2, high)
      .ink('nl', 6)
      .rect(x, 89 - high, wide, high - 2)
      .ink('k')
      .rect(x + wide - 9, 96 - high, 8, high - 8);
  }
  sign(pen, 122, 24, 26, ['7G'], { ground: 'n', letters: 'Y' });
  sign(pen, 176, 24, 26, ['7C'], { ground: 'n', letters: 'Y' });
  sign(pen, 64, 24, 30, ['EXIT'], { ground: 'r' });
  sign(pen, 238, 24, 30, ['EXIT'], { ground: 'r' });
  // Every arrow there has ever been.
  pen
    .ink('W')
    .poly(90, 132, 100, 126, 100, 130, 114, 130, 114, 134, 100, 134, 100, 138)
    .poly(236, 126, 226, 120, 226, 124, 212, 124, 212, 128, 226, 128, 226, 132)
    .poly(160, 170, 154, 162, 158, 162, 158, 152, 162, 152, 162, 162, 166, 162);
  // It's right behind him. It's been right behind him the whole time.
  if (!game.is('parked')) car(pen, 190, 112, ['n', 'k']);
  else car(pen, 190, 112, ['n', 'k'], { lit: true });
  pen.near(112).ink('k').rect(190, 92, 20, 8).ink('l').rect(191, 93, 18, 6).near(0);
  column(pen, 36, 168, { top: 0, wide: 26, band: 'n', words: '7' });
  pen
    .ink('k')
    .rect(292, 34, 28, 54)
    .ink('l')
    .rect(294, 36, 26, 52)
    .ink('d')
    .rect(306, 36, 2, 52)
    .ink('Y')
    .rect(296, 30, 24, 4);
}

export const people = (game) => [
  {
    drawings: minotaur,
    x: game.is('parked') ? 178 : 222,
    y: game.is('parked') ? 128 : 152,
    every: 1.4,
    mirrored: game.is('parked'),
  },
];

export const name = 'Level 7: the maze';
export const start = [64, 150];
export const tune = 'tango';
export const floor = [
  [4, 104, 312, 68],
  [286, 92, 34, 20],
];
export const blocks = (game) => [
  [22, 158, 28, 12],
  [188, 104, 66, 10],
  game.is('parked') ? [168, 116, 20, 10] : [210, 144, 24, 10],
];
export const guide = [92, 160];

export const look = (game) =>
  game.is('parked')
    ? 'It’s a maze of bays, all of them numbered, and none in order. The Minotaur’s leaning on his truck with a very small cow in the crook of his arm. The elevator’s on the right.'
    : [
        'You’re in the labyrinth. It was built to keep one thing in, and afterward they put in parking. It has two exit signs, and they point at each other.',
        'In the middle a man with the head of a bull is walking in a circle, in short sleeves and a tie. He’s pressing something small with a very large thumb, and saying “Come *on*,” and he’s close to tears. Beyond him’s an elevator.',
      ];

export const things = {
  minotaur: {
    name: 'the Minotaur',
    called: /\b(minotaur|bull|man|monster|beast|horns)\b/,
    who: 'minotaur',
    stand: [184, 156],
    area: [208, 118, 28, 38],
    look: (game) =>
      game.is('parked')
        ? 'He looks ten years younger, or two thousand nine hundred and ninety.'
        : 'He’s seven feet tall, with horns, and has a lanyard, and has plainly been crying. He sees something red out of the corner of his eye, which is your dress, and breathes in; and then he shuts his eyes and counts.',
    refuses: 'That’s real nice of you. I don’t think that I can take in anything else today.',
    do: ['Talk to Minotaur'],
    chat: (game) =>
      game.is('parked')
        ? [
            'Her name’s Dolores. I asked her.',
            'It was *right there*. Don’t tell anybody. I mean, tell your husband, he looked for it with me for a week.',
          ]
        : game.is('calm')
          ? [
              'She’s so *small*. Hey. Hey, you. I’m a cow too, kind of. On my mother’s side.',
              'It’s this thing, for the truck. The button’s made for regular thumbs. I press it, and I get the *trunk*, or I get nothing. Could you try it? You’ve got nice little hands.',
            ]
          : [
              'Ma’am, please don’t come close, I’m having a day. I’m having about three thousand years of a day. I know I left it in 7G. Or 7C! They *sound the same!*',
              'I see red and I go. I don’t mean to. I go right through walls, and then the walls are different, and then where am I? I just need something to — I don’t know. Look at. That isn’t a wall.',
            ],
    topics: {
      dan: 'Dan? Dan’s great. He walked around with me every lunchtime for a week, looking. He said that you don’t find it any faster by being mad at yourself. And then he kind of stopped, and went and sat in his car.',
      car: 'It’s a pickup. It’s brown. It’s got a dent from every wall here.',
      fob: 'I can’t work the button. It’s so *little*.',
      hell: 'I’m not being punished. I just work here.',
      bea: 'You do taxes? I had a guy. I ate him. That was before I got help.',
      stamps: 'I’ve got the stamp, sure. It’s on my keys. If I could just get in the *truck*.',
      cow: 'Is that — is that a real one?',
      other: 'I can’t think about that right now, I’m sorry.',
    },
  },
  fob: {
    name: 'his keys',
    called: /\b(fob|key ?fob|keys?|button|remote|his keys|clicker)\b/,
    stand: [198, 156],
    look: (game) =>
      game.is('parked')
        ? 'He’s hung them on his own horn, so that he’ll know where they are.'
        : 'It’s an ordinary key fob, with a button the size of a lentil, in a hand the size of a ham.',
    do: ['Push button on keys'],
  },
  truck: {
    name: 'truck',
    called: /\b(truck|pickup|car|cars)\b/,
    area: [190, 87, 62, 25],
    look: (game) =>
      game.is('parked')
        ? 'A brown pickup, with its lamps on, exactly where it’s always been.'
        : 'There’s a brown pickup truck about eight feet behind him. You look at it, and at him, and at the truck. You’re married. You know that this has to be handled carefully.',
  },
  signs: {
    name: 'signs',
    called: /\b(signs?|arrows?|exit signs?|7g|7c|maze|labyrinth|walls?)\b/,
    area: [64, 24, 140, 14],
    look: '7G, 7C, EXIT, EXIT. You’ve seen forms like this. It was laid out by a man named Daedalus, who was then locked in it.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the wood',
    called: /\b(back|wood|woods|trees|left|west|up)\b/,
    area: [4, 106, 8, 44],
    picture: [0, 86, 12, 90],
    stand: [18, 134],
    to: 'trees',
    arrive: [310, 126],
    look: 'Back to the wood.',
  },
  {
    id: 'elevator',
    name: 'the elevator',
    called: /\b(elevator|lift|on|down|right|east|geryon)\b/,
    area: [292, 92, 28, 8],
    picture: [292, 30, 28, 58],
    stand: [302, 112],
    to: 'elevator',
    arrive: [60, 140],
    look: 'A steel door, with a brass arrow over it that points down.',
  },
];

export const says = {
  cow: [
    'You take the cow out of your pocket, and hold her up on your hand. She says “Moo.” It’s about as loud as a watch.',
    'The Minotaur stops. He bends down until one enormous wet eye is level with her. She looks into it, and goes on chewing.',
    { says: 'Oh. Oh, hey. Oh, look at your little *feet*.', who: 'minotaur' },
    'He takes her in both hands, and sits down on the floor. All the walls in the building seem to let go a little. After a while, without looking up, he holds his keys out to you.',
  ],
  press: [
    'You take the key fob, and press the button once, with your thumb. Eight feet behind him, a truck says *boop-boop*, and turns on its lights.',
    'He doesn’t turn around straight away. “It’s right behind me,” he says. “Isn’t it.” You say that they do move them around. You say that it could have happened to anybody.',
    {
      says: 'That’s what Dan said that you’d say. He said, “My wife would find it in a minute, and she’d never let on.” Here. Here, let me stamp that. And you tell him, okay? You tell him that I found it.',
      who: 'minotaur',
    },
  ],
  notYet:
    'You reach for the keys. He sees the sleeve of a red dress, and all the breath goes into him at once. You take your hand back, slowly. He needs something else to look at first.',
  stopped: {
    says: 'Don’t run! Please don’t run, I can’t help it if people run. Just go slow, or, or stay there. I’m counting. I’m at four.',
    who: 'minotaur',
  },
  tell: 'You say, as lightly as you can, that there’s a truck behind him. “That’s what they *want* me to think,” he says. No; he’ll have to hear it for himself.',
};

export const hints = (game) =>
  game.is('parked')
    ? [
        'He’ll be all right now.',
        'The elevator’s on the right. Be careful of the operator. He has an honest face.',
        'GO TO THE ELEVATOR.',
      ]
    : game.is('calm')
      ? [
          'It isn’t lost. It’s only that he can’t press the button.',
          'He’s holding out his keys to you.',
          'PUSH THE BUTTON ON HIS KEYS.',
        ]
      : [
          'He’s only upset. He needs something gentle to look at, preferably of his own kind.',
          'You have a cow.',
          'GIVE COW TO MINOTAUR.',
        ];
