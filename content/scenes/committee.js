// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { door } from '../art/building.js';
import { suits, swift } from '../art/crowd.js';

/** Room 3: the Subcommittee on Appetites. */
export function paint(pen, game) {
  pen
    .near(0)
    .fade('nnY', 0, 0, 320, 20)
    .ink('n')
    .rect(0, 18, 320, 78)
    .ink('nk', 5)
    .rect(0, 58, 320, 38);
  for (let x = 6; x < 320; x += 44)
    pen
      .ink('k')
      .rect(x, 60, 34, 1)
      .rect(x, 60, 1, 30)
      .ink('Y')
      .rect(x, 90, 34, 1)
      .rect(x + 33, 60, 1, 31);
  door(pen, 22, 96, { wide: 28, high: 52, paint: 'n' });
  door(pen, 272, 96, { wide: 30, high: 52, paint: 'g', words: 'DOWN', open: game.is('adjourned') });
  // Portraits of previous chairmen, all of them eating.
  for (const [x, coat] of [
    [78, 'r'],
    [222, 'b'],
  ])
    pen
      .ink('Y')
      .rect(x, 22, 26, 32)
      .ink('k')
      .rect(x + 2, 24, 22, 28)
      .ink('R')
      .oval(x + 13, 35, 5, 6)
      .ink('W')
      .rect(x + 8, 27, 10, 4)
      .ink(coat)
      .rect(x + 5, 42, 16, 10);
  pen
    .ink('k')
    .rect(114, 24, 98, 27)
    .ink('W')
    .rect(116, 26, 94, 23)
    .ink('k')
    .textMiddle('SUBCOMMITTEE', 163, 29)
    .textMiddle('ON APPETITES', 163, 39);
  pen.fade('rk', 0, 96, 320, 80).ink('Y').specks(60, 0, 100, 320, 76, 9);
  // The table, which is long, and what's on it, which is larger.
  pen
    .near(136)
    .ink('k')
    .poly(82, 116, 248, 116, 266, 136, 64, 136)
    .ink('n')
    .poly(84, 117, 246, 117, 262, 134, 68, 134)
    .ink('k')
    .rect(64, 136, 202, 4)
    .rect(74, 140, 6, 12)
    .rect(250, 140, 6, 12);
  pen
    .ink('W')
    .oval(118, 123, 10, 3)
    .oval(204, 124, 10, 3)
    .oval(164, 128, 12, 3)
    .ink('R')
    .oval(118, 120, 7, 4)
    .ink('n')
    .oval(204, 121, 7, 4)
    .ink('Y')
    .oval(162, 124, 8, 4)
    .ink('g')
    .rect(140, 119, 4, 8)
    .rect(184, 120, 4, 8);
  pen.ink('W').rect(146, 118, 12, 5).ink('l').rect(147, 120, 9, 1).near(0);
}

export const people = () => [
  { drawings: suits[0], x: 98, y: 119, every: 2.1 },
  { drawings: suits[1], x: 130, y: 118, every: 1.6 },
  { drawings: swift, x: 164, y: 118, every: 2.8 },
  { drawings: suits[2], x: 198, y: 118, every: 1.9 },
  { drawings: suits[3], x: 230, y: 119, every: 2.4 },
];

export const name = 'Level 3: Room 3';
export const start = [40, 146];
export const tune = 'waiting';
export const floor = [[6, 100, 308, 72]];
export const blocks = [[62, 110, 206, 42]];
export const guide = [28, 122];

export const look = [
  'It’s a paneled room with a long table and a great deal of lunch. Four people in good suits are eating it. At the head sits a clergyman in an enormous gray wig, who isn’t eating, and is watching them do it.',
  'A paper’s being passed from hand to hand. They all agree with it, without looking. There’s a door on the far side marked DOWN, and it’s shut while the meeting’s in session.',
];

