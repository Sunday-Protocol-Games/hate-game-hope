// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { flame, sign } from '../art/building.js';
import { farinata } from '../art/crowd.js';

/** A tomb with its lid off, and somebody's opinion burning in it. */
function tomb(pen, x, y, wide = 46) {
  const middle = x + wide / 2;
  pen
    .near(y)
    .ink('k')
    .poly(x - 2, y - 16, x + wide + 2, y - 16, x + wide, y, x, y)
    .fadeIn('lld', x, y - 14, x + wide, y - 14, x + wide - 2, y - 2, x + 2, y - 2);
  pen.ink('k').rect(x + 3, y - 18, wide - 6, 4);
  flame(pen, middle - 11, y - 15, 13);
  flame(pen, middle + 9, y - 15, 16);
  pen.near(0);
}

/** Level Six: the heretics, in their reserved spaces. */
export function paint(pen) {
  pen
    .near(0)
    .fade('krn', 0, 0, 320, 92)
    .ink('k')
    .rect(0, 0, 320, 8)
    .poly(0, 92, 0, 70, 40, 78, 90, 66, 150, 80, 214, 64, 270, 76, 320, 60, 320, 92);
  pen
    .fade('nrk', 0, 92, 320, 84)
    .ink('k')
    .specks(140, 0, 94, 320, 80, 4)
    .ink('n')
    .specks(90, 0, 94, 320, 80, 11);
  for (const [x, y] of [
    [14, 100],
    [76, 98],
    [142, 101],
    [206, 99],
    [268, 101],
  ])
    tomb(pen, x, y, 34);
  sign(pen, 14, 40, 76, ['RESERVED', 'FOREVER'], { ground: 'b' });
  pen.ink('l').rect(50, 64, 3, 24);
  // His, which is larger, and which he's standing up in.
  tomb(pen, 128, 142, 68);
  pen.near(142).ink('k').rect(134, 128, 56, 11).ink('W').textMiddle('FARINATA', 162, 130).near(0);
  // A part of the floor that's on fire, and says so.
  pen
    .ink('Y')
    .poly(216, 126, 262, 122, 274, 148, 246, 160, 210, 150)
    .ink('RY')
    .poly(219, 128, 260, 125, 270, 147, 246, 157, 214, 148);
  for (const [x, y] of [
    [226, 146],
    [244, 152],
    [258, 142],
    [240, 136],
  ])
    flame(pen, x, y, 11);
  sign(pen, 262, 104, 50, ['ON FIRE'], { ground: 'Y', letters: 'k' });
  pen.ink('k').rect(300, 60, 20, 34).fade('kg', 302, 62, 18, 32);
}

export const people = () => [{ drawings: farinata, x: 162, y: 130, every: 3, near: 141 }];

export const name = 'Level 6: the tombs';
export const start = [34, 148];
export const tune = 'dread';
export const weather = 'embers';
export const floor = [[4, 104, 312, 68]];
export const blocks = [
  [124, 126, 76, 18],
  [262, 102, 46, 18],
];
export const dangers = [
  { area: [210, 122, 274, 120, 280, 150, 246, 162, 206, 152], death: 'lava' },
];
export const guide = [84, 134];

export const look = [
  'These are the reserved spaces on Level Six. Each has an open tomb in it, on fire, and in every tomb is somebody who was quite sure. Part of the floor’s on fire as well. There’s a sign on it.',
  'In the middle one a man’s standing up, from the waist, with his arms folded, as if he held Hell in great contempt. The name on it is FARINATA. There’s a dark green doorway at the far right.',
];

