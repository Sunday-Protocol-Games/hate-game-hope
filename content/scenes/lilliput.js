// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { car, hall } from '../art/building.js';

/** Somebody three inches tall. */
function small(pen, x, y, coat) {
  pen
    .ink('k')
    .rect(x, y - 6, 3, 1)
    .ink('R')
    .rect(x, y - 5, 3, 1)
    .ink(coat)
    .rect(x, y - 4, 3, 2)
    .ink('k')
    .rect(x, y - 2, 1, 2)
    .rect(x + 2, y - 2, 1, 2);
}

export function paint(pen) {
  hall(pen, { wall: 84, lamps: [80, 250], back: 'dk', floor: 'dl' });
  // Compact spaces, for compact cars.
  pen.ink('W');
  for (let x = 176; x < 316; x += 9) pen.wide(1, x, 98, x + 3, 110);
  for (const [x, coat] of [
    [180, 'r'],
    [207, 'B'],
    [225, 'g'],
    [261, 'm'],
    [288, 'c'],
  ])
    pen
      .ink('k')
      .rect(x, 101, 7, 6)
      .ink(coat)
      .rect(x + 1, 102, 5, 3)
      .ink('C')
      .rect(x + 2, 100, 3, 2);
  // A town, no higher than a curb, with a steeple, and lamps in its windows.
  for (const [x, high, coat] of [
    [182, 14, 'n'],
    [196, 20, 'r'],
    [212, 12, 'l'],
    [226, 26, 'n'],
    [242, 16, 'r'],
    [258, 22, 'l'],
    [274, 13, 'n'],
    [290, 18, 'r'],
  ]) {
    pen
      .ink('k')
      .rect(x - 1, 96 - high - 1, 15, high + 1)
      .ink(coat)
      .rect(x, 96 - high, 13, high)
      .ink('k')
      .poly(x - 2, 96 - high, x + 6, 90 - high, x + 15, 96 - high);
    pen
      .ink('Y')
      .rect(x + 3, 98 - high + 1, 2, 3)
      .rect(x + 8, 98 - high + 1, 2, 3)
      .rect(x + 5, 92, 3, 4);
  }
  pen.ink('k').poly(229, 66, 233, 48, 237, 66).ink('W').rect(233, 46, 1, 4).rect(232, 47, 3, 1);
  car(pen, 8, 108, ['b', 'k']);
  // The man himself, lying down, because there are eleven hundred threads on him.
  pen.near(144).ink('k').poly(74, 128, 96, 122, 200, 124, 236, 130, 236, 142, 74, 144);
  pen
    .ink('R')
    .oval(88, 132, 10, 8)
    .ink('n')
    .oval(82, 129, 9, 7)
    .oval(80, 135, 6, 4)
    .ink('R')
    .oval(91, 133, 8, 6)
    .ink('k')
    .rect(90, 129, 3, 1)
    .rect(97, 130, 2, 1)
    .ink('r')
    .rect(94, 136, 4, 1);
  pen
    .ink('W')
    .poly(100, 126, 112, 124, 112, 140, 100, 140)
    .ink('n')
    .poly(110, 124, 158, 124, 160, 141, 110, 141)
    .ink('kn', 9)
    .rect(110, 137, 49, 4);
  pen
    .ink('n')
    .poly(116, 128, 150, 130, 152, 136, 118, 135)
    .ink('k')
    .line(116, 128, 150, 130)
    .ink('R')
    .rect(151, 131, 7, 5);
  pen
    .ink('d')
    .poly(158, 126, 214, 129, 214, 140, 158, 140)
    .ink('k')
    .line(160, 134, 212, 135)
    .rect(214, 125, 10, 16)
    .ink('n')
    .rect(215, 126, 8, 14)
    .ink('Y')
    .rect(216, 130, 5, 4);
  pen.ink('W');
  for (let x = 82; x < 222; x += 7) pen.line(x, 144, x + 3, 126 + (x % 3), x + 6, 145);
  // The ticket that they've left on him, which would cover a playing card.
  pen.ink('W').rect(128, 120, 10, 7).ink('k').rect(130, 122, 6, 1).rect(130, 124, 5, 1).near(0);
  for (const [x, y, coat] of [
    [70, 150, 'r'],
    [104, 150, 'b'],
    [109, 151, 'g'],
    [146, 150, 'r'],
    [190, 149, 'm'],
    [240, 146, 'b'],
    [246, 147, 'r'],
    [128, 119, 'g'],
  ])
    small(pen, x, y, coat);
  // Her way out, on the right, which they've built her a bridge over the main road for.
  pen
    .ink('k')
    .rect(300, 104, 20, 64)
    .fade('kr', 303, 106, 17, 60)
    .ink('Y')
    .textMiddle('ON', 311, 98);
}

