// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { boat } from './river.js';
import { flame, hall, sign } from '../art/building.js';
import { minos } from '../art/crowd.js';

/** The help desk of Level Two, where Minos sorts everybody, and where he has got himself into a knot. */
export function paint(pen, game) {
  hall(pen, { wall: 90, lamps: [90, 230], back: 'rk', tint: 'kkr', floor: 'nk' });
  pen.ink('b').rect(0, 90, 40, 86).ink('B').specks(20, 0, 92, 38, 84, 5);
  boat(pen, -58, 132);
  pen.ink('n').rect(38, 90, 6, 86).ink('k').rect(44, 90, 1, 86);
  // A bench of judgment, with gilding, and a number machine.
  for (const x of [96, 236]) {
    pen
      .ink('k')
      .rect(x - 1, 34, 14, 60)
      .ink('Yn', 6)
      .rect(x, 35, 12, 58)
      .ink('Y')
      .rect(x - 3, 32, 18, 4)
      .rect(x - 3, 90, 18, 4);
    flame(pen, x + 6, 32, 16);
  }
  sign(pen, 118, 34, 108, ['LEVEL ASSIGNMENT', 'HAVE SINS READY'], { ground: 'r', letters: 'Y' });
  pen
    .near(128)
    .ink('k')
    .poly(108, 98, 236, 98, 250, 128, 94, 128)
    .ink('n')
    .poly(110, 99, 234, 99, 239, 108, 105, 108)
    .ink('r')
    .poly(105, 109, 239, 109, 247, 126, 97, 126);
  pen.ink('Y').rect(112, 112, 4, 10).rect(226, 112, 4, 10).textMiddle('MINOS', 172, 114);
  pen
    .ink('W')
    .rect(200, 94, 14, 7)
    .rect(202, 90, 14, 7)
    .ink('l')
    .rect(204, 92, 9, 1)
    .rect(204, 94, 7, 1);
  pen.ink('l').rect(120, 93, 9, 6).ink('k').rect(122, 90, 5, 3).near(0);
  // The tail. It goes a good deal farther than it should, and then through itself.
  const ink = game.is('unwound') ? 'n' : 'R';
  pen
    .near(134)
    .ink('k')
    .wide(5, 178, 126, 204, 138, 238, 136, 262, 146)
    .ink(ink)
    .wide(3, 179, 127, 205, 139, 239, 137, 263, 147);
  if (!game.is('unwound')) {
    pen
      .ink('k')
      .oval(238, 138, 16, 9)
      .ink('R')
      .oval(238, 138, 14, 7)
      .ink('k')
      .oval(238, 138, 8, 4)
      .ink('nk')
      .oval(238, 138, 6, 2);
    pen
      .ink('k')
      .wide(5, 226, 146, 236, 128, 250, 146)
      .ink('R')
      .wide(3, 227, 147, 237, 129, 251, 147);
  }
  pen
    .ink('k')
    .poly(262, 142, 276, 148, 262, 154)
    .ink('r')
    .poly(263, 144, 273, 148, 263, 152)
    .near(0);
  // The way on.
  pen
    .ink('k')
    .rect(276, 40, 44, 52)
    .fade('kCk', 279, 43, 41, 49)
    .ink('W')
    .line(279, 60, 318, 56)
    .line(284, 74, 318, 70);
  sign(pen, 270, 26, 50, ['WINDY'], { ground: 'b' });
}

export const people = () => [{ drawings: minos, x: 172, y: 109, every: 1.6, near: 127 }];

export const name = 'Level 2: Minos';
export const start = [64, 150];
export const tune = 'tango';
export const floor = [[46, 100, 270, 72]];
export const blocks = [
  [94, 98, 158, 32],
  [222, 130, 32, 16],
];
export const guide = [78, 122];

export const look = [
  'At the top of Level Two there’s a tall desk with candles, and behind it a tall gentleman with horns, a waistcoat and a very long tail. He’s supposed to wrap the tail around himself once for every level that you’re to go down.',
  'He seems to have been thorough. There are loops of it on the desk, on the chair and on the floor, and one through the other. A windy doorway is on the right. The boat’s on the left.',
];

