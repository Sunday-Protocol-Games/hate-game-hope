// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { car } from '../art/building.js';

/** The man at the bottom, who is stuck in it to the waist, and whose own wings are what freezes it. */
export function paint(pen, game) {
  const isStill = game.is('still');
  pen
    .near(0)
    .fade(isStill ? 'kbb' : 'kkb', 0, 0, 320, 110)
    .ink('W')
    .specks(40, 0, 0, 320, 90, 14);
  // His wings, which are a bat's, and each as wide as a street.
  for (const side of [-1, 1]) {
    const at = (x, y) => [160 + side * x, y];
    const tips = isStill
      ? [
          [30, 60],
          [70, 34],
          [96, 62],
          [92, 110],
          [70, 96],
          [52, 112],
          [36, 98],
        ]
      : [
          [30, 56],
          [84, 6],
          [150, 20],
          [146, 66],
          [118, 54],
          [100, 82],
          [74, 66],
          [54, 92],
        ];
    pen
      .ink('k')
      .poly(...tips.flatMap(([x, y]) => at(x, y)))
      .ink('dk', 6)
      .poly(
        ...tips.map(([x, y]) => [x * 0.97, y + 2]).flatMap(([x, y]) => at(x, y).map(Math.round)),
      );
    pen
      .ink('l')
      .line(...at(30, 58), ...at(...tips[1]))
      .line(...at(...tips[1]), ...at(...tips[3]))
      .line(...at(...tips[1]), ...at(...tips[5]));
  }
  // Himself: blue with cold, gray with everything else.
  pen
    .near(112)
    .ink('k')
    .poly(118, 114, 122, 74, 138, 62, 182, 62, 198, 74, 202, 114)
    .fadeIn('Bbd', 121, 113, 125, 76, 139, 64, 181, 64, 195, 76, 199, 113);
  // The scarf that somebody knitted, and the head above it.
  pen
    .ink('k')
    .oval(160, 42, 25, 24)
    .ink('B')
    .oval(160, 42, 23, 22)
    .ink('lB', 7)
    .oval(160, 49, 18, 13);
  for (const side of [-1, 1]) {
    pen
      .ink('k')
      .wide(8, 160 + side * 16 - 4, 22, 160 + side * 36 - 4, 10, 160 + side * 42 - 4, 24)
      .ink('l')
      .wide(5, 160 + side * 16 - 3, 23, 160 + side * 36 - 3, 12, 160 + side * 42 - 3, 24);
    // Six eyes in the poem. He's got two, and they've been crying.
    pen
      .ink('W')
      .oval(160 + side * 9, 38, 5, 4)
      .ink('b')
      .oval(160 + side * 9, isStill ? 38 : 40, 2, 2)
      .ink('k')
      .line(160 + side * 4, 31, 160 + side * 14, isStill ? 32 : 35);
    pen.ink('C').rect(160 + side * 10, 43, 2, isStill ? 3 : 9);
  }
  pen
    .ink('k')
    .rect(156, 46, 8, 3)
    .ink('W')
    .poly(142, 54, 160, 50, 178, 54, 172, 68, 160, 76, 148, 68)
    .ink('l')
    .line(150, 58, 152, 68)
    .line(160, 56, 160, 72)
    .line(170, 58, 168, 68);
  if (isStill) pen.ink('k').line(152, 55, 160, 57, 168, 55);
  else pen.ink('k').line(152, 57, 160, 54, 168, 57);
  pen
    .ink('k')
    .rect(148, 14, 24, 7)
    .ink('b')
    .rect(149, 15, 22, 5)
    .ink('Y')
    .rect(157, 16, 6, 3)
    .ink('k')
    .rect(145, 20, 30, 2);
  pen.ink('k').rect(130, 70, 60, 10).ink('m');
  for (let x = 131; x < 189; x += 8) pen.ink((x >> 3) % 2 ? 'm' : 'M').rect(x, 71, 8, 8);
  pen
    .ink('k')
    .rect(176, 78, 12, 22)
    .ink('m')
    .rect(177, 79, 10, 19)
    .ink('M')
    .rect(177, 84, 10, 4)
    .rect(177, 92, 10, 4)
    .near(0);
  // The ice that he's in, or what's left of it.
  pen
    .fade(isStill ? 'cBcb' : 'CWCB', 0, 108, 320, 68)
    .ink('W')
    .poly(108, 112, 122, 104, 134, 110, 160, 105, 184, 110, 200, 104, 214, 112);
  if (isStill)
    for (const [x, y] of [
      [80, 130],
      [150, 124],
      [230, 136],
      [120, 158],
    ])
      pen
        .ink('C')
        .oval(x, y, 22, 3)
        .ink('W')
        .rect(x - 8, y - 1, 12, 1);
  // By the wall, with its inside light on: a gray sedan, with a dent.
  car(pen, 250, 134, ['l', 'd'], { lit: true });
  pen.near(134).ink('k').rect(272, 122, 3, 3).near(0);
}

