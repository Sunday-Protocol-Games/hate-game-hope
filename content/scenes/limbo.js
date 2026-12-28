// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { door, sign } from '../art/building.js';
import { poets } from '../art/crowd.js';

/** Limbo is a waiting room, and it's a nice one. Nobody in it did anything wrong. */
export function paint(pen, game) {
  pen.near(0).ink('W').rect(0, 0, 320, 14).ink('lW', 9).rect(0, 14, 320, 80);
  for (let x = 0; x < 320; x += 40) pen.ink('l').rect(x, 0, 1, 14);
  for (const x of [50, 170, 280])
    pen
      .ink('Y')
      .rect(x - 24, 4, 48, 6)
      .ink('W')
      .rect(x - 22, 5, 44, 4);
  pen.ink('c').rect(0, 72, 320, 3).ink('l').rect(0, 90, 320, 5).ink('d').rect(0, 95, 320, 1);
  door(pen, 26, 95, { wide: 28, high: 56, paint: 'c', words: 'OUT' });
  // Now serving.
  pen
    .ink('k')
    .rect(78, 22, 74, 28)
    .ink('r')
    .textMiddle('NOW SERVING', 115, 26)
    .ink('R')
    .textMiddle('4', 115, 37);
  // A painting of a field, which is as near as it gets.
  pen
    .ink('n')
    .rect(166, 22, 52, 36)
    .ink('C')
    .rect(169, 25, 46, 14)
    .ink('G')
    .rect(169, 39, 46, 16)
    .ink('g')
    .specks(50, 169, 42, 46, 13, 8)
    .ink('Y')
    .oval(204, 31, 4, 4);
  sign(pen, 164, 62, 58, ['LIMBO'], { ground: 'c', letters: 'W' });
  // The vending machine, and the bag that hangs there.
  pen
    .near(98)
    .ink('k')
    .rect(262, 30, 46, 70)
    .ink('r')
    .rect(263, 31, 44, 68)
    .ink('k')
    .rect(267, 36, 28, 44)
    .ink('W')
    .rect(268, 37, 26, 42);
  for (let shelf = 0; shelf < 4; shelf++) {
    pen.ink('d').rect(268, 46 + shelf * 10, 26, 1);
    for (let bag = 0; bag < 4; bag++)
      if ((bag + shelf) % 3)
        pen.ink('YgmB'[(bag * 3 + shelf) % 4]).rect(269 + bag * 6, 39 + shelf * 10, 5, 7);
  }
  pen
    .ink('n')
    .poly(281, 60, 287, 58, 290, 66, 284, 68)
    .ink('l')
    .rect(299, 42, 5, 9)
    .ink('k')
    .rect(300, 44, 3, 1)
    .rect(268, 84, 26, 9)
    .near(0);
  // Chairs along the wall, and the souls in them, who are mostly the wall by now.
  for (let chair = 0; chair < 4; chair++)
    pen
      .ink('c')
      .rect(80 + chair * 20, 74, 15, 12)
      .ink('k')
      .rect(80 + chair * 20, 86, 15, 1)
      .rect(82 + chair * 20, 87, 1, 9)
      .rect(92 + chair * 20, 87, 1, 9);
  pen
    .ink('lW', 6)
    .oval(107, 72, 5, 6)
    .rect(101, 78, 12, 12)
    .oval(147, 72, 5, 6)
    .rect(141, 78, 12, 12);
  // Linoleum.
  pen.ink('W').rect(0, 96, 320, 80);
  for (let row = 0; row < 7; row++) {
    const [y, high] = [96 + row * 9 + row * row * 0.6, 10 + row * 1.2];
    const wide = 26 + row * 5;
    for (let tile = -8; tile < 9; tile++)
      if ((tile + row) % 2 === 0)
        pen
          .ink('lW', 6)
          .rect(Math.round(160 + tile * wide), Math.round(y), Math.round(wide), Math.round(high));
  }
  // The card table.
  pen
    .near(134)
    .ink('k')
    .poly(120, 116, 208, 116, 218, 134, 110, 134)
    .ink('g')
    .poly(122, 117, 206, 117, 215, 132, 113, 132);
  pen.ink('k').rect(114, 134, 3, 18).rect(212, 134, 3, 18).rect(110, 133, 108, 2);
  pen
    .ink('W')
    .rect(130, 121, 5, 6)
    .rect(137, 122, 5, 6)
    .rect(182, 120, 5, 6)
    .rect(189, 121, 5, 6)
    .ink('r')
    .rect(131, 123, 2, 2)
    .rect(183, 122, 2, 2);
  if (!game.has('obol') && !game.is('paid'))
    pen.ink('l').oval(164, 125, 5, 2).ink('W').rect(162, 123, 3, 1);
  pen.near(0);
}