export const things = {
  farinata: {
    name: 'Farinata',
    called: /\b(farinata|man|soldier|heretic|general)\b/,
    who: 'farinata',
    stand: [112, 150],
    area: [148, 98, 28, 32],
    look: 'Farinata degli Uberti, who saved Florence once, and was never thanked for it. He’s up to his waist in fire, and holds himself as if it were a balcony.',
    refuses: 'I don’t want things. I had things. I want *news*.',
    do: ['Talk to Farinata', 'Give newspaper to Farinata'],
    chat: (game) =>
      game.is('farinata')
        ? [
            'Rain, you say. *Rain*. And a tire at half price. I can see it as if I were there.',
            'Go down. Tell him what I saw, or don’t. He’ll be there for it either way.',
          ]
        : [
            'Who were your people? Were they for the Emperor or for the Pope? Taxes? Everybody was for *something*, madam.',
            'We see like those with bad eyes, here: only what’s far off. I can tell you who’ll be mayor of Florence in ninety years. I can’t tell you if it’s Tuesday. When a thing comes near, it goes out. Nobody has brought me *today* in seven centuries.',
          ],
    topics: {
      dan: (game) =>
        game.is('farinata')
          ? 'I told you what I saw. He had dirt on his knees, and he was laughing at something that you’d said.'
          : 'I see somebody. He’s a year off, so he’s quite clear. But I give nothing for nothing. Tell me what day it is.',
      news: 'What’s happening *now*. Any of it. I’m not particular.',
      time: 'Exactly. What *is* it?',
      hell: 'I’ve seen better sieges.',
      job: 'I saved a city, and they pulled down my house, and made the place where it stood into a square, so that nobody could build there again. I believe that people park on it.',
      stamps:
        'I have the stamp. One must do something with one’s hands. It’s yours for today’s date and whatever comes with it.',
      other: 'That’s too near. I can’t see it. Ask me about the year 2300.',
    },
  },
  tombs: {
    name: 'tombs',
    called: /\b(tombs?|graves?|flames?|coffins?|spaces?)\b/,
    area: [14, 80, 100, 22],
    look: 'They thought that the soul died with the body, and they’ve been lying here arguing about it ever since. The lids are off until Judgment Day, for ventilation.',
  },
  fire: {
    name: 'floor that’s on fire',
    called: /\b(floor|fire|lava|sign|burning)\b/,
    area: [210, 120, 66, 42],
    look: 'ON FIRE, says the sign. It’s a very honest sign. You feel that you could get along with whoever wrote it.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the gate',
    called: /\b(back|gate|dis|left|west|up)\b/,
    area: [4, 110, 8, 60],
    stand: [18, 146],
    to: 'dis',
    arrive: [250, 112],
    look: 'What’s left of the gate.',
  },
  {
    id: 'doorway',
    name: 'the green doorway',
    called: /\b(doorway|door|green doorway|green|on|down|right|east|woods?|trees?)\b/,
    area: [302, 104, 18, 14],
    picture: [300, 58, 20, 36],
    stand: [310, 126],
    to: 'trees',
    arrive: [28, 140],
    look: 'It’s dark, and green, and smells strongly of pine.',
  },
];

export const says = {
  give: [
    'You give him the EVENING MIDWAY. He takes it in both hands. He looks at the date for so long that the corner begins to smoke.',
    {
      says: '“Wednesday.” It’s *Wednesday*. And it’s raining. And there’s a plant closed, three hundred and forty jobs. A man is selling a tire. Oh, look at it all, just *lying* there.',
      who: 'farinata',
    },
    {
      says: 'I’ll pay you for it. I see your husband. It’s a year from now, so he’s as clear as you are. He’s on his knees in some dirt, behind a building with a flat roof. He’s putting in tomatoes. There’s flour on his arms, I don’t know why. You’re in the doorway, and you’ve said something, and he’s laughing.',
      who: 'farinata',
    },
    {
      says: 'I don’t know what comes between here and there. It’s too near. Give me your ticket.',
      who: 'farinata',
    },
    'He stamps the sixth box, standing, as if he were signing a treaty. Then he opens the paper to page two, and is gone from you entirely.',
  ],
  stopped: {
    says: 'Nobody passes who hasn’t told me something. It’s not a rule. It’s only that I’m very large, and I’ve been alone since 1264.',
    who: 'farinata',
  },
};

export const hints = (game) =>
  game.is('farinata')
    ? [
        'I’d keep to the edge. Part of that floor means it.',
        'The green doorway, on the right.',
        'GO THROUGH THE GREEN DOORWAY.',
      ]
    : game.has('newspaper')
      ? [
          'He can see everything except what’s happening. You’ve something in your purse with nothing else in it.',
          'He’d give a good deal for today.',
          'GIVE NEWSPAPER TO FARINATA.',
        ]
      : [
          'He wants today’s news. Somebody left a paper lying about, not far back.',
          'There were magazines in the reception area at the gate.',
          'GO BACK, TAKE NEWSPAPER from the table, and bring it here.',
        ];
