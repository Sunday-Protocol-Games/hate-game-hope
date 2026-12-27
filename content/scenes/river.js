// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { column, hall, sign } from '../art/building.js';
import { charon } from '../art/crowd.js';

/** The ramp to Level Two has been under water since it was built, and there's a shuttle. */
export function paint(pen, game) {
  hall(pen, { wall: 74, lamps: [50, 250], back: 'kd', floor: 'dl' });
  // The far bank, a long way off, with a lamp on it.
  pen.ink('k').rect(0, 62, 320, 13).ink('Y').rect(282, 56, 3, 3).ink('Yk', 4).rect(278, 60, 11, 6);
  for (const x of [30, 90, 150, 210, 270])
    pen
      .ink('k')
      .rect(x - 6, 30, 12, 40)
      .ink('dk', 4)
      .rect(x - 5, 30, 4, 38);
  // The water: black, with the lamps in it, and a good many things that people have let go of.
  pen.fade('kbb', 0, 74, 320, 44).ink('B').specks(90, 0, 80, 320, 36, 13);
  for (const [x, wide] of [
    [50, 26],
    [250, 30],
  ])
    for (let row = 0; row < 8; row++)
      pen.ink('Y').rect(x - wide / 2 + (row % 3) * 4, 80 + row * 5, wide - row * 3, 1);
  pen.ink('W').rect(120, 98, 9, 3).ink('r').rect(196, 88, 5, 2).ink('l').rect(70, 106, 12, 1);
  // The near bank, which is the end of a ramp.
  pen
    .ink('k')
    .poly(0, 114, 210, 114, 228, 124, 320, 124, 320, 176, 0, 176)
    .fadeIn('ldd', 0, 116, 208, 116, 226, 126, 320, 126, 320, 176, 0, 176);
  pen.ink('Y');
  for (let x = 0; x < 208; x += 16) pen.poly(x, 116, x + 8, 116, x + 5, 120, x - 3, 120);
  pen.ink('d').specks(80, 0, 128, 320, 46, 3);
  // Where you wait for it.
  sign(pen, 60, 36, 88, ['SHUTTLE', 'EXACT CHANGE', 'NO LIVING'], { ground: 'b', letters: 'Y' });
  pen.ink('l').rect(102, 70, 3, 48).ink('k').rect(105, 70, 1, 48);
  column(pen, 26, 164, { top: 0, wide: 28, band: 'b', words: '2', letters: 'W' });
  // The boat, with a striped awning and four seats.
  if (!game.is('sailing')) boat(pen, 214, 124);
}

export function boat(pen, x, y) {
  pen
    .near(0)
    .ink('k')
    .poly(x - 6, y - 18, x + 98, y - 18, x + 86, y + 2, x + 8, y + 2)
    .ink('n')
    .poly(x - 3, y - 16, x + 95, y - 16, x + 84, y, x + 9, y);
  pen
    .ink('Y')
    .line(x, y - 13, x + 91, y - 13)
    .ink('W')
    .textMiddle('COURTESY', x + 46, y - 10);
  pen
    .ink('k')
    .rect(x + 8, y - 58, 2, 42)
    .rect(x + 80, y - 58, 2, 42);
  for (let stripe = 0; stripe < 10; stripe++)
    pen
      .ink(stripe % 2 ? 'W' : 'b')
      .poly(
        x + 2 + stripe * 9,
        y - 60,
        x + 11 + stripe * 9,
        y - 60,
        x + 11 + stripe * 9,
        y - 51,
        x + 2 + stripe * 9,
        y - 51,
      );
  pen.ink('k').rect(x + 1, y - 61, 92, 1);
}

export const people = (game) =>
  game.is('sailing') ? [] : [{ drawings: charon, x: 246, y: 111, every: 2.4, near: 200 }];

export const name = 'The way down to 2';
export const start = [60, 132];
export const tune = 'river';
export const floor = [
  [4, 124, 206, 48],
  [200, 134, 116, 38],
];
export const blocks = [[10, 156, 32, 10]];
export const dangers = [{ area: [0, 114, 204, 11], death: 'river' }];

export const look = [
  'The ramp to Level Two goes down into black water and doesn’t come out. It was a drain, once, that somebody meant to look at. A sign says SHUTTLE, EXACT CHANGE, NO LIVING.',
  'The shuttle’s in. It’s a boat, with a cheerful awning, and there’s a very old man in the stern with a yellow raincoat and a bus driver’s cap.',
];