export const people = () => [
  { drawings: poets[1], x: 142, y: 119, every: 1.7 },
  { drawings: poets[2], x: 186, y: 119, every: 2.1 },
  { drawings: poets[0], x: 98, y: 140, every: 1.9 },
  { drawings: poets[3], x: 230, y: 140, every: 1.5, mirrored: true },
];

export const name = 'Level 1: Limbo';
export const start = [40, 140];
export const tune = 'waiting';
export const floor = [[6, 100, 308, 72]];
export const blocks = [
  [84, 108, 160, 34],
  [258, 96, 54, 6],
];

export const look = [
  'It’s a waiting room, and it’s clean and bright, and there’s nothing the matter with it. The people here did nothing wrong. They’ve only lost their tickets. The board says NOW SERVING 4, and it has said so since before the board.',
  'Four elderly gentlemen are sitting around a card table with a small silver coin in the middle. They don’t appear to be playing cards. They appear to be stuck.',
];

export const things = {
  poets: {
    name: 'The poets',
    called: /\b(poets?|men|gentlemen|homer|horace|ovid|lucan|old men|people|table|souls)\b/,
    who: null,
    stand: [160, 148],
    area: [84, 88, 160, 54],
    look: 'You read the name tags. HOMER, who can’t see his cards, and is winning. HORACE, OVID and LUCAN. There’s a fifth chair, folded against the wall, with VIRGIL on the back in masking tape.',
    refuses: 'Ah, how kind. No, no. We want only the one thing, and it’s a word.',
    do: ['Talk to poets'],
    chat: (game) =>
      game.is('rhymed')
        ? [
            '“Park,” says Homer, softly, and shakes his head. “All that time, and it was *park*.”',
            'They’ve begun a second verse. You can hear Ovid turning somebody into a bus.',
          ]
        : [
            '“A lady!” says Horace. “With a purse! Sit, sit. We’re composing. It’s a new form, five lines, very severe, a young man brought it down from a place called Limerick. We’ve been at it since nineteen-oh-six.”',
            '“It wants one word,” says Ovid. “One! There are four of us, we have six languages, and we’ve got the *Metamorphoses* and the fall of Troy between us, and we can’t find it.” (READ THE POEM, if you’d like to see.)',
          ],
    topics: {
      dan: '“The man with the lunch? A nice man,” says Homer. “He never said much. He used to come up on his break, and sit where he could hear us. One day he asked me how Odysseus told his wife.”',
      poem: '“It’s on the table,” says Lucan. “It’s on all of us.” (READ POEM.)',
      hell: '“We did nothing wrong,” says Horace. “It’s in writing. We’ve only got to wait until somebody finds where it’s written.”',
      stamps:
        '“We’ve got a stamp,” says Homer. “I hold it, because I don’t peek. It’s yours for the word, and so’s the pot.”',
      coin: '“That’s the pot,” says Ovid. “One obol. Whoever finds the word gets it. Nobody’s had to give it up since the Edwardians.”',
      virgil:
        '“Is that Publius with you?” says Homer. “Publius! Did you ever finish it?” Virgil becomes very interested in a chair.',
      job: '“I was a customs clerk’s son,” says Horace, “and then I was on the wrong side of a war, and then I was unemployed. It’s how I got into verse.”',
      other: '“We couldn’t say,” says Horace. “We’ve been rather taken up with this.”',
    },
  },
  poem: {
    name: 'poem',
    called: /\b(poem|limerick|verse|rhyme|word|paper|line|lines)\b/,
    stand: [160, 148],
    area: [128, 117, 60, 13],
    look: [
      '*A fellow drove down in the dark,\nAnd got out, and forgot to remark\nOn which floor, by which stair,\nHe had left it, or where:\nHe had only come down here to* ______',
      '“You see the difficulty,” says Ovid. “It rhymes with *dark*. What does one do, with a chariot, that rhymes with *dark*?” (SAY the word, if you have it.)',
    ],
    do: (game) => [
      'Read poem',
      ...(game.is('rhymed') ? [] : ['Say “mark”', 'Say “shark”', 'Say “park”', 'Say “lark”']),
    ],
  },
  coin: {
    name: 'coin',
    called: /\b(coin|obol|pot|silver)\b/,
    stand: [160, 148],
    area: [156, 120, 16, 8],
    when: (game) => !game.has('obol') && !game.is('paid'),
    look: 'One small silver coin, with an owl. It’s the pot.',
  },
  vending: {
    name: 'vending machine',
    called: /\b(vending|vending machine|machine|chips|snacks?|bag)\b/,
    stand: [284, 108],
    area: [262, 30, 46, 70],
    look: 'There’s a bag of chips hanging from the end of its coil by one corner. It has been about to fall since before you were born. The glass in front of it is worn thin, at about the height of a forehead.',
    do: ['Push vending machine'],
  },
  board: {
    name: 'board',
    called: /\b(board|now serving|number|sign)\b/,
    area: [78, 22, 74, 28],
    look: 'NOW SERVING 4. Virgil says that Three was a philosopher, and that they’re still serving him.',
  },
  painting: {
    name: 'painting',
    called: /\b(painting|picture|field)\b/,
    area: [166, 22, 52, 36],
    look: 'A green field, with a sun in it. There’s a bench in front of it, very worn.',
  },
};

