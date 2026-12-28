// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { car, hall, sign } from '../art/building.js';
import { breathing, dressed, wearing } from '../art/crowd.js';

export const attendant = breathing(
  wearing(dressed('standing', 'llldgWkkY'), 'ggggggg\nggggggggk', 4, 0),
);

/** The way out, which is at the bottom, and is also at the top. */
export function paint(pen, game) {
  hall(pen, { wall: 92, lamps: [50, 150], back: 'dk', floor: 'dl' });
  // The end of the ramp, and outdoors.
  pen
    .ink('k')
    .poly(214, 92, 214, 34, 320, 34, 320, 92)
    .fade('kb', 217, 37, 103, 40)
    .ink('W')
    .specks(26, 217, 37, 103, 36, 12);
  pen
    .ink('k')
    .rect(217, 76, 103, 16)
    .ink('dk', 6)
    .rect(217, 78, 103, 14)
    .ink('Y')
    .rect(230, 84, 14, 1)
    .rect(262, 84, 14, 1)
    .rect(294, 84, 14, 1);
  sign(pen, 100, 36, 98, ['EXIT', 'THIS WAY UP'], { ground: 'g' });
  // Arrows that change their minds.
  pen
    .ink('W')
    .poly(40, 118, 48, 118, 48, 126, 53, 126, 44, 135, 35, 126, 40, 126)
    .poly(84, 135, 92, 135, 92, 127, 97, 127, 88, 118, 79, 127, 84, 127);
  // The machine, and the booth that goes with it.
  pen
    .near(138)
    .ink('k')
    .rect(214, 88, 20, 50)
    .ink('Y')
    .rect(215, 89, 18, 48)
    .ink('k')
    .rect(217, 92, 14, 14)
    .ink('g')
    .rect(218, 93, 12, 12)
    .ink('G')
    .textMiddle(game.is('out') ? '$0' : '$', 224, 96);
  pen.ink('k').rect(219, 112, 10, 3).ink('r').rect(219, 120, 10, 6).near(0);
  pen
    .near(130)
    .ink('k')
    .rect(262, 70, 50, 62)
    .ink('g')
    .rect(264, 72, 46, 58)
    .ink('Y')
    .rect(268, 78, 38, 26)
    .ink('k')
    .rect(264, 104, 46, 3)
    .ink('W')
    .rect(270, 110, 34, 11)
    .ink('k')
    .textMiddle('BACK', 287, 112)
    .near(0);
  // The arm.
  pen.near(146).ink('k').rect(236, 116, 9, 30).ink('Y').rect(237, 117, 7, 28);
  if (game.is('out'))
    for (let part = 0; part < 6; part++)
      pen
        .ink(part % 2 ? 'W' : 'R')
        .poly(
          238 - part * 3,
          116 - part * 11,
          243 - part * 3,
          116 - part * 11,
          240 - part * 3,
          105 - part * 11,
          235 - part * 3,
          105 - part * 11,
        );
  else
    for (let part = 0; part < 7; part++)
      pen.ink(part % 2 ? 'W' : 'R').rect(236 - (part + 1) * 11, 118, 11, 5);
  pen.near(0);
  car(pen, 98, 158, ['l', 'd'], { lit: true });
}

export const people = () => [{ drawings: attendant, x: 287, y: 128, every: 2.2, near: 103 }];

export const name = 'The exit';
export const isClose = true;
export const isTall = true;
export const start = [160, 166];
export const tune = 'waiting';
export const floor = [[150, 160, 20, 10]];

export const look = (game) =>
  game.is('out')
    ? 'The arm’s up. There’s a street out there, and it’s stopped raining.'
    : 'It’s the exit. There’s a yellow machine with a slot, a green booth, an arm across the road, and beyond the arm, a piece of night with stars in it. In the booth is an old man in a green cap. He’s back.';

export const things = {
  machine: {
    name: 'the machine',
    called: /\b(machine|slot|meter|kiosk)\b/,
    area: [214, 88, 20, 50],
    look: (game) =>
      game.is('out')
        ? 'NO CHARGE, it says. DRIVE SAFELY. It looks quite moved.'
        : 'INSERT TICKET. *All nine validations, or all of it.* It’s got the number ready, and it’s a large one.',
    do: ['Put ticket in machine'],
  },
  attendant: {
    name: 'the attendant',
    called: /\b(attendant|old man|man|r|ray|cap|booth)\b/,
    area: [262, 70, 50, 62],
    look: 'He’s in his sixties, or was, and has a green cap. The badge says R. He was only going to do it for one summer.',
    chat: [
      '“Night, Dan,” says the man in the booth. “That her?” Dan says that it is. “Told you that she’d come down,” he says. “Mine did. She’s up there now, giving them what for.”',
      '“Put it in the slot,” he says. “I never touch the money.”',
    ],
    topics: {
      dan: '“Thirty-one days,” he says. “Best customer that I ever had. I told him, go *home*.”',
      stamps:
        '“All nine?” he says. “Let’s see. Homer, he never stamps anybody. *Farinata*? Lady, what did you *do* down there?”',
      other: '“Couldn’t tell you,” he says. “I just do the arm.”',
    },
  },
  arm: {
    name: 'the arm',
    called: /\b(arm|barrier|gate)\b/,
    area: [158, 112, 86, 14],
    look: (game) =>
      game.is('out')
        ? 'It’s up.'
        : 'It’s the same arm. It looks at you, and you look at it. It’s got nothing against you personally.',
  },
  stars: {
    name: 'the night',
    called: /\b(stars?|night|sky|street|outside)\b/,
    area: [217, 37, 100, 40],
    look: 'It’s only a street, with a sky over it. You’d forgotten that there was so much of it.',
  },
};

export const exits = [
  {
    id: 'out',
    name: 'out',
    called: /\b(out|home|up|on|drive|street|away|stars)\b/,
    picture: [217, 37, 100, 55],
    stand: [160, 166],
    to: 'stars',
    arrive: [140, 150],
    look: 'Out. It’s a street, with nothing wrong with it.',
  },
];

export const says = {
  turn: [
    'Dan turns the key, and it starts the first time. You go down, past the man at the bottom, who lifts his cap; and down past his knees, in the dark, with the wipers going for no reason; and somewhere in there, *down* gives up.',
    'Your stomach goes one way and your purse goes the other. The coins fall out of Dan’s pocket onto the roof. “It does that,” says Dan. “Wait. Wait. *There*.” And you’re driving up a ramp, the right way around, and there’s a cold clean smell coming in at the vents.',
  ],
  paid: (owed) => [
    `You put the ticket in the slot. The machine takes it, and is quiet for some time. $${owed}, it says. Then it says: 1, HOMER. It says: 2, FRANCESCA. It goes through all nine of them, one at a time, and it goes slower and slower, as people do when they’re reading a card.`,
    'ALL LEVELS VALIDATED, says the machine. There’s a pause. NOBODY HAS EVER DONE THAT. There’s a longer one. TOTAL: $0.00. And, very small, at the bottom, where you’d have to be somebody who reads to the end of things: *GO HOME, YOU TWO.*',
    'The arm goes up. The attendant takes his cap off.',
  ],
  stopped:
    'The arm’s down. You’ve learned about that arm. It wants the ticket first: there’s a slot in the machine.',
  back: '“I’m not going back in there,” says Dan. “I’ve got a wife.”',
};

export const hints = (game) =>
  game.is('out')
    ? ['GO OUT.']
    : [
        'You’ve carried that ticket all the way down. This is what it’s for.',
        'PUT TICKET IN MACHINE.',
      ];
