// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { dressed, breathing, wearing } from '../art/crowd.js';

export const geryon = breathing(
  wearing(dressed('standing', 'lRrrnYkkY'), 'rrrrrrr\nYYYYYYY', 4, -1),
);

/** The elevator, which is Geryon. He has an honest man's face, and the rest of him is the shaft. */
export function paint(pen) {
  pen.near(0).ink('k').rect(0, 0, 320, 176).fade('nYn', 16, 12, 288, 100, true).ink('n');
  for (let x = 16; x < 304; x += 24) pen.rect(x, 12, 1, 100);
  // Scales, instead of paneling. You wouldn't notice at first.
  pen.ink('g');
  for (let row = 0; row < 5; row++)
    for (let x = 18 + (row % 2) * 6; x < 300; x += 12)
      pen.line(x, 90 + row * 5, x + 3, 93 + row * 5, x + 6, 90 + row * 5);
  // The door, and the brass above it, with the arrow.
  pen
    .ink('k')
    .rect(116, 24, 88, 90)
    .ink('l')
    .rect(118, 26, 41, 88)
    .rect(161, 26, 41, 88)
    .ink('W')
    .rect(120, 28, 2, 84)
    .rect(163, 28, 2, 84);
  pen
    .ink('k')
    .oval(160, 22, 26, 9)
    .ink('Y')
    .oval(160, 22, 24, 7)
    .ink('k')
    .rect(130, 23, 60, 8)
    .ink('r')
    .line(160, 22, 144, 18);
  pen.ink('k').rect(114, 24, 92, 3);
  pen.ink('Y').rect(16, 86, 100, 2).rect(204, 86, 100, 2);
  // Nine buttons. One of them is worn.
  pen.near(0).ink('k').rect(236, 40, 34, 56).ink('l').rect(237, 41, 32, 54);
  for (let floor = 1; floor <= 9; floor++) {
    const [x, y] = [244 + ((floor - 1) % 3) * 9, 48 + Math.floor((floor - 1) / 3) * 16];
    pen
      .ink('k')
      .oval(x, y + 3, 4, 5)
      .ink(floor === 8 ? 'R' : 'W')
      .oval(x, y + 3, 3, 4)
      .ink('k')
      .text(String(floor), x - 2, y);
  }
  // A mirror, with a tail in it.
  pen
    .ink('k')
    .rect(38, 32, 48, 50)
    .ink('C')
    .rect(40, 34, 44, 46)
    .ink('W')
    .line(44, 60, 62, 36)
    .line(48, 64, 70, 36)
    .ink('g')
    .wide(4, 84, 76, 70, 70, 76, 58, 64, 52)
    .ink('k')
    .poly(60, 54, 64, 46, 70, 52);
  pen.fade('rk', 16, 113, 288, 63).ink('Y').specks(50, 18, 118, 284, 54, 5);
}

export const people = () => [{ drawings: geryon, x: 218, y: 132, every: 2.6 }];

export const name = 'The elevator';
export const start = [60, 140];
export const tune = 'muzak';
export const floor = [[20, 118, 280, 52]];
export const blocks = [[208, 122, 22, 12]];
export const guide = [100, 130];

export const look = [
  'The elevator’s very plush: brass, paneling, and a red carpet. The operator has on a uniform, and the kindest and most honest face that you’ve ever seen on anybody. You’d leave your children with that face.',
  'There’s a panel with nine buttons, and a mirror, and in the mirror, behind the honest face, is something long and green that isn’t anywhere in the room.',
];

export const things = {
  geryon: {
    name: 'the operator',
    called: /\b(geryon|operator|man|attendant|valet|face)\b/,
    who: 'geryon',
    stand: [190, 144],
    area: [206, 98, 26, 36],
    look: 'GERYON, says the brass plate. *I’m Here to Help.* He has an honest man’s face, all the way down to the collar.',
    refuses: 'I couldn’t possibly accept a tip! (He’s holding out his hand.)',
    do: ['Talk to operator'],
    chat: [
      'Good evening, madam! What a lovely surprise. This is perfectly safe. What floor would you like? I’ll take you there directly.',
      'I’ve never told a lie in my life, madam. Eight, was it? You’ll be wanting *eight*. Just say the word.',
    ],
    topics: {
      dan: 'I’ve never seen him, madam. He’s never been here. He was never sad.',
      tail: 'What tail?',
      hell: 'This is a hotel, madam.',
      exit: 'It’s up, madam. It’s the green door. You’ve just missed it.',
      stamps: 'You won’t need those, madam.',
      virgil: 'I’ve no idea who that gentleman is. I’ve certainly never carried him on my back.',
      other: 'Yes, madam. Of course, madam. It’s exactly as you say.',
    },
  },
  buttons: {
    name: 'the buttons',
    called: /\b(buttons?|panel|floors?|numbers?)\b/,
    area: [236, 40, 34, 56],
    look: 'There are nine. The one for 8 is quite worn, and there are fingernail marks around it. You’d need to tell the operator: he’s standing in front of them, in a helpful way.',
    do: ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'].map(
      (floor) => `Say “${floor}”`,
    ),
  },
  mirror: {
    name: 'the mirror',
    called: /\b(mirror|tail|reflection|green)\b/,
    area: [38, 32, 48, 50],
    look: 'You see yourself, in a raincoat, looking tired and rather determined; and Virgil, whom you can see through; and the tail of something, with a sting on the end of it, all the way round the walls. *Fraud*, says Virgil quietly. *He’s got an honest face. That’s how it’s done.*',
  },
};

export const exits = [
  {
    id: 'out',
    name: 'out, to the maze',
    called: /\b(out|back|maze|door|exit|up)\b/,
    area: [120, 118, 80, 4],
    picture: [116, 24, 88, 90],
    stand: [160, 126],
    to: 'maze',
    arrive: [300, 112],
    look: 'The door to Level Seven.',
  },
];

export const says = {
  ask: 'Which floor, madam? You’ve only to say. I’ll take you exactly there.',
  lied: (floor) => [
    { says: `${floor}! Certainly, madam. ${floor} it is. Going up.`, who: 'geryon' },
    'The floor drops. It isn’t an elevator at all: it’s a back, and it’s got scales. It goes down in great slow turns, with the wind coming up under your coat, and far off on every side there are small fires. Virgil has his arm behind you, in case, though you’d go straight through it.',
    'It stops. The arrow says 8. “Here we are, madam,” says the operator, with his honest smile. “Just where you asked.”',
  ],
  seven: {
    says: 'Seven? But of course. (The door opens, and you’re on Seven. He looks disgusted with himself. It was the truth; it slipped out.)',
    who: 'geryon',
  },
};

export const hints = [
  'He has never in his life taken anybody where they asked to go. I’ve always found that very dependable.',
  'We want Eight. So I shouldn’t say so.',
  'SAY ONE. Any floor will do, but Eight.',
];
