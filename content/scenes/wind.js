// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { sign } from '../art/building.js';
import { lovers } from '../art/crowd.js';

/** The ventilation level. The lustful are blown about here forever, by a fan that was meant for the fumes. */
export function paint(pen, game) {
  pen.near(0).fade('bkb', 0, 0, 320, 96).ink('dk', 5).rect(0, 0, 320, 14);
  for (let x = 0; x < 320; x += 64)
    pen
      .ink('k')
      .rect(x, 0, 6, 96)
      .ink('dk', 6)
      .rect(x + 1, 0, 3, 96);
  pen
    .ink('c')
    .wide(1, 0, 34, 60, 30, 130, 38, 200, 32)
    .wide(1, 40, 58, 110, 52, 180, 60, 230, 54)
    .wide(1, 0, 78, 80, 74, 150, 80);
  // The fan, in its cage, as big as a house.
  pen
    .ink('k')
    .oval(272, 54, 46, 44)
    .ink('dk', 7)
    .oval(272, 54, 43, 41)
    .ink('k')
    .oval(272, 54, 39, 37);
  const turn = game.is('fan') ? 0.3 : 0;
  for (let blade = 0; blade < 4; blade++) {
    const at = turn + (blade * Math.PI) / 2;
    const [x, y] = [Math.cos(at), Math.sin(at)];
    pen
      .ink(game.is('fan') ? 'l' : 'ld', 6)
      .poly(
        ...[
          272 + x * 4 - y * 5,
          54 + y * 4 + x * 5,
          272 + x * 36 - y * 13,
          54 + y * 34 + x * 13,
          272 + x * 36 + y * 3,
          54 + y * 34 - x * 3,
          272 + x * 4 + y * 5,
          54 + y * 4 - x * 5,
        ].map(Math.round),
      );
  }
  pen.ink('k').oval(272, 54, 7, 7).ink('l').oval(272, 54, 5, 5).ink('d').oval(272, 54, 2, 2);
  pen.ink('d');
  for (const x of [240, 256, 288, 304]) pen.line(x, 16, x, 92);
  if (game.is('fan'))
    pen
      .ink('k')
      .wide(3, 236, 84, 296, 26)
      .ink('d')
      .line(238, 83, 296, 27)
      .ink('n')
      .wide(2, 296, 26, 302, 22, 304, 27);
  sign(pen, 96, 20, 76, ['VENTILATION', 'HOLD ON'], { ground: 'Y', letters: 'k' });
  pen.fade('dlk', 0, 96, 320, 80).ink('k').rect(0, 95, 320, 1);
  for (let x = 0; x < 340; x += 40) pen.ink('k').line(x, 96, (x - 160) * 1.6 + 160, 176);
  // The bench that they can sit on, once it stops.
  pen
    .near(128)
    .ink('k')
    .rect(112, 112, 74, 4)
    .rect(116, 116, 4, 14)
    .rect(178, 116, 4, 14)
    .ink('g')
    .rect(113, 110, 72, 4)
    .near(0);
  // Things that have been going around.
  if (!game.is('fan'))
    pen
      .ink('W')
      .rect(60, 44, 6, 8)
      .rect(186, 70, 7, 5)
      .ink('r')
      .poly(28, 60, 40, 56, 36, 64)
      .ink('k')
      .rect(212, 26, 9, 2)
      .rect(214, 22, 5, 4);
  // The way on.
  pen.ink('k').rect(196, 58, 28, 40).fade('kn', 198, 60, 24, 36).ink('W').textMiddle('3', 210, 48);
}

export const people = (game, time) =>
  game.is('fan')
    ? [
        { drawings: lovers[0], x: 134, y: 126, near: 130 },
        { drawings: lovers[1], x: 160, y: 126, near: 130, mirrored: true },
      ]
    : [
        {
          drawings: lovers[0],
          x: 110 + Math.sin(time * 0.9) * 46,
          y: 88 + Math.sin(time * 1.7) * 9,
          near: 200,
        },
        {
          drawings: lovers[1],
          x: 128 + Math.sin(time * 0.9 - 0.3) * 46,
          y: 86 + Math.sin(time * 1.7 - 0.5) * 9,
          mirrored: true,
          near: 200,
        },
      ];

export const name = 'Level 2: the wind';
export const start = [34, 142];
export const tune = 'march';
export const weather = (game) => (game.is('fan') ? null : 'wind');
export const floor = [[4, 100, 312, 72]];
export const blocks = [[110, 114, 76, 15]];
export const guide = [66, 124];

export const look = (game) =>
  game.is('fan')
    ? 'It’s quiet. All sorts of things have come down at last: hats, love letters, a tuba. Francesca and Paolo are sitting on the bench, holding hands, and looking at the floor as if it were the sea. The door to Level Three is by the fan.'
    : [
        'A wind goes around and around this level, and there are people in it. They loved unwisely, and are blown about forever; or, in the words of the sign, VENTILATION, HOLD ON. At the far end is a fan as big as a house, in a cage.',
        'Two of them go by hand in hand, a woman with red hair and a young man. She’s trying to finish a sentence. The door to Level Three is on the other side of all that.',
      ];

