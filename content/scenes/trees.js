// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

/** An air freshener, the size of a tree, on a string that goes up into the dark. */
function pine(pen, x, y, high, [color, shade], near = 0) {
  const top = y - high;
  pen.near(near).ink('W').line(x, 0, x, top).ink('k');
  const half = high * 0.3;
  for (const grow of [1, 0]) {
    pen.ink(grow ? 'k' : color);
    for (let part = 0; part < 3; part++) {
      const [from, wide] = [top + part * high * 0.24, half * (0.55 + part * 0.24)];
      pen.poly(
        ...[
          x,
          from - grow,
          x + wide + grow * 2,
          from + high * 0.36 + grow,
          x - wide - grow * 2,
          from + high * 0.36 + grow,
        ].map(Math.round),
      );
    }
    pen.rect(
      Math.round(x - half * 0.7) - grow,
      Math.round(y - high * 0.16) - grow,
      Math.round(half * 1.4) + grow * 2,
      Math.round(high * 0.16) + grow * 2,
    );
  }
  pen
    .ink(shade)
    .line(x, top + 8, x, Math.round(y - high * 0.2))
    .ink('k')
    .oval(x, top + 5, 1, 1)
    .near(0);
}

/** Level Seven: the wood. Each was violent against somebody's upholstery. */
export function paint(pen, game) {
  pen
    .near(0)
    .fade('kkg', 0, 0, 320, 96)
    .fade('gkk', 0, 96, 320, 80)
    .ink('g')
    .specks(160, 0, 98, 320, 76, 6)
    .ink('G')
    .specks(40, 0, 98, 320, 76, 15);
  for (const [x, high] of [
    [16, 56],
    [50, 62],
    [88, 50],
    [124, 64],
    [160, 54],
    [196, 60],
    [232, 52],
    [268, 62],
    [304, 54],
  ])
    pine(pen, x, 98, high, ['gk', 'g']);
  for (const [x, high, colors] of [
    [36, 74, ['g', 'G']],
    [104, 78, ['c', 'C']],
    [178, 74, ['g', 'G']],
    [250, 80, ['m', 'M']],
  ])
    pine(pen, x, 118, high, colors, 118);
  if (!game.has('freshener') && !game.is('hung')) pine(pen, 142, 134, 46, ['G', 'g'], 134);
  pine(pen, 292, 160, 92, ['g', 'G'], 160);
  pen.ink('k').rect(300, 62, 20, 40).ink('n').rect(302, 64, 18, 38);
  // Somebody's words, on one of them, as there are on all of them.
  pen.near(118).ink('k').textMiddle('NEW', 104, 100).near(0);
}

export const name = 'Level 7: the wood';
export const start = [28, 140];
export const tune = 'garden';
export const floor = [
  [4, 120, 312, 52],
  [296, 104, 24, 20],
];
export const blocks = [[276, 150, 30, 12]];
export const guide = [62, 134];

export const look = [
  'You’re in a wood, and it’s made of cardboard. The trees hang from strings that go up into the dark, and turn a little, though there’s no wind. PINE, they smell of, and NEW CAR, and something that was going to be COCONUT.',
  'If you stand still, you can hear them breathing out. A brown doorway’s on the right, and behind it something heavy is walking up and down.',
];

export const things = {
  trees: {
    name: 'little tree',
    called:
      /\b(trees?|little tree|pine|fresheners?|air fresheners?|wood|woods|branch|twig|cardboard)\b/,
    stand: [142, 142],
    area: [124, 86, 38, 50],
    look: 'They were the ones who left things in cars. It might have been a sandwich, in August, or a fish. Now they hang here, and make amends. One of the smaller ones, bright green, is just within your reach.',
    do: ['Take little tree', 'Talk to little tree'],
    chat: [
      '“You could *ask*,” says a very small voice, from the string. “People just pull.”',
      '“It was egg salad,” says another. “It was somebody else’s car. I think of it every day.”',
    ],
    topics: {
      dan: '“He has one of us on his mirror,” says the tree. “Ocean. She says that he talks to her.”',
      other: '“We only do smells,” says the tree.',
    },
  },
  strings: {
    name: 'strings',
    called: /\b(strings?|dark|ceiling)\b/,
    area: [0, 0, 320, 30],
    look: 'They go up a very long way. At the top there must be a mirror, and at the mirror a windshield, and beyond that you’d rather not speculate.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the tombs',
    called: /\b(back|tombs|left|west|up)\b/,
    area: [4, 122, 8, 48],
    picture: [0, 100, 10, 76],
    stand: [20, 140],
    to: 'tombs',
    arrive: [308, 124],
    look: 'Back to the tombs.',
  },
  {
    id: 'doorway',
    name: 'the brown doorway',
    called: /\b(doorway|door|brown|on|down|right|east|maze)\b/,
    area: [306, 104, 14, 12],
    picture: [300, 60, 20, 42],
    stand: [310, 126],
    to: 'maze',
    arrive: [30, 150],
    look: 'Behind it something snorts, and says “Excuse me” to a wall.',
  },
];

export const says = {
  first: [
    'You reach up and take hold of the little green one, and pull. “*Ow*,” it says. “Why do you tear me? Have you no pity?”',
    'You let go at once. “I’m so sorry,” you say. “I didn’t know.” There’s a rustle. “She said *sorry*,” says somebody farther back.',
  ],
  second: [
    '“May I?” you say. “It’s for somewhere that smells terrible.”',
    '“How terrible?” says the little tree; and there’s a longing in it that goes to your heart. You tell it. “*Yes*,” it says. “Oh, yes. Take me there.” It lets go of the string by itself.',
  ],
};

export const hints = (game) =>
  game.has('freshener')
    ? [
        'That will be useful, farther down. I won’t say what for. You’ll know.',
        'The next room’s through the brown doorway.',
        'GO THROUGH THE BROWN DOORWAY.',
      ]
    : [
        'I had a wood like this in one of mine. It had feelings, too. One should ask.',
        'There’s a little one within reach. Farther down there’s a place where you’d give anything for the smell of pine.',
        'TAKE THE LITTLE TREE, and then, politely, again.',
      ];
