// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { flame, sign } from '../art/building.js';
import { angel, dressed, breathing, wearing } from '../art/crowd.js';

const SNAKES = `
G..G..G..G.
.G.gGGGg.G.
G.GgGgGgG.G
.GG.....GG.`;
export const furies = ['mkkmMWkkM', 'kkkrRWkkr', 'nkkgGWkkg'].map((colors) =>
  breathing(wearing(dressed('seated', colors.replace(/^(.)./, '$1l')), SNAKES, 2, -2)),
);

/** The city of Dis: a steel gate, a reception desk, and nobody who's going to help you. */
export function paint(pen, game) {
  pen.near(0).fade('krk', 0, 0, 320, 92).ink('k').rect(0, 0, 320, 10);
  // The wall, with fires on it.
  pen.ink('k').rect(0, 26, 320, 66).ink('rk', 9).rect(0, 28, 320, 64);
  for (let row = 0; row < 8; row++)
    for (let x = (row % 2) * 10; x < 320; x += 20)
      pen
        .ink('k')
        .rect(x, 28 + row * 8, 1, 8)
        .rect(x, 28 + row * 8, 20, 1);
  for (let x = 0; x < 320; x += 32)
    pen
      .ink('k')
      .rect(x, 16, 18, 12)
      .ink('rk', 9)
      .rect(x + 1, 17, 16, 11);
  for (const x of [57, 121, 249]) flame(pen, x, 26, 18);
  sign(pen, 112, 38, 60, ['D.I.S.'], { ground: 'k', letters: 'Y' });
  pen.ink('W').textMiddle('PERMIT HOLDERS ONLY', 142, 57);
  // The gate, or where the gate was.
  pen.ink('k').rect(218, 30, 66, 64);
  if (game.is('dis')) {
    pen
      .fade('kR', 221, 33, 60, 61)
      .ink('k')
      .poly(214, 96, 226, 78, 232, 92, 246, 86, 240, 98)
      .ink('l')
      .poly(216, 95, 226, 80, 231, 92)
      .ink('k')
      .poly(270, 98, 280, 74, 292, 92, 298, 98)
      .ink('l')
      .poly(272, 97, 280, 77, 290, 92);
    pen
      .ink('Y')
      .line(222, 40, 228, 34)
      .line(278, 50, 272, 40)
      .ink('d')
      .specks(40, 206, 96, 100, 24, 8);
  } else {
    pen.ink('l').rect(221, 33, 60, 60);
    for (let y = 36; y < 92; y += 7)
      pen
        .ink('d')
        .rect(221, y, 60, 2)
        .ink('W')
        .rect(221, y + 2, 60, 1);
    pen.ink('k').rect(250, 33, 2, 60).ink('r').rect(242, 58, 18, 9).ink('W').rect(244, 62, 14, 1);
  }
  pen.fade('dkr', 0, 92, 320, 84).ink('k').rect(0, 92, 320, 1);
  // Reception.
  pen
    .near(132)
    .ink('k')
    .poly(70, 112, 190, 112, 198, 132, 62, 132)
    .ink('m')
    .poly(73, 113, 187, 113, 191, 119, 69, 119)
    .ink('mk', 6)
    .poly(68, 120, 192, 120, 196, 131, 64, 131);
  pen
    .ink('W')
    .rect(124, 107, 9, 6)
    .ink('k')
    .rect(96, 104, 12, 9)
    .ink('d')
    .rect(97, 105, 10, 6)
    .ink('Y')
    .oval(160, 111, 4, 2);
  // The monitor on its arm. It has a cloth over it, on her side.
  pen
    .ink('k')
    .rect(174, 92, 24, 20)
    .ink('g')
    .rect(176, 94, 20, 16)
    .ink('G')
    .rect(181, 98, 3, 2)
    .rect(188, 98, 3, 2)
    .line(178, 95, 182, 97)
    .line(194, 95, 190, 97)
    .rect(183, 105, 7, 1)
    .ink('k')
    .rect(185, 112, 3, 6)
    .near(0);
  // The intercom, for assistance, and a table with something to read.
  pen
    .ink('k')
    .rect(34, 62, 18, 28)
    .ink('W')
    .rect(35, 63, 16, 26)
    .ink('b')
    .rect(37, 65, 12, 6)
    .ink('r')
    .oval(43, 80, 4, 4);
  pen
    .near(158)
    .ink('k')
    .rect(18, 146, 34, 12)
    .ink('n')
    .rect(19, 147, 32, 4)
    .ink('W')
    .rect(24, 143, 11, 4)
    .ink('b')
    .rect(37, 144, 9, 3)
    .near(0);
}

export const people = (game) => [
  { drawings: furies[0], x: 88, y: 116, every: 1.3 },
  { drawings: furies[1], x: 116, y: 115, every: 1.7 },
  { drawings: furies[2], x: 146, y: 116, every: 1.5 },
  ...(game.is('dis') && !game.is('angel gone')
    ? [{ drawings: angel, x: 250, y: 122, near: 300 }]
    : []),
];

export const name = 'Level 6: the gate of Dis';
export const start = [72, 152];
export const tune = 'dread';
export const floor = [[4, 98, 312, 74]];
export const blocks = [
  [58, 98, 144, 36],
  [16, 146, 38, 13],
];
export const guide = [36, 126];

export const look = (game) =>
  game.is('dis')
    ? 'The gate’s lying on the floor in four pieces, smoking. The receptionists are typing very quietly. The way down is where the gate was.'
    : [
        'The lower levels are inside a wall, with fires along the top. D.I.S., says the sign, and PERMIT HOLDERS ONLY. The gate’s of steel, and it’s shut.',
        'In front of it is a reception desk, with three receptionists. They have snakes for hair, and are waiting for you to have an appointment. A monitor on an arm is turned your way, with somebody on it. On the wall is an intercom: ASSISTANCE.',
      ];