export const things = {
  francesca: {
    name: 'Francesca',
    called: /\b(francesca|woman|red hair|lovers|couple|paolo|man|young man|people)\b/,
    who: 'francesca',
    stand: [150, 140],
    area: [90, 60, 100, 68],
    look: (game) =>
      game.is('fan')
        ? 'Francesca da Rimini, with her hair down around her at last, and Paolo, who hasn’t said a word in seven hundred years and doesn’t mean to begin now.'
        : 'She’s got red hair, and a good deal of it, and all of it is going the other way.',
    refuses: 'You’ll want that more than we will. We’ve got a bench!',
    do: ['Talk to Francesca'],
    chat: (game) =>
      game.is('fan')
        ? [
            'Do you know that I’d never seen his whole face at once? It was always going by. He has a freckle.',
            'Take the book. We know how it goes, as far as we got. Somebody ought to find out the rest.',
          ]
        : [
            '— reading, one day, for pleasure, about Lancelot, and we were alone, and we didn’t suspect a — oh, for Heaven’s — ',
            '— STOP THE FAN! It’s only a FAN! Seven HUNDRED — nobody ever — put something in the — ',
          ],
    topics: {
      dan: (game) =>
        game.is('fan')
          ? 'The one with the kind voice! He’d stand down there with his hat on and shout “GOOD MORNING.” He always looked as if he’d got something else to shout.'
          : 'WHO? — kind voice — GOOD MORNING — ',
      book: 'We were reading it together, and we got to the kiss, and that day we read no further. I’m told that it’s a very famous line. But you know, I have wondered. What *happened*?',
      hell: 'It isn’t the wind. It’s that you can’t finish a conversation.',
      anniversary:
        'Twenty-five! And you can hear each other? In the same room? Oh, use it, use it.',
      stamps: 'I’ve one somewhere. Hold it still, Paolo.',
      other: 'I don’t know, but do say it again. It’s so nice to hear the ends of things.',
    },
  },
  fan: {
    name: 'fan',
    called: /\b(fan|blades?|cage|ventilation|machine)\b/,
    stand: [246, 112],
    area: [228, 10, 90, 88],
    look: (game) =>
      game.is('fan')
        ? 'It’s stopped. Dan’s umbrella is through two of the blades and the cage, with its handle sticking out like a flag. You’ll owe him one.'
        : 'Four blades, each as long as a car, going around at a steady pace. There’s a gap in the cage that a person could put a long, thin, closed thing through. The switch says ON, and there isn’t another word on it.',
    do: ['Turn off fan'],
  },
  bench: {
    name: 'bench',
    called: /\b(bench|seat)\b/,
    stand: [150, 140],
    area: [112, 108, 74, 22],
    look: 'A bench. It must have been here all the time, going past.',
    do: ['Sit on bench'],
  },
  wind: {
    name: 'wind',
    called: /\b(wind|hat|letters?|tuba|air)\b/,
    look: 'It’s the kind of wind that has taken a hat and never got over it.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to Minos',
    called: /\b(minos|back|up|left|west|desk)\b/,
    area: [0, 110, 10, 50],
    stand: [18, 140],
    to: 'minos',
    arrive: [290, 116],
    look: 'The way back to the desk.',
  },
  {
    id: 'door',
    name: 'the door to 3',
    called: /\b(door|down|level three|level 3|three|3|on)\b/,
    area: [196, 98, 28, 7],
    picture: [196, 46, 28, 52],
    stand: [210, 112],
    to: 'dog',
    arrive: [30, 146],
    look: 'A door marked 3.',
  },
];

export const says = {
  jam: [
    'You put your shoulder into the wind, and go hand over hand along the cage to the gap. You look at the umbrella: *D. A.*, on the handle. It’s the seventh. You had really thought that this one would last.',
    'You put it through. There’s a noise like a cathedral sitting down. The blades catch, and strain, and stop; and all over Level Two, very gently, people begin to land.',
    {
      says: '— a FREckle! Oh. Oh, it’s quiet. Paolo, say something. No, don’t. Listen to it!',
      who: 'francesca',
    },
    {
      says: 'Seven hundred years, and it wanted an *umbrella*. Give me your ticket. And here, have this: we shan’t need it, we were only ever at the one page.',
      who: 'francesca',
    },
    'She stamps the second box, and puts a book into your hands. It falls open by itself.',
  ],
  open: 'fan',
  off: 'There’s a switch. It has one side.',
  nothing:
    'You hold it up to the gap. It isn’t long enough, or it isn’t strong enough. It wants to be something with a point.',
  stopped:
    'You put your head down and go for the door, and arrive, after a hard two minutes, exactly where you started, facing the other way. You won’t get across while that fan’s running.',
  sitting: 'You’d be the third on it. They wouldn’t mind, which is exactly why you don’t.',
};

export const hints = (game) =>
  game.is('fan')
    ? ['I’d leave them to it.', 'The door by the fan goes to Level Three.', 'GO DOWN.']
    : game.has('umbrella')
      ? [
          'If that fan could only be stopped. It has blades, and a gap, and you’ve something with you that’s long and thin.',
          'I should keep it closed.',
          'PUT UMBRELLA IN FAN.',
        ]
      : [
          'Something long and thin, through the gap in that cage, would do it.',
          'Your husband left something lying in the gutter, up on the street, didn’t he?',
          'Go back up to the street, TAKE UMBRELLA, and bring it here. The boat runs both ways.',
        ];
