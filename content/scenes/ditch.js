// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { door } from '../art/building.js';
import { author } from '../art/crowd.js';

/** Ditch Four, where they keep the Author, who believes that it's his parents' basement. */
export function paint(pen, game) {
  pen.near(0).ink('nk', 5).rect(0, 0, 320, 88).ink('n');
  for (let x = 0; x < 320; x += 18) pen.ink('k').rect(x, 0, 1, 88);
  pen.ink('d').rect(0, 0, 320, 8).ink('k').rect(0, 8, 320, 1);
  for (const x of [0, 160]) pen.ink('l').rect(x, 12, 150, 4).ink('k').rect(x, 16, 150, 1);
  door(pen, 18, 88, { wide: 28, high: 48, paint: 'd', words: '2' });
  door(pen, 280, 88, { wide: 28, high: 48, paint: 'd', words: '7' });
  // A small high window, with Hell in it. He thinks it's the neighbors' barbecue.
  pen.ink('k').rect(118, 20, 44, 18).fade('rY', 120, 22, 40, 14).ink('k').rect(139, 22, 2, 14);
  // A wall of ideas, joined up with string.
  for (const [x, y, color] of [
    [176, 24, 'Y'],
    [192, 30, 'W'],
    [208, 22, 'C'],
    [224, 32, 'Y'],
    [242, 24, 'W'],
    [184, 46, 'M'],
    [204, 48, 'Y'],
    [226, 52, 'W'],
    [246, 46, 'G'],
  ])
    pen
      .ink('k')
      .rect(x - 1, y - 1, 14, 12)
      .ink(color)
      .rect(x, y, 12, 10)
      .ink('k')
      .rect(x + 2, y + 3, 8, 1)
      .rect(x + 2, y + 6, 6, 1);
  pen.ink('r').line(182, 29, 214, 27, 248, 29, 210, 53, 190, 51, 182, 29).line(230, 37, 252, 51);
  // Laundry, a string of lights, and a poster that he drew.
  pen
    .ink('k')
    .rect(60, 24, 40, 36)
    .ink('b')
    .rect(62, 26, 36, 32)
    .ink('Y')
    .textMiddle('MY', 80, 30)
    .textMiddle('GAME', 80, 40)
    .ink('R')
    .rect(70, 51, 20, 3);
  for (let x = 4; x < 320; x += 16)
    pen.ink('RYGB'[((x / 16) | 0) % 4]).rect(x, 18 + (((x / 16) | 0) % 2), 2, 3);
  pen
    .fade('nk', 0, 88, 320, 88)
    .ink('r')
    .poly(60, 128, 264, 128, 292, 168, 32, 168)
    .ink('Y')
    .line(66, 131, 258, 131, 284, 165, 40, 165, 66, 131);
  // His desk: a machine, a lamp, cans, and paper to the ceiling.
  pen
    .near(134)
    .ink('k')
    .rect(112, 112, 96, 24)
    .ink('n')
    .rect(113, 112, 94, 5)
    .ink('nk', 8)
    .rect(113, 117, 94, 18);
  pen
    .ink('k')
    .rect(168, 92, 30, 21)
    .ink('l')
    .rect(169, 93, 28, 18)
    .ink('b')
    .rect(172, 95, 22, 12)
    .ink('W')
    .rect(174, 97, 12, 1)
    .rect(174, 99, 16, 1)
    .rect(174, 101, 8, 1);
  pen
    .ink('W')
    .rect(118, 100, 14, 12)
    .ink('l')
    .rect(118, 102, 14, 1)
    .rect(118, 105, 14, 1)
    .rect(118, 108, 14, 1)
    .ink('R')
    .rect(136, 106, 4, 6)
    .ink('G')
    .rect(158, 106, 4, 6)
    .near(0);
  // The filing cabinet, and the lanyard that he's chained to it with.
  pen.near(130).ink('k').rect(222, 78, 34, 52).ink('d').rect(223, 79, 32, 50).ink('l');
  for (const y of [81, 97, 113])
    pen
      .rect(225, y, 28, 14)
      .ink('k')
      .rect(235, y + 5, 8, 2)
      .ink('l');
  if (!game.is('cabinet')) pen.ink('W').rect(228, 82, 10, 3);
  else
    pen
      .ink('k')
      .rect(223, 94, 32, 12)
      .ink('W')
      .rect(227, 92, 5, 6)
      .rect(234, 91, 5, 7)
      .rect(242, 92, 6, 6)
      .ink('l')
      .rect(223, 98, 32, 9);
  pen.near(0).ink('b').wide(2, 154, 122, 176, 138, 206, 136, 224, 122);
}

export const people = () => [{ drawings: author, x: 150, y: 116, every: 1.2, near: 133 }];

export const name = 'Level 8: Ditch Four';
export const start = [34, 146];
export const tune = 'garden';
export const floor = [[4, 98, 312, 74]];
export const blocks = [
  [108, 98, 104, 40],
  [220, 98, 38, 34],
];
export const guide = [58, 118];

export const look = [
  'It’s a basement. It has wood paneling, a rug, colored lights, and a wall of paper notes joined up with string. A man with wild hair’s typing at a desk, and is attached by an office lanyard to a filing cabinet.',
  'He looks around, and you’ve never seen anybody so pleased. “Oh, hello!” he says. “Did my mom let you in?”',
];