export const things = {
  minos: {
    name: 'Minos',
    called: /\b(minos|judge|horns|gentleman|clerk|demon)\b/,
    who: 'minos',
    stand: [150, 138],
    area: [160, 74, 26, 34],
    look: (game) =>
      game.is('unwound')
        ? 'Minos, Judge of the Dead, ironed, buttoned, and untangled. He keeps glancing at his tail with a kind of wonder.'
        : 'Minos, Judge of the Dead. He has a stamp, a ledger, and the look of a man whose shoelaces are tied to somebody else’s.',
    refuses: 'The Court doesn’t accept gifts. Not since the wine.',
    do: (game) =>
      game.is('unwound')
        ? ['Talk to Minos']
        : [
            'Talk to Minos',
            'Ask Minos to judge me',
            'Ask Minos to judge Virgil',
            'Ask Minos to judge himself',
          ],
    chat: (game) =>
      game.is('unwound')
        ? [
            'Go down, madam. Mind the wind. And thank you. I had thought that I’d simply be like that now.',
            'One wrap. Imagine. I’ve been guilty of almost nothing.',
          ]
        : [
            'Next! State your sins, clearly, and I’ll wrap the tail around — ah. No. One moment. It won’t — it’s gone under. I had a fraudster this morning, eight times around, and before that a pope.',
            'I can’t assign you until it’s free, and I can’t free it until I’ve assigned somebody. It goes by *judgment*, you see. Only a judgment moves it, and there’s been nobody that I could decide about.',
          ],
    topics: {
      dan: (game) =>
        game.is('unwound')
          ? 'Algieri, D. Every day at 7:45. He always asked for Nine. I told him that Nine’s for treachery, and he said that he knew what it was for, and could he have a space near the wall.'
          : 'I’ve a card on him here somewhere, under the — under me. If I could only get up.',
      tail: 'One wrap for each level. It’s a beautiful system. It assumes that one never has two people in the same afternoon.',
      hell: 'It’s a very fair building. Nobody’s here who hasn’t had it explained to them.',
      stamps:
        'I assign. I don’t validate. That’s Francesca, through there, if you can stand up in it.',
      job: 'I was a king, and I judged the living, and I thought, how much worse can it be?',
      bea: 'You? I can’t tell. You’re not dead, and you’ve claimed nothing that you weren’t entitled to. It’s very irregular.',
      other: 'I’m not able to look that up. I’m not able to reach.',
    },
  },
  tail: {
    name: 'tail',
    called: /\b(tail|knot|loops?)\b/,
    stand: [212, 152],
    area: [200, 126, 78, 30],
    look: (game) =>
      game.is('unwound')
        ? 'One tail, with one neat curl in it.'
        : 'You’ve seen wool like that, and the box that the Christmas lights are in. Pulling only makes it tighter. It isn’t that kind of knot.',
    do: ['Pull tail', 'Untie tail'],
  },
  ledger: {
    name: 'ledger',
    called: /\b(ledger|papers?|cards?|desk|book)\b/,
    area: [198, 88, 20, 14],
    look: 'It has everybody’s name, and what for. It’s in a lovely hand, and you notice, because you would, that he’s been carrying a seven since the reign of Tiberius.',
  },
  candles: {
    name: 'candles',
    called: /\b(candles?|flames?|fire)\b/,
    area: [94, 14, 16, 22],
    look: 'They burn upward, out of habit.',
  },
};

export const exits = [
  {
    id: 'boat',
    name: 'the boat',
    called: /\b(boat|shuttle|back|up|river|left|west)\b/,
    area: [46, 128, 6, 30],
    picture: [0, 72, 44, 64],
    stand: [60, 142],
    to: 'river',
    arrive: [206, 142],
    look: 'Charon’s waiting. He has nowhere to be.',
    sound: 'oar',
  },
  {
    id: 'doorway',
    name: 'the windy doorway',
    called: /\b(doorway|door|wind|windy|down|on|right|east|level two|level 2)\b/,
    area: [280, 100, 40, 8],
    picture: [276, 40, 44, 52],
    stand: [296, 114],
    to: 'wind',
    arrive: [34, 142],
    look: 'It’s blowing hard in there. A hat goes by, and then the same hat.',
  },
];

export const says = {
  pull: 'You pull. It tightens. Minos makes a small, high noise, and then pretends that it was the chair.',
  untie:
    'You follow one end of it over, under and around, and find that you’re holding the other end. It isn’t tied. It’s *undecided*.',
  poet: {
    says: 'Him? I did him in the year 19. He’s Limbo: no wraps at all. It’s hardly exercise.',
    who: 'minos',
  },
  others: {
    says: 'You? A wrap for you? I’ve been trying, madam. You’ve kept every receipt. I can’t find a thing.',
    who: 'minos',
  },
  judge: [
    '“You could do yourself,” you say. “You’re here, aren’t you? How many levels does it say for you?”',
    {
      says: 'I? But nobody has ever — I’ve judged … well. Proud. That’s one. I was cruel to that young man about the bull. No, he got out. And I’ve sat here for three thousand years telling people where to go, and I never once asked one of them how he’d got there.',
      who: 'minos',
    },
    'The tail stirs. It slides off the desk, and out from under the chair, loop after loop, like a rope going over the side of a ship. When it’s done, there’s one turn of it around his waist, and he’s looking at it.',
    { says: 'One. Only lost. I’m on *Level One*. I could have been playing cards.', who: 'minos' },
    {
      says: 'Algieri, you said? Here’s his card. He comes every day. He asks for Nine, and he always parks by the wall. Go through, madam. Keep hold of something.',
      who: 'minos',
    },
  ],
  stopped: {
    says: 'One moment, one *moment*! Nobody goes down who hasn’t been assigned, and nobody’s being assigned, because of the — because I’m — would you give me a hand with this?',
    who: 'minos',
  },
};

export const hints = (game) =>
  game.is('unwound')
    ? [
        'On we go, I think. It’s breezy.',
        'The doorway on the right. I hope that you brought your husband’s umbrella.',
        'GO THROUGH THE DOORWAY.',
      ]
    : [
        'It’s no good pulling. It only moves for a judgment, and he can’t think of anybody to judge.',
        'There’s one person at that desk who has never been judged by anybody.',
        'TELL MINOS TO JUDGE HIMSELF.',
      ];
