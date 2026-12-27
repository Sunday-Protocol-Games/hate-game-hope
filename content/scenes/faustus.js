// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { door, flame } from '../art/building.js';
import { faustus, mephisto } from '../art/crowd.js';

/** Contract Disputes. */
export function paint(pen, game) {
  pen.near(0).fade('krk', 0, 0, 320, 90).ink('n');
  // Law books, all the same one.
  for (let shelf = 0; shelf < 4; shelf++) {
    pen.ink('k').rect(62, 14 + shelf * 18, 196, 17);
    for (let book = 0; book < 27; book++)
      pen
        .ink(book % 5 === 2 ? 'g' : book % 3 ? 'r' : 'n')
        .rect(
          64 + book * 7,
          16 + shelf * 18 + (book % 4 === 1 ? 2 : 0),
          6,
          13 - (book % 4 === 1 ? 2 : 0),
        )
        .ink('Y')
        .rect(65 + book * 7, 20 + shelf * 18, 4, 1);
    pen.ink('n').rect(60, 29 + shelf * 18, 200, 2);
  }
  door(pen, 18, 90, { wide: 28, high: 50, paint: 'd', words: '4' });
  door(pen, 276, 90, { wide: 30, high: 50, paint: 'g', words: 'OUT', open: game.is('faustus') });
  pen.fade('rk', 0, 90, 320, 86).ink('k');
  // A pentagram, worn by feet, and candles.
  pen.ink('Y').line(160, 126, 188, 164, 114, 140, 206, 140, 132, 164, 160, 126);
  pen.ink('k').rect(0, 90, 320, 1);
  for (const [x, y] of [
    [106, 141],
    [214, 141],
    [126, 167],
    [194, 167],
  ]) {
    pen.ink('W').rect(x - 1, y - 7, 3, 7);
    flame(pen, x, y - 7, 6);
  }
  // A lectern, with the contract on it.
  pen
    .near(132)
    .ink('k')
    .poly(196, 104, 226, 100, 228, 112, 198, 116)
    .ink('n')
    .poly(198, 105, 224, 102, 226, 110, 200, 114)
    .ink('W')
    .poly(202, 103, 220, 101, 221, 108, 204, 111)
    .ink('k')
    .rect(209, 112, 6, 20)
    .rect(202, 130, 20, 3)
    .near(0);
}

export const people = () => [
  { drawings: faustus, x: 176, y: 128, every: 0.8 },
  { drawings: mephisto, x: 246, y: 126, every: 3.1, mirrored: true },
];

export const name = 'Level 8: Ditch Seven';
export const start = [34, 146];
export const tune = 'tango';
export const floor = [[4, 100, 312, 72]];
export const blocks = [
  [164, 118, 24, 11],
  [194, 122, 34, 12],
  [234, 118, 24, 9],
];
export const guide = [62, 122];

export const look = [
  'It’s a library in which every book’s the same book. It’s called TERMS. There’s a chalk star on the floor. A scholar in a ruff is standing in it, waving a sheet of lined paper, and shouting at a tall, tired person with horns.',
  '“It makes NO SENSE!” he’s shouting. “*What* soup? WHOSE birthday?” A door marked OUT is on the right, and it has a chair against it.',
];