export const name = 'Level 9: the bottom';
export const isTall = true;
export const start = [30, 150];
export const tune = 'ice';
export const weather = (game) => (game.is('still') ? null : 'gale');
export const floor = [[4, 122, 312, 50]];
export const blocks = [[246, 122, 70, 14]];
export const dangers = (game) =>
  game.is('still') ? [] : [{ area: [124, 116, 76, 26], death: 'wings' }];
export const guide = [56, 142];

export const look = (game) =>
  game.is('still')
    ? 'It’s stopped blowing. The ice is going soft around him, and there’s a sound of dripping, all over Level Nine, like the end of a winter. By the wall is a gray sedan with its inside light on.'
    : [
        'He’s as big as a building, and he’s in the ice to the waist. His wings go up, and down, and up, and it’s the wind from them that freezes the lake that he’s stuck in. He has a parking attendant’s cap, much too small, and a purple scarf. He’s crying, without making any noise about it.',
        'Behind him, against the wall, is a gray sedan. It’s got a dent in the door, and a sticker from a lake, and the light’s on inside. You can’t get to it through that wind.',
      ];

export const things = {
  bottom: {
    name: 'the man at the bottom',
    called:
      /\b(man at bottom|bottom|devil|satan|lucifer|giant|attendant|him|himself|man|demon|manager)\b/,
    who: 'bottom',
    stand: [92, 150],
    area: [116, 8, 88, 104],
    look: (game) =>
      game.is('still')
        ? 'He’s taken off his cap, and is turning it around in his hands.'
        : 'You’d been led to expect somebody different. He looks like a man at a bus station. The scarf’s been knitted by hand, and by somebody who was learning.',
    refuses: 'That’s — for me? No, no. No. You’ll want it.',
    do: (game) =>
      game.is('still')
        ? ['Talk to man at the bottom']
        : [
            'Talk to man at the bottom',
            'Ask him for a stamp',
            'Ask him for the exit',
            'Ask him how he is',
          ],
    chat: (game) =>
      game.is('still')
        ? [
            'Nobody’s asked me that. You know, in all this time? They ask me what it’s *like*. They ask if I’m sorry. One of them asked me for a photograph.',
            'He’s in the car. He’s all right. He’s been trying to say something. I didn’t like to listen, but it’s very quiet down here.',
          ]
        : [
            'If I stop, I’ll go under. If I don’t stop, it freezes. I know. I *know* it’s me. Everybody who comes by tells me that it’s me.',
            'Exit’s behind me. Everything’s behind me. Go around. Everybody goes around.',
            'I’m fine. (A tear comes down, as big as a mailbox, and freezes on the way.) I’m *fine*.',
          ],
    topics: {
      dan: 'The blue suit. He eats his lunch down here. He gave me the scarf. He said that his wife was learning to knit, and there’d been a few.',
      feelings: null, // that's the one: see places/lower.js
      scarf: 'It’s got a hole in it. I like the hole. I put my thumb in it.',
      hell: 'I didn’t want to *run* it. I had one disagreement at work.',
      job: 'It was a good job, too, the one before. I had a view.',
      hope: 'They made me put up that sign. I’d have put “Mind your head.”',
      exit: 'It’s straight down. You go past me, and down, and there’s a place where down turns into up. Everybody’s always surprised.',
      stamps:
        'I’ve got the last one. Nobody ever asks me for it. They ask to speak to a manager, and then they see that it’s me.',
      other: 'I couldn’t say. I don’t get out.',
    },
  },
  sedan: {
    name: 'Dan’s car',
    called: /\b(car|sedan|gray car|dan|husband|dent|light)\b/,
    stand: [262, 144],
    area: [250, 108, 62, 28],
    look: (game) =>
      game.is('still')
        ? 'It’s your car. It’s been washed. There’s somebody in the driver’s seat, with his hands at ten and two, and it isn’t going anywhere.'
        : 'You’d know that dent anywhere: you put it there, and he told the insurance that it was a goose. There’s somebody in the driver’s seat.',
    do: ['Go to car'],
  },
  scarf: {
    name: 'the scarf',
    called: /\b(scarf)\b/,
    area: [130, 70, 60, 30],
    look: 'It’s purple, and pink where the purple ran out, and there’s a hole in the third row, where the phone rang. You made that. You’d thought that he’d left it on a train.',
  },
  wings: {
    name: 'the wings',
    called: /\b(wings?|wind|gale)\b/,
    look: (game) =>
      game.is('still')
        ? 'They’re folded. They’re rather beautiful, folded.'
        : 'They go up. They go down. He can’t stop. He looks as if he’d started for some good reason, and it had been a long time ago.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back across the ice',
    called: /\b(back|ice|left|west|up)\b/,
    area: [4, 124, 8, 48],
    picture: [0, 112, 10, 62],
    stand: [18, 148],
    to: 'ice',
    arrive: [292, 138],
    look: 'Back across the ice.',
  },
  {
    id: 'car',
    name: 'the car',
    called: /\b(car door|car|sedan|dan)\b/,
    area: [262, 136, 40, 5],
    picture: [250, 108, 62, 28],
    stand: [280, 146],
    to: 'car',
    arrive: [160, 150],
  },
];

