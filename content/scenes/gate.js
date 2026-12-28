// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { hall, pipe, sign, stairs } from '../art/building.js';

/** Inside the gate: the inscription, the rates, and the stairs. */
export function paint(pen) {
  hall(pen, { wall: 104, lamps: [70, 200], back: 'dk' });
  // Back out to the rain.
  pen
    .ink('k')
    .rect(28, 46, 40, 58)
    .fade('kbb', 31, 49, 34, 55)
    .ink('B')
    .specks(26, 31, 49, 34, 50, 7);
  pen.ink('l').rect(31, 49, 3, 55).ink('Yb', 4).poly(34, 103, 64, 103, 56, 90, 40, 90);
  // The inscription, which somebody has cut into the lintel, over a hole that goes down.
  pen
    .ink('k')
    .rect(92, 32, 152, 72)
    .ink('ld', 6)
    .rect(94, 34, 148, 70)
    .ink('W')
    .rect(94, 34, 148, 1)
    .rect(94, 34, 1, 70);
  pen
    .ink('k')
    .poly(108, 104, 108, 80, 122, 68, 214, 68, 228, 80, 228, 104)
    .fade('kkr', 110, 72, 116, 32);
  pen
    .ink('ld', 6)
    .poly(
      94,
      60,
      242,
      60,
      242,
      104,
      229,
      104,
      229,
      80,
      214,
      67,
      122,
      67,
      107,
      80,
      107,
      104,
      94,
      104,
    );
  pen.ink('k').textMiddle('ABANDON HOPE', 168, 39).textMiddle('ALL YE WHO PARK HERE', 168, 50);
  pen.ink('d').line(98, 62, 238, 62).ink('W').line(98, 63, 238, 63);
  stairs(pen, 116, 84, 104, 4);
  pen.ink('Y').line(110, 84, 110, 103).line(226, 84, 226, 103);
  // The rates.
  sign(pen, 252, 38, 62, ['RATES', '20 MIN 14', 'HOUR   41', 'NIGHT 160', 'LOST  ALL'], {
    ground: 'k',
    letters: 'Y',
  });
  pipe(pen, 0, 20, 320, 'n');
  // Her own footprints, and nobody else's.
  pen.ink('b').rect(48, 110, 3, 2).rect(54, 113, 3, 2).rect(60, 120, 3, 2).rect(54, 126, 3, 2);
  // The shaft where there was once going to be an elevator, with one plank of a fence.
  pen
    .ink('k')
    .poly(256, 126, 318, 126, 320, 158, 246, 158)
    .ink('dk', 6)
    .poly(258, 128, 316, 128, 317, 134, 256, 134);
  pen
    .near(160)
    .ink('Y')
    .rect(240, 138, 5, 22)
    .ink('k')
    .rect(240, 142, 5, 3)
    .rect(240, 150, 5, 3)
    .ink('n')
    .poly(244, 140, 290, 150, 290, 155, 244, 145)
    .near(0);
  sign(pen, 262, 104, 50, ['MIND THE'], { ground: 'Y', letters: 'k' });
  // A camera, which turns to look at her, or would if it had been paid for.
  pen.ink('k').rect(76, 34, 12, 7).ink('l').rect(77, 35, 9, 5).ink('r').rect(77, 37, 1, 1);
}

export const name = 'The gate';
export const start = [60, 142];
export const tune = 'muzak';
export const floor = [[6, 108, 308, 64]];
export const blocks = [[238, 156, 12, 6]];
export const dangers = [{ area: [256, 126, 320, 126, 320, 158, 250, 158], death: 'shaft' }];

export const look = [
  'You’re inside, and it’s dry, and it hums. A stone arch has been built around the stairs down, by somebody who had a good deal to say and a limited space.',
  'There’s a board with the rates on it. On the right is a hole that was going to be an elevator, with a sign that says MIND THE, and then the hole. The rain’s behind you.',
];

export const things = {
  inscription: {
    name: 'inscription',
    called: /\b(inscription|writing|words|arch|lintel|stone|abandon|hope|sign)\b/,
    stand: [168, 112],
    area: [92, 32, 152, 36],
    look: 'ABANDON HOPE, ALL YE WHO PARK HERE. It’s beautifully cut. There’s more underneath, much smaller, as there always is.',
    reads: [
      '“THROUGH ME THE WAY TO THE LOWER LEVELS. THROUGH ME THE WAY TO MONTHLY PERMITS. THROUGH ME THE WAY AMONG THE LOST, WHO SWEAR THAT IT WAS BY A PILLAR.',
      '“BEFORE ME NOTHING WAS, EXCEPT A VACANT LOT. ABANDON HOPE, ALL YE WHO PARK HERE.” And, right at the bottom, where you have to crouch: “MANAGEMENT IS NOT RESPONSIBLE FOR ITEMS LEFT IN VEHICLES, OR FOR VEHICLES, OR FOR MANAGEMENT.”',
    ],
    do: ['Read inscription'],
  },
  rates: {
    name: 'rates',
    called: /\b(rates?|board|prices?|fees?)\b/,
    stand: [262, 112],
    area: [252, 38, 62, 50],
    look: 'Fourteen dollars for the first twenty minutes, forty-one for an hour, and a hundred and sixty for the night. *Lost ticket: all of it.* You’ve seen a loan like that, and you made the man cry, but he thanked you afterward.',
  },
  shaft: {
    name: 'hole',
    called: /\b(hole|shaft|elevator|fence|plank)\b/,
    area: [246, 126, 74, 32],
    look: 'It’s a very good hole. The budget ran out at about the point where it would have needed a fence, and there’s a draft coming up it that smells of brake pads and incense.',
  },
  camera: {
    name: 'camera',
    called: /\b(camera)\b/,
    area: [76, 34, 12, 7],
    look: 'A security camera, made of wood. Somebody has painted the little red light on with real care.',
  },
  footprints: {
    name: 'footprints',
    called: /\b(footprints?|tracks|floor)\b/,
    look: 'Yours, and wet. His would have dried hours ago.',
  },
};

export const exits = [
  {
    id: 'stairs',
    name: 'stairs down',
    called: /\b(stairs|steps|down|arch|in)\b/,
    area: [112, 104, 112, 5],
    picture: [108, 64, 120, 40],
    stand: [168, 112],
    to: 'woods',
    arrive: [52, 122],
    look: 'They go down. Everything here does.',
  },
  {
    id: 'street',
    name: 'the street',
    called: /\b(street|out|outside|gate|rain|back|up)\b/,
    area: [28, 104, 40, 5],
    picture: [34, 46, 32, 58],
    stand: [48, 112],
    to: 'street',
    arrive: [200, 126],
    look: 'The street, and the rain, and a waiter counting forks.',
  },
];

export const says = {
  jump: 'shaft',
};

export const hints = [
  'Dan came this way, and there’s only one way that this goes.',
  'Go down the stairs, and mind the hole.',
  'GO DOWN.',
];