export const things = {
  furies: {
    name: 'the receptionists',
    called: /\b(receptionists?|furies|fury|women|desk|reception|snakes?|ladies)\b/,
    stand: [128, 144],
    area: [60, 84, 108, 48],
    look: 'Their name tags say MEGAERA, ALECTO and TISIPHONE, and *How may I direct your scream?*',
    chat: (game) =>
      game.is('dis')
        ? [
            '“You could have just *said*,” says Megaera, not looking up.',
            '“Have a pleasant descent,” says Alecto, through her teeth.',
          ]
        : [
            '“Do you have an appointment?” says Megaera. “She doesn’t have an appointment,” says Alecto. “Would you like to speak to a supervisor?” says Tisiphone. “She’s right there. On the *screen*. Just take a look.”',
            '“You need a permit to apply for a permit,” says Megaera. “You get those inside.”',
            '“If you want *assistance*,” says Alecto, in a voice like a drawer of forks, “there’s a button. They never come.”',
          ],
    topics: {
      dan: '“He has a monthly,” says Megaera. “He filled in the form. He filled it in *correctly*.” She seems to have taken it badly.',
      medusa: '“Go on,” says Tisiphone. “Take a good look.”',
      stamps:
        '“Assistance only comes for tickets with five or more,” says Alecto. “It’s in the small print. You didn’t hear it from me.”',
      other: '“That’s a different department,” they say, together, with real pleasure.',
    },
  },
  medusa: {
    name: 'the monitor',
    called: /\b(monitor|screen|medusa|gorgon|supervisor|television|tv)\b/,
    area: [172, 90, 28, 24],
    look: null, // she looks, and that's that: see places/middle.js
  },
  intercom: {
    name: 'the intercom',
    called: /\b(intercom|assistance|button|help button|red button)\b/,
    stand: [46, 104],
    area: [33, 61, 20, 30],
    look: 'ASSISTANCE. PRESS ONCE. *Holders of five validations or more will be attended to in the order in which they were foretold.*',
    do: ['Push intercom'],
  },
  gate: {
    name: 'the gate',
    called: /\b(gate|steel|wall)\b/,
    stand: [212, 110],
    area: [218, 30, 66, 64],
    look: (game) =>
      game.is('dis')
        ? 'It’s no longer a gate, so much as four large pieces of somebody’s budget.'
        : 'Six inches of steel, with a slot for a permit. You knock on it. It’s like knocking on a Monday.',
    do: ['Knock on gate'],
  },
  magazines: {
    name: 'magazines',
    called: /\b(magazines?|newspaper|paper|table|reading)\b/,
    stand: [58, 160],
    area: [16, 141, 38, 18],
    look: (game) =>
      game.has('newspaper') || game.is('farinata')
        ? 'A coffee table, with some magazines from the year that they built it. BUBONIC PLAGUE: IS IT IN YOUR HOME?'
        : 'A coffee table, with some old magazines, and one copy of tonight’s EVENING MIDWAY that a visitor has left.',
    do: ['Take newspaper'],
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the ramp',
    called: /\b(back|left|west|up|ramp)\b/,
    area: [4, 100, 8, 70],
    picture: [0, 94, 10, 80],
    stand: [20, 134],
    to: 'jam',
    arrive: [284, 152],
    look: 'The way back up.',
  },
  {
    id: 'gateway',
    name: 'the gateway',
    called: /\b(through|inside|in|gateway|down|on|right|east)\b/,
    area: [224, 94, 56, 8],
    picture: [220, 30, 62, 64],
    stand: [250, 114],
    to: 'tombs',
    arrive: [34, 148],
    look: 'Beyond it’s hot, and red, and there’s a smell of barbecue.',
  },
];

export const says = {
  shut: {
    says: 'We’ll have to wait for assistance. I’m not allowed to open that one. The last time that I came through, we had to wait here for some while, and I went on being confident out loud.',
    who: 'virgil',
  },
  notEnough: (count) =>
    `You press it. A voice says that assistance is for holders of five validations, and that you have ${count}. It says that your soul is important to it.`,
  angel: [
    'You press it once. There’s a click; and then eleven notes of something that you nearly know, on hold; and then the lights go out on Level Six, and it isn’t dark.',
    'She comes across the marsh with dry feet. She has six feet of wings, a sword, and a reflective vest. She doesn’t look at the Furies, or at Virgil, or at you. She looks at the gate, as one looks at something on one’s shoe.',
    { says: 'WHO HAS SHUT THIS?', who: 'angel' },
    '“It’s for permit hold—” says Alecto, from under the desk. The angel raises one finger, touches the steel, and the whole gate goes over backward, taking with it a wall, two pillars, and what you later learn was the employee kitchen.',
    { says: 'IT WAS OPEN. IT HAS ALWAYS BEEN OPEN. IT SAYS “PUSH.”', who: 'angel' },
    'She fills in a very short form, tears off the pink copy, gives it to you, and is gone. The desk’s on fire. You have the impression that this is the *good* side.',
  ],
  again: '“Please,” says Megaera. “Please don’t press it again. We only have the one desk.”',
};

export const hints = (game) =>
  game.is('dis')
    ? ['After you. Mind the hinges.', 'The way’s open.', 'GO THROUGH THE GATE.']
    : [
        'This one’s beyond me, I’m afraid. We need somebody from another department.',
        'Don’t look at that screen. There’s an intercom on the wall, behind you.',
        'PUSH THE INTERCOM.',
      ];