export const things = {
  author: {
    name: 'the Author',
    called: /\b(author|david|man|writer|designer|singer)\b/,
    who: 'author',
    stand: [160, 146],
    area: [138, 92, 24, 40],
    look: 'You’ve an idea that you’ve seen him somewhere, just before all this, being sorry about something. He has a hooded sweatshirt and ink on his nose. He believes that this is his parents’ basement. Nobody’s had the heart.',
    refuses:
      'Oh, no, you keep that, you’ll need it! I mean. I don’t know. Will you? I shouldn’t say.',
    do: ['Talk to Author', 'Ask Author about page'],
    chat: [
      'I’m so glad you came down! I’m making a game. It’s about a lady who’s looking for her husband, and she meets a — hang on, what’s your name? … Huh. I had “Beth.” I’ll change it.',
      'Don’t mind the lanyard. It’s so that I don’t lose it. The cabinet, I mean. Do you want a soda? I’ve got a warm one.',
      'Can I ask you something? Is it *clear* that he loves her? In the game. I keep thinking that it isn’t clear, and then I make him a sandwich.',
    ],
    topics: {
      dan: 'The fellow with the lunch! He was practicing something. He’d say it at my wall, and I’d say “Louder!” He left a page of it here. I filed it. I file everything.',
      page: 'It’s in the cabinet! Try *D*, for Dan. Or *S*, for Speech. Or *P*. It might be under *Soup*. It’s a very good system, but it’s mostly in my head.',
      pageone:
        'That’s the one. There was a second page. I think that I gave it to a doctor. He came in shouting for a “page two,” and I had one, so.',
      snail:
        'It’s the thing next door. It does the pictures. It drew me with six fingers once, and I kept it: it felt like a compliment.',
      hell: 'It does get warm down here! It’s the furnace. I’ve asked Dad to look at it.',
      exit: 'Up the stairs, and through the kitchen. Although I haven’t been up in a while. Is it still raining?',
      job: 'This is it! I know. I can’t believe it either.',
      faustus:
        'Doctor somebody. He was very loud about a contract. I’d misfiled a page of his, under *F*, for “funny.” You can have it if you see him!',
      soda: 'Take it, take it! I’ve got nine.',
      taxes: 'Oh no. Is that *now*?',
      other: 'Ooh. Hang on. (He writes it down, and puts a string on it.)',
    },
  },
  cabinet: {
    name: 'the filing cabinet',
    called: /\b(cabinet|filing cabinet|files?|drawers?|filing)\b/,
    stand: [238, 142],
    area: [222, 78, 34, 52],
    look: (game) =>
      game.is('cabinet')
        ? 'You’ve put three drawers of it in order while you were in there. You couldn’t help it.'
        : 'It has three drawers. They’re labeled A–Z, ALSO A–Z, and SOUP.',
    do: ['Open filing cabinet'],
  },
  notes: {
    name: 'the notes',
    called: /\b(notes?|wall|string|ideas?|papers?)\b/,
    area: [174, 20, 86, 44],
    look: 'WHAT IF THE PARKING IS HELL, says one. IS THE COW TOO MUCH? says another; and the string goes from that to NO. One just says SHE KNEW ALREADY?? and it’s been underlined until the paper tore.',
  },
  window: {
    name: 'the window',
    called: /\b(window|barbecue|fire)\b/,
    area: [118, 20, 44, 18],
    look: 'There are flames, and some distant screaming. “The neighbors,” says the Author fondly. “Every night! They never invite us.”',
  },
  poster: {
    name: 'the poster',
    called: /\b(poster|my game)\b/,
    area: [60, 24, 40, 36],
    look: 'MY GAME. It’s signed.',
  },
  soda: {
    name: 'can of soda',
    called: /\b(soda|pop|can|cans)\b/,
    stand: [130, 146],
    area: [134, 104, 30, 9],
    when: (game) => !game.has('soda'),
    look: 'It’s the store’s own brand, and as warm as a hand.',
    do: ['Take can of soda'],
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the office',
    called: /\b(back|office|ditch 2|ditch two|left|west|up)\b/,
    area: [16, 92, 32, 8],
    picture: [16, 26, 32, 62],
    stand: [32, 108],
    to: 'office',
    arrive: [298, 112],
    look: 'Back to the office.',
  },
  {
    id: 'door',
    name: 'the door to Ditch 7',
    called: /\b(door|ditch 7|ditch seven|ditch|seven|on|down|right|east)\b/,
    area: [278, 92, 32, 8],
    picture: [278, 26, 32, 62],
    stand: [292, 108],
    to: 'faustus',
    arrive: [34, 146],
    look: 'It’s marked 7. Somebody’s shouting in Latin behind it.',
  },
];

export const says = {
  cabinet: [
    'You open the top drawer, and something in you sits up and takes its coat off. There’s a parking receipt under *Dreams*. There’s a dream under *Receipts*. You have four minutes of real happiness.',
    'Under *Soup* you find a sheet of lined paper, in a hand that you know; and under *F*, for “funny,” a leaf of old parchment with a 2 on it, which has nothing to do with anything here. You take them both.',
    '“You’re *good* at that,” says the Author, in wonder. “You should do it for a living.”',
  ],
  pageNote: 'It’s Dan’s writing. It says 1 at the top. You find that you’ve sat down on the rug.',
  soda: '“Take it, take it!” says the Author. He’s as proud as if he’d brewed it.',
  free: 'You could undo that clip with one hand. “Oh, no, leave it,” he says. “If I get up, I’ll only go and do something else.”',
};

export const hints = (game) =>
  game.is('cabinet')
    ? [
        'So that’s what he was practicing. I wouldn’t read ahead. But then, I’ve got no husband.',
        'There’s a second page somewhere, and somebody next door who’s shouting about his.',
        'GO TO DITCH SEVEN.',
      ]
    : [
        'Your husband sat here, and he left something. That gentleman files everything.',
        'I expect that it’s been filed wrong. You have a gift.',
        'OPEN THE FILING CABINET.',
      ];