export const exits = [
  {
    id: 'out',
    name: 'out',
    called: /\b(out|door|back|woods|garage|exit|left|west)\b/,
    area: [22, 96, 36, 7],
    picture: [24, 24, 32, 72],
    stand: [40, 108],
    to: 'woods',
    arrive: [304, 114],
    look: 'The door back to Level One.',
  },
];

export const guide = [64, 122];

export const says = {
  solved: [
    'You say it. “Park.”',
    'Nobody moves. “*Park*,” says Horace. “As in a park. With deer.” “No,” you say. “It’s what you do with a car.” There’s a long silence, while four of the greatest poets who ever lived take off their wreaths.',
    '“He had only come down here to park,” says Homer. “Oh, that’s good. That’s very good. He’s got a car, and he’s come down, and it’s all that he wanted, and just look at him.” He’s crying a little. He feels for your ticket, finds the first box with his thumb, and stamps it.',
    'Ovid puts the coin into your hand. “Go on, before he starts reciting,” he says. “He does it from the beginning.”',
  ],
  wrong: {
    bark: '“To *bark*,” says Ovid slowly. “So that he’s a dog by now. Yes. No! No. That’s how I always do it.”',
    ark: '“An *ark*,” says Lucan. “It’s got a car in it already. What does he want with an ark?”',
    lark: '“For a *lark*,” says Horace. “It’s cheerful. That can’t be right.”',
    shark: '“A shark?” says Homer. “I had one with six heads. People said that it was too many.”',
    mark: '“*Mark* is only *remark* with its hat off,” says Horace. “We tried that in 1911.”',
    spark:
      '“To *spark*,” says Lucan. “Who’d come down here for that?” Somewhere below you, very faintly, there’s a red convertible.',
  },
  other: '“It has to rhyme with *dark*,” says Horace kindly. “What does one do, with a car?”',
  done: 'They’ve got their word. They’re passing it around, and holding it up to the light.',
  coin: '“Ah,” says Homer, without looking up, because he can’t. “That’s for whoever finds the word.”',
  push: 'You give the machine a shove. The bag swings out, and swings back. From the chairs along the wall comes a very soft sigh, as of nine hundred people who had let themselves hope.',
  tilt: 'vending',
};

export const hints = (game) =>
  game.is('rhymed')
    ? [
        'That coin is just what the ferryman takes, and we might as well be off, before Homer begins.',
        'Out of the door, and down the ramp.',
        'GO OUT, and then GO DOWN.',
      ]
    : [
        'They were all of them dead long before there were cars. You weren’t.',
        'It rhymes with *dark*. It’s the only thing that anybody comes here to do.',
        'SAY PARK.',
      ];