export const things = {
  swift: {
    name: 'the Chairman',
    called: /\b(chairman|chair|swift|clergyman|dean|wig|jonathan|speaker)\b/,
    who: 'swift',
    stand: [164, 158],
    area: [152, 88, 24, 30],
    look: 'DEAN J. SWIFT, CHAIR, says the card. He wrote a pamphlet once, in 1729, proposing that the poor of Ireland should sell their children to be eaten by the rich, since the rich were eating the parents already. He was joking. He’s been watching the faces of people who didn’t notice for three hundred years.',
    refuses: 'It would have to go through Appropriations, madam, and they’d eat it.',
    do: ['Talk to Chairman'],
    chat: (game) =>
      game.is('adjourned')
        ? [
            'Go down, madam, go down. I believe that I shall sit here for a moment in the quiet. I haven’t had one since George the Second.',
            'They voted for all of it. They’ll be furious when they find out what it says.',
          ]
        : [
            'We’re considering my Proposal, madam. We consider it every day. They have carried it nine hundred thousand times, *with gravy*, and not one of them has got as far as the last page.',
            'I can’t adjourn until somebody moves something else. The rules are mine, unfortunately. READ THE PROPOSAL, if you’re a reader. You’ve the look of one.',
          ],
    topics: {
      dan: 'A Mr. Algieri has sat at the back on several occasions. He was the only person ever to raise his hand and ask if I was all right.',
      paper: 'It’s on the table, among the bones. Nobody has turned it over since it was printed.',
      hell: 'I’m not certain that I’m being punished. I may only be being quoted.',
      stamps: 'The committee will validate you by a majority. They’ll do anything by a majority.',
      job: 'I was promised a bishopric, and got a deanery in the rain. One keeps on.',
      taxes:
        'I proposed once to tax people’s good opinion of themselves, and let them assess it on their honor. It would have paid off the debt.',
      gulliver:
        'You’ll meet Lemuel farther down. I’m sorry about Lemuel. Be kind to him, he’ll believe anything.',
      other: 'That isn’t on the agenda. Neither am I, as a rule.',
    },
  },
  members: {
    name: 'committee members',
    called: /\b(committee|members?|suits?|people|men)\b/,
    stand: [110, 158],
    area: [86, 88, 156, 30],
    look: 'They were a landlord, a food critic, a man who owned a railroad, and somebody’s campaign manager. They say “Aye” whenever there’s a pause, in case.',
    chat: [
      '“Aye,” says the landlord, with his mouth full.',
      '“Seconded,” says the food critic. “What is it?”',
    ],
    topics: {
      dan: '“All in favor?” says the man with the railroad. “Aye!” You don’t think that he heard the question.',
      other: '“Aye,” they say, all together.',
    },
  },
  proposal: {
    name: 'proposal',
    called: /\b(proposal|paper|pamphlet|motion|page|document|agenda|bill|expedients?)\b/,
    stand: [164, 158],
    area: [142, 114, 20, 12],
    look: [
      'A MODEST PROPOSAL, &c. It’s eleven pages, with a stain on the first ten. The first ten say to eat the poor, with figures. You check the figures. They’re quite right, and that’s the horrible part.',
      'But you’re a woman who reads the last page. Near the end, in the same calm voice, he says: *Let no man talk to me of other expedients*. And then he lists them.',
      '“Of taxing our absentees at five shillings a pound. Of being a little cautious not to sell our country and consciences for nothing. Of teaching landlords to have at least one degree of mercy towards their tenants.” It’s everything that would have worked. He’d proposed all of it before, for years, and nobody had come to the meeting.',
    ],
    do: ['Read proposal'],
  },
  lunch: {
    name: 'lunch',
    called: /\b(lunch|food|gravy|roast|table|plates?)\b/,
    stand: [164, 158],
    area: [68, 116, 196, 20],
    look: 'You don’t ask what’s in it. It’s chicken. It’s only chicken. But there was a moment.',
  },
  chairmen: {
    name: 'portraits',
    called: /\b(portraits?|pictures?|chairmen)\b/,
    area: [78, 22, 26, 32],
    look: 'Former chairmen, painted from life, and also from lunch.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to the dog',
    called: /\b(back|dog|left|west|up)\b/,
    area: [20, 96, 32, 8],
    picture: [20, 44, 32, 52],
    stand: [36, 112],
    to: 'dog',
    arrive: [230, 110],
    look: 'The way back to the dog.',
  },
  {
    id: 'door',
    name: 'the door marked DOWN',
    called: /\b(door|down|on|right|east|level four|level 4)\b/,
    area: [270, 96, 34, 8],
    picture: [270, 30, 34, 66],
    stand: [286, 112],
    to: 'carts',
    arrive: [28, 98],
    look: 'A green door, marked DOWN.',
  },
];

export const says = {
  nothingRead: {
    says: 'The lady wishes to move something. What does the lady move? She’ll want to read what’s on the table first. It would make her the only one.',
    who: 'swift',
  },
  eat: {
    says: 'You move the Proposal itself? Oh dear. All in favor? — *Aye* — carried, with gravy. That’s nine hundred thousand and one. Do look at the last page, madam.',
    who: 'swift',
  },
  moved: [
    '“I move the other expedients,” you say. “On the last page. The ones that he said not to talk about.”',
    'There’s a pause. “Aye,” says the landlord, reaching for the potatoes. “Seconded,” says the critic. The Chairman has gone perfectly white, wig and all.',
    {
      says: 'It’s been — moved and seconded — that absentee landlords be taxed, that nobody sell his country for nothing, and that a landlord have one degree of mercy. All in favor?',
      who: 'swift',
    },
    '“Aye,” they say, all four, with their mouths full.',
    {
      says: 'Carried. Carried! Two hundred and ninety-eight years. It only wanted somebody to turn over the page. Your ticket, madam, quickly, before they ask what they’ve done.',
      who: 'swift',
    },
    'He stamps the third box so hard that the gravy jumps. The green door swings open.',
  ],
  adjourned: 'The meeting’s adjourned. They’ve gone on eating, but nobody’s minuting it.',
  stopped: {
    says: 'The door’s shut while we’re in session, madam, and we’ve been in session since 1729. Somebody would have to move something.',
    who: 'swift',
  },
};

export const hints = (game) =>
  game.is('adjourned')
    ? ['I never saw anybody do that.', 'The green door’s open.', 'GO DOWN.']
    : game.is('read proposal')
      ? [
          'They’ll vote for whatever’s moved. It matters what.',
          'It’s the list at the end that he wants moved: what he called the *other expedients*.',
          'MOVE THE OTHER EXPEDIENTS.',
        ]
      : [
          'He’s right, you know. You do have the look of a reader.',
          'There’s a paper on the table, and nobody has turned it over.',
          'READ THE PROPOSAL.',
        ];