export const says = {
  ask: [
    'You go as near as the wind will let you. You put your hands around your mouth. “*Hey*,” you shout. “How are *you*?”',
    'The wings go up. They don’t come down.',
    { says: 'What?', who: 'bottom' },
    '“I said, how are you? You don’t look very well.”',
    {
      says: 'I’m — no. No, I’m not, I’m not, I’m not at all. I’m so *cold*. And I’m so tired of being, and I thought that if I just kept *going* — and everybody walks *past*—',
      who: 'bottom',
    },
    'It takes a while. You’ve sat across a desk from a good many people on the fourteenth of April, and you know what it is to have kept it in a box all year. You find that you’ve got a tissue. It’s no use at all, at that size, but he takes it, between two fingernails, and holds it.',
    'And the wind’s stopped. He looks up at his own wings, and then, very carefully, he folds them. All around him the ice says *tick*.',
    {
      says: 'Oh. Oh, that’s — was it only … ? Give me your ticket. Nobody ever asks. Here.',
      who: 'bottom',
    },
    'The ninth box says, in very small, neat letters, *Thank you*.',
  ],
  blown:
    'You put your head down and walk at it. The wings come down, and you’re back by the wall with ice in your eyebrows. One more like that will be the end of you.',
  farewell: [
    {
      says: 'This is as far as I go. I’m only reason, you know. I’m very good on stairs. But I don’t think that you’ll want me in there.',
      who: 'virgil',
    },
    'You’d like to shake his hand, and you both look at it, and laugh. “Did you ever finish it?” you say. “Your poem?”',
    {
      says: 'No. I wanted it burned, because it had gaps in it. And they didn’t burn it, and people have loved it for two thousand years, gaps and all. I’ve been wondering, these last few levels, if I’ve been a bit of a fool. Go on. He’s been in there for three hours.',
      who: 'virgil',
    },
    'When you look back, there’s only a lanyard, turning on the hook of a cone.',
  ],
};

export const hints = (game) =>
  game.is('still')
    ? ['You know where to go.', 'He’s in the car.', 'GO TO THE CAR.']
    : [
        'Everybody who comes by tells him what he is, or asks him for something.',
        'It’s what you’d ask anybody. It’s what nobody’s asked Dan.',
        'ASK HIM HOW HE IS.',
      ];