export const name = 'Level 5: compact';
export const start = [40, 148];
export const tune = 'march';
export const floor = [
  [6, 112, 60, 56],
  [6, 152, 300, 18],
  [238, 112, 62, 56],
];
export const guide = [26, 136];

export const look = [
  'This corner of Level Five is for compact cars, and somebody has taken that at its word. There’s a town here, and none of it comes up to your knee. A line of very small policemen is holding back a very small crowd.',
  'What they’re looking at is a man of the ordinary size, in a brown coat. He’s lying on his back across four hundred spaces, with a net of threads over him and a parking ticket on his chest.',
];

export const things = {
  gulliver: {
    name: 'the man on the floor',
    called: /\b(gulliver|lemuel|man|giant|prisoner|man on floor)\b/,
    who: 'gulliver',
    stand: [92, 156],
    area: [70, 118, 156, 28],
    look: 'A ship’s surgeon, by the coat, with a sunburn and an apologetic expression. The threads aren’t strong. He could sit up whenever he liked. It’s only that he’s been told not to, by somebody in uniform.',
    refuses: 'I’m much obliged, but I’d have to declare it.',
    do: ['Talk to man on floor', 'Search man on floor'],
    chat: (game) =>
      game.is('free')
        ? [
            'I shall go home, I think. I’ve a wife too, at Redriff. I’ve told her about all of it, and I don’t believe that she was listening for the horses.',
            'I’m obliged to you. I do sign things. I’ve been told that it’s my chief fault, after the traveling.',
          ]
        : [
            'Good evening! Don’t be alarmed. Lemuel Gulliver, surgeon. I’ve been fined. I lay down for a moment, being tired, and it appears that I’m across four hundred and six spaces without a permit.',
            'They’ve been most correct. They read me the whole of it aloud. But the print’s exceedingly small, and I couldn’t make out the end; and I didn’t like to say so.',
          ],
    topics: {
      citation:
        'It’s here on my chest. I can feel it, but I can’t read it. I had some reading glass somewhere. They searched me, and wrote it all down: they missed one pocket, and I felt that it would be rude to mention it.',
      pocket: 'It’s a secret one, on the left. I never told them, and it’s been on my conscience.',
      spectacles: 'I kept them back in my secret pocket. Do take them! It’s on the left.',
      dan: 'Your husband steps over me every morning, and says “Excuse me.” He’s the only person who has ever got across without knocking down the customs house.',
      hell: 'I’ve been to a flying island, a country of giants, and one that was run by horses. This is very well signposted.',
      town: 'It’s a fine town, with two political parties: one that parks forward, and one that backs in. There’s been a war about it.',
      stamps: 'I’m sure that they’d stamp it for you, if I weren’t in the way.',
      swift:
        'The Dean? He wrote it all down for me. He looked at me in such an odd way when I said that I’d enjoyed the war.',
      other: 'I couldn’t say. I’m generally the last to be told.',
    },
  },
  citation: {
    name: 'the citation',
    called: /\b(citation|ticket on|fine|small print|print|notice|permit)\b/,
    stand: [132, 156],
    area: [126, 117, 14, 11],
    look: (game) =>
      game.is('spectacles')
        ? 'With his spectacles in front of yours, the print comes up like a coin from the bottom of a well.'
        : 'It’s the size of a postage stamp, and you’d guess that there are nine hundred words on it. You take off your glasses, and put them on again. It’s no good. You’d want a second pair, and stronger.',
    do: ['Read citation'],
  },
  pocket: {
    name: 'coat pocket',
    called: /\b(pockets?|secret pocket|coat|coat pocket|spectacles|glasses)\b/,
    stand: [140, 156],
    area: [110, 128, 48, 13],
    look: 'Brown broadcloth, with a great many pockets, all of them turned out and labeled by very small hands. One isn’t. It’s on the left, and it’s got a lump in it.',
    do: ['Search coat pocket'],
  },
  town: {
    name: 'town',
    called:
      /\b(town|city|houses?|steeple|buildings?|crowd|little people|small people|policemen|police)\b/,
    area: [176, 46, 130, 64],
    look: 'It has a town hall, a cathedral, a prison, and a parking authority, and the last of those is the largest. The lamps are lit. In one window, somebody the size of a clothespin is doing his taxes, at the last minute, with his head in his hands. You’d know that posture anywhere.',
  },
  threads: {
    name: 'threads',
    called: /\b(threads?|net|ropes?|strings?)\b/,
    stand: [160, 156],
    look: 'Sewing thread, eleven hundred lengths of it, all neatly tied. It’s the paperwork that’s holding him.',
    do: ['Cut threads'],
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the carts',
    called: /\b(back|carts|left|west|up)\b/,
    area: [6, 112, 8, 24],
    picture: [0, 80, 10, 90],
    stand: [22, 134],
    to: 'carts',
    arrive: [290, 94],
    look: 'Back to Level Four.',
  },
  {
    id: 'on',
    name: 'on, to the ramp',
    called: /\b(on|ramp|down|right|east|out)\b/,
    area: [294, 116, 12, 54],
    picture: [300, 96, 20, 72],
    stand: [284, 158],
    to: 'jam',
    arrive: [30, 146],
    look: 'It goes on down. There’s a noise coming up it, as of two geese in an argument.',
  },
];

