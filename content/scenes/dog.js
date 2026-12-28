// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { door, hall, sign } from '../art/building.js';
import { dog } from '../art/dog.js';

const isFed = (game) => game.is('fed lasagna') && game.is('fed bread');

export function paint(pen, game) {
  hall(pen, { wall: 88, lamps: [70, 210], back: 'gk', floor: 'nk', tint: 'kkg' });
  // Pipes that drip, and what they drip into.
  pen.ink('k').rect(0, 34, 320, 7).ink('g').rect(0, 35, 320, 5).ink('G').rect(0, 36, 320, 1);
  for (const x of [40, 128, 250])
    pen
      .ink('k')
      .rect(x, 41, 6, 10)
      .ink('g')
      .rect(x + 1, 41, 4, 9)
      .ink('c')
      .rect(x + 2, 60, 2, 4)
      .oval(x + 3, 98, 14, 2);
  door(pen, 214, 88, { wide: 32, high: 46, paint: 'n', words: 'ROOM 3' });
  sign(pen, 56, 48, 76, ['BEWARE OF', 'DOG DOG DOG'], { ground: 'Y', letters: 'k' });
  // The door that he came in by.
  pen.ink('k').rect(0, 84, 14, 74).ink('Yk', 3).rect(0, 86, 12, 70);
  // A dish, with his name on it, three times.
  pen
    .near(154)
    .ink('k')
    .oval(268, 152, 24, 5)
    .ink('r')
    .rect(247, 146, 43, 6)
    .ink('d')
    .oval(268, 146, 21, 3)
    .near(0);
  const moods = [
    game.is('fed lasagna') ? 'fed' : 'cross',
    game.is('good boy') ? 'glad' : isFed(game) ? 'sad' : 'cross',
    game.is('fed bread') ? 'fed' : 'cross',
  ];
  if (game.is('good boy')) dog(pen, 128, 134, moods, true);
  else dog(pen, 214, 136, moods, false);
}

export const name = 'Level 3: the dog';
export const start = [30, 146];
export const tune = 'lullaby';
export const floor = [[4, 98, 312, 74]];
export const blocks = (game) => [
  game.is('good boy') ? [74, 112, 108, 26] : [160, 98, 110, 42],
  [244, 146, 48, 10],
];
export const guide = [48, 122];

export const look = (game) =>
  game.is('good boy')
    ? 'It’s damp here, and something’s dripping, and none of that matters, because there’s a very large dog asleep on his side with three expressions of perfect peace. The door to ROOM 3 is clear.'
    : [
        'Level Three is for gluttons. It’s dark and it drips. Between you and a door marked ROOM 3 lies a dog, and he’s about the size of a delivery van. He has three heads, and a sign that says so.',
        'All three are looking at your purse. There’s a dish with nothing in it.',
      ];

export const things = {
  dog: {
    name: 'the dog',
    called: /\b(dog|cerberus|heads?|good boy|boy|puppy|hound|middle|third)\b/,
    stand: [150, 148],
    area: [64, 58, 210, 82],
    look: (game) =>
      game.is('good boy')
        ? 'He’s asleep. One of his heads is snoring, one’s dreaming, and the middle one opens an eye, sees that you’re still there, and closes it.'
        : isFed(game)
          ? 'Two of the heads are chewing. The one in the middle has had nothing, and there’s nothing left. He isn’t growling. He’s only looking at you. You don’t believe that food was ever what he wanted.'
          : 'CERBERUS, says the collar. It says it on all three. Each head has its own set of teeth and its own idea about you.',
    do: ['Pet dog'],
  },
  dish: {
    name: 'dish',
    called: /\b(dish|bowl)\b/,
    stand: [232, 158],
    area: [246, 144, 46, 12],
    look: 'It’s been licked so clean that the paint’s gone. There are three names on it, and they’re all CERBERUS, and they’ve all been scratched by the same paw.',
  },
  sign: {
    name: 'sign',
    called: /\b(sign)\b/,
    area: [56, 48, 76, 24],
    look: 'BEWARE OF DOG DOG DOG.',
  },
  drips: {
    name: 'drips',
    called: /\b(drips?|pipes?|water|puddles?)\b/,
    look: 'It’s only the air conditioning from Level Two. It’s been only that since 1321.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the wind',
    called: /\b(back|wind|up|left|west|level two|level 2)\b/,
    area: [0, 100, 8, 60],
    picture: [0, 84, 13, 76],
    stand: [18, 146],
    to: 'wind',
    arrive: [210, 114],
    look: 'Back to Level Two.',
  },
  {
    id: 'door',
    name: 'Room 3',
    called: /\b(door|room 3|room three|room|on|down)\b/,
    area: [212, 88, 36, 14],
    picture: [212, 28, 36, 60],
    stand: [230, 108],
    to: 'committee',
    arrive: [40, 146],
    look: 'A brown door, marked ROOM 3. There are voices behind it, moving things and seconding them.',
  },
];

export const says = {
  lasagna:
    'You hold out the lasagna. It was the corner piece, the one that he always leaves for you. The left head takes it out of your hand as gently as a bishop, and goes somewhere private with it, in his mind.',
  bread:
    'You give the breadsticks to the head on the right. He takes all four at once, like a man with cigars.',
  both: 'That’s everything that you had. The head in the middle looks into the empty box, and then up at you.',
  box: 'You’ll want to open the box first. He’d eat it with the swan on.',
  petEarly:
    'You put out your hand, and three sets of teeth have a short discussion about it. They’re hungry. You take it back. Perhaps when they’ve got something else to do.',
  pet: [
    'You’ve nothing left to give him, so you just put your hand on the top of his head, between the ears, and scratch.',
    'Nobody has done that. You can tell. He’s held very still, as if you might stop. Then the whole of him, all two tons, leans.',
    '“Who’s a good boy?” you say; and the three heads look at one another, because they have honestly never known. “You are,” you tell the one in the middle. Then you tell the others, so that it’s fair.',
    'He lies down with a noise like a sofa coming off a truck. The door’s clear.',
  ],
  again:
    'You scratch him behind six ears, in order. It takes a while. It’s the best thing that you’ve done all day.',
  stopped: 'You take one step toward the door, and the floor begins to hum. It’s him.',
};

export const hints = (game) =>
  game.is('good boy')
    ? ['That was well done. I usually throw dirt.', 'The door’s clear.', 'GO THROUGH THE DOOR.']
    : isFed(game)
      ? [
          'Three heads, and two things to eat. But I wonder if it’s eating that he’s after.',
          'He’s a dog. When did anybody last tell him that he was a good one?',
          'PET THE DOG.',
        ]
      : game.has('leftovers')
        ? [
            'They’re hungry, and you’ve been carrying your dinner.',
            'I should open that box.',
            'OPEN BOX, then GIVE LASAGNA TO DOG, and GIVE BREADSTICKS TO DOG.',
          ]
        : [
            'Each head likes to be served separately.',
            'The lasagna for one, and the bread for another. After that you’ll have to think of something.',
            'GIVE LASAGNA TO DOG. GIVE BREADSTICKS TO DOG. Then PET DOG.',
          ];