export const things = {
  charon: {
    name: 'Charon',
    called: /\b(charon|ferryman|driver|old man|man|captain|boatman)\b/,
    who: 'charon',
    stand: [222, 140],
    area: [232, 76, 30, 36],
    look: 'He’s older than the river. His eyes have red rims that glow a little, and his name tag says CHARON, HOW’S MY ROWING?',
    refuses: 'Exact change.',
    do: ['Talk to Charon', 'Give coin to Charon'],
    chat: (game) =>
      game.is('paid')
        ? [
            'Watch your step. Watch everybody’s step.',
            'Three thousand years on this route. They gave me the awning last spring.',
          ]
        : [
            'Exact change. One obol. No bills, no cards, no app. And I can’t take you anyhow. You’re breathing.',
            'You’re still breathing. I can hear you doing it. It’s insurance, lady, it isn’t me.',
          ],
    topics: {
      dan: 'Algieri? With the lunch? I’m not supposed to. He was breathing, too. But he had the right money, every day, and he asked after my back.',
      coin: 'An obol. It’s about a sixth of a drachma. The gentlemen up in the waiting room play for one.',
      hell: 'I don’t do Hell. I do the crossing.',
      exit: 'I only go over, and back. Everybody’s always in such a hurry for the one, and then they want the other.',
      time: 'Seven minutes. It’s always seven minutes.',
      job: 'I’ve put in for days.',
      virgil: 'That one? He gets a pass. He *talks*.',
      other: 'I just drive the boat.',
    },
  },
  boat: {
    name: 'shuttle',
    called: /\b(boat|shuttle|awning)\b/,
    stand: [222, 140],
    area: [210, 62, 100, 64],
    look: 'A long black boat that has been to a great many places, all of them the other side. They’ve put an awning on it and a sticker that says COURTESY.',
    do: ['Get in boat'],
  },
  water: {
    name: 'water',
    called: /\b(water|river|acheron)\b/,
    area: [0, 74, 206, 40],
    look: 'It’s perfectly black, and quite slow. Things go by in it: a glove, a set of plans, a resolution. You can’t see the bottom, and you’ve the feeling that it can see you.',
  },
  sign: {
    name: 'sign',
    called: /\b(sign)\b/,
    area: [60, 36, 88, 32],
    look: 'SHUTTLE TO LEVELS 2 THROUGH 9. EXACT CHANGE. NO LIVING, *except by arrangement*.',
  },
};

export const exits = [
  {
    id: 'up',
    name: 'back up',
    called: /\b(up|ramp|back|woods|level one|level 1|left|west)\b/,
    area: [0, 126, 10, 30],
    stand: [20, 136],
    to: 'woods',
    arrive: [118, 136],
    look: 'The ramp back up to Level One.',
  },
];

export const guide = [176, 140];

export const says = {
  noCoin: {
    says: 'One obol. You know what that is? No. Nobody does. I’ve got a drawer full of arcade tokens.',
    who: 'charon',
  },
  wrongCoin: { says: 'That’s a quarter. What am I going to do with a quarter?', who: 'charon' },
  pay: [
    {
      says: 'Huh. That’s an obol. Haven’t seen one of those since they put the lights in. But you’re still breathing, lady. I’d have to get that signed off.',
      who: 'charon',
    },
    {
      says: 'It’s been approved, where they can approve what they like. So don’t ask any more about it.',
      who: 'virgil',
    },
    { says: 'You always say that.', who: 'charon' },
    { says: 'It always works.', who: 'virgil' },
  ],
  cross:
    'The oar goes in without a sound. It takes seven minutes, and nobody talks. Halfway across, you hear a telephone ringing under the water, or under that; and you think, of all things, that he never once put his cup in the dishwasher, and that you’d give a good deal to see it in the sink.',
};

export const hints = (game) =>
  game.has('obol')
    ? [
        'He’ll take that coin. Leave the breathing to me.',
        'Give him the obol.',
        'GIVE COIN TO CHARON.',
      ]
    : [
        'He wants an obol. I know some people who play for one.',
        'The waiting room, on Level One. They only need a word.',
        'GO UP, then GO TO THE WAITING ROOM, and READ THE POEM.',
      ];