export const says = {
  spectacles:
    'You put your hand into the secret pocket, with an apology, and find a pair of spectacles as thick as the bottoms of bottles. “Oh, thank heaven,” says Gulliver. “I’ve felt such a fraud.”',
  hadSpectacles: 'There’s nothing else in it but a biscuit, and he’d like to keep that.',
  read: [
    'You hold his spectacles in front of your own, and bend down until your nose is nearly on his waistcoat. You read it from the top. You always do; it’s the ones who skip to the total that get hurt.',
    '“*Whereas a* VEHICLE *is found to occupy more than one space* …” You go on to the end. You go back. You feel the thing that you feel perhaps twice in a season, when it all adds up and somebody’s been had.',
    '“This is for vehicles,” you say. “It’s *only* for vehicles. It says so in section nine. Mr. Gulliver, are you a vehicle?” He considers it, honestly, for longer than you’d have liked. “No,” he says.',
    'There’s a silence, and then a sound like rain on a tent. They’re clapping. A small man in a wig comes along the length of Gulliver’s arm, stamps your ticket with something that you can’t see, and salutes.',
    {
      says: 'I’m free? And I needn’t fill anything in? My dear lady. I haven’t much. I brought some of their cattle away in my pocket, the last time. Would you have one? She’s very little trouble.',
      who: 'gulliver',
    },
  ],
  cut: 'You could snap them with a finger. “Oh, please don’t,” says Gulliver. “It would be *resisting*.” It isn’t the threads that he’s tied up in.',
  done: 'He’s been cleared of all charges. They’re putting up a statue of you. It’s nearly four inches high.',
};

export const hints = (game) =>
  game.is('free')
    ? ['You have a cow. I find that I’ve nothing to add.', 'It’s on, and down.', 'GO ON.']
    : game.is('spectacles')
      ? [
          'You’ve got two pairs of glasses now, and there’s some very small print.',
          'Read what they’ve fined him with. All of it.',
          'READ THE CITATION.',
        ]
      : [
          'A person like you would want to read that ticket. A person like you would want better glasses.',
          'He told them about all his pockets but one.',
          'SEARCH THE COAT POCKET, and then READ THE CITATION.',
        ];