export const things = {
  faustus: {
    name: 'Doctor Faustus',
    called: /\b(faustus|faust|doctor|scholar|professor|man)\b/,
    who: 'faustus',
    stand: [150, 146],
    area: [164, 96, 24, 34],
    look: 'JOHN FAUSTUS, Doctor of Divinity, Law, Physic and Everything. He sold his soul for twenty-four years of knowing it all. The paper that he’s got is lined, from a drugstore pad, and isn’t anything to do with him.',
    refuses: 'A *trifle*, madam! I had Helen of Troy! What I want is my PAGE TWO!',
    do: ['Talk to Faustus'],
    chat: (game) =>
      game.is('faustus')
        ? [
            '“May leave whenever he likes, on asking.” On ASKING! Do you know how many times I asked for grapes?',
            'I’m thinking of a small college, somewhere with bad weather. I’d like to not know something, and look it up.',
          ]
        : [
            'My contract, madam, is NONSENSE. Page one: soul, blood, four-and-twenty years. Very good! And then page two, that says, and I quote, “*next day, and then the next one was your birthday*.” WHAT is the CONSIDERATION?',
            '“*I’m not sorry about the job.*” What JOB? “*There isn’t a page three.*” I should HOPE not! I’ve disputed it for four hundred and thirty years, and I can’t find the operative CLAUSE!',
          ],
    topics: {
      dan: 'I’m acquainted with no Dan! Except — “*D.*” — the wretched thing’s signed “*D.*” I took it for *Devil*.',
      pagetwo:
        'It was given me by a lunatic in Ditch Four, who said “Here’s a page two.” I’ve built an entire defense on the word “soup.”',
      job: 'I was in every profession, and finished with each by Thursday.',
      mephistopheles: 'He says that he TOLD me. He’s always saying that he told me!',
      hell: 'I didn’t believe in it. I said so to HIM. In a BOOK.',
      contract:
        'It’s on the lectern. Read it! You’ll find it perfectly clear, and then you’ll turn the page, and there’s a woman making SOUP.',
      stamps:
        'Yes, yes, I’m the notary down here, it was a condition. Bring me my page two, and I’ll stamp your FOREHEAD.',
      other: 'I knew that once.',
    },
  },
  mephistopheles: {
    name: 'Mephistopheles',
    called: /\b(mephistopheles|mephisto|demon|horns|devil|tall|lawyer)\b/,
    who: 'mephisto',
    stand: [246, 142],
    area: [234, 92, 24, 36],
    look: 'He’s in a good gray suit, and has small horns, and the eyes of somebody who’s been right for a very long time.',
    refuses:
      'It’s kind of you. I’m not to take anything on that floor. It creates an *obligation*.',
    do: ['Talk to Mephistopheles'],
    chat: [
      'I told him not to, you know. The very first night. I said, “Leave these frivolous demands, which strike a terror to my fainting soul.” It’s in the play. He asked me if I had a pen.',
      'Everybody thinks that we want them to sign. I’ve got four hundred filing cabinets. I beg people to read it. I *highlight*.',
      'Would you like to sign anything, while you’re here? I have to ask. Please say no.',
    ],
    topics: {
      dan: 'He asked me what I’d do, if I’d kept something from somebody. I said that in my experience it’s never the thing. It’s the *page two*.',
      hell: '“Why, this is Hell, nor am I out of it.” I said that to him in Wittenberg. He thought that I meant Wittenberg.',
      faustus: 'He’s not a bad man. He only ever read the first page of anything.',
      contract:
        'It’s standard. There’s a clause on page two that lets him go. I put it in myself. He’s never found it: he’s been too busy with the soup.',
      pagetwo: 'The one that he’s got isn’t ours. Ours is on parchment. It has my coffee on it.',
      job: 'It’s a living. No, it isn’t.',
      devil: 'Downstairs? He’s having a hard time. If you go by, be kind.',
      other: 'I’m not able to advise you. I’d *like* to. Read everything.',
    },
  },
  contract: {
    name: 'the contract',
    called: /\b(contract|lectern|page 1|terms|books?|agreement|dotted line)\b/,
    stand: [212, 144],
    area: [194, 98, 34, 34],
    look: (game) =>
      game.is('faustus')
        ? 'It’s whole. It’s two pages long, and always was.'
        : 'Page one: soul, blood, twenty-four years, all in order. It’s perfectly fair, if you were insane. At the foot: *continued on page 2*. There’s a dotted line underneath for the next customer, and a pen on a chain.',
    do: ['Read contract'],
  },
};

export const exits = [
  {
    id: 'back',
    name: 'back to Ditch Four',
    called: /\b(back|ditch 4|ditch four|left|west|up)\b/,
    area: [16, 94, 32, 8],
    picture: [16, 28, 32, 62],
    stand: [32, 110],
    to: 'ditch',
    arrive: [292, 112],
    look: 'Back to the basement.',
  },
  {
    id: 'door',
    name: 'the door marked OUT',
    called: /\b(door|out|on|down|right|east|garden)\b/,
    area: [274, 94, 34, 8],
    picture: [274, 28, 34, 62],
    stand: [290, 110],
    to: 'garden',
    arrive: [30, 146],
    look: 'It’s marked OUT. That’s a little hopeful, for Level Eight.',
  },
];

export const says = {
  swap: [
    'You hold out the parchment. “This was under F,” you say. “I think it’s yours. And I think that you’ve got one of mine.”',
    'He snatches it. He reads it. All the color goes out of his ruff. “‘*(b)*,’” he says. “‘*May leave whenever he likes … on asking.*’” He turns, very slowly, to the one with the horns.',
    { says: 'I did tell you.', who: 'mephisto' },
    {
      says: 'You said to READ it! You didn’t say that there was anything IN it! … May I go?',
      who: 'faustus',
    },
    { says: 'Of course. Mind how you go. Take a coat.', who: 'mephisto' },
    'He stamps your ticket in a kind of trance, and puts the lined paper into your hand. It’s creased, where somebody has folded it very small, a good many times. There’s a 2 at the top. The chair’s been moved from the door.',
  ],
  need: {
    says: 'GIVE it to you? It’s my only page two! I’ll give it for the RIGHT one, madam, and not before!',
    who: 'faustus',
  },
  sign: 'contract',
  noSign:
    'You read it. All of it, and the back. You put the cap on the pen, and hand it to Mephistopheles, and he looks at you as if you were the first spring day.',
  stopped: {
    says: 'Nobody goes OUT until somebody finds me my PAGE TWO! I’ve put a CHAIR there!',
    who: 'faustus',
  },
};

export const hints = (game) =>
  game.is('faustus')
    ? [
        'Two pages. You have the two of them now.',
        'The door says OUT. It’s being optimistic, but it’s the right one.',
        'GO OUT.',
      ]
    : game.has('clause')
      ? [
          'It sounds to me as if two people’s page twos had been given to the wrong people.',
          'You’ve a leaf of parchment with a 2 on it.',
          'GIVE THE PARCHMENT TO FAUSTUS.',
        ]
      : [
          'He’s got something of your husband’s, and he wants something of his own.',
          'The gentleman in Ditch Four files things. Oddly.',
          'Go back, and OPEN THE FILING CABINET.',
        ];
