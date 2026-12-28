// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

/** Inside the attendant's booth, which is small, green, and somebody's whole life. */
export function paint(pen, game) {
  pen
    .near(0)
    .fade('kgg', 0, 0, 320, 30)
    .ink('g')
    .rect(0, 26, 320, 78)
    .ink('gk', 4)
    .rect(0, 26, 320, 78);
  for (let x = 0; x < 320; x += 16) pen.ink('gk', 9).rect(x, 26, 1, 78);
  pen.ink('n').rect(0, 78, 320, 4).ink('Y').rect(0, 78, 320, 1);
  // The window, and Level One outside it.
  pen
    .ink('k')
    .rect(92, 22, 136, 58)
    .ink('kd', 5)
    .rect(95, 25, 130, 52)
    .ink('d')
    .rect(112, 25, 9, 52)
    .rect(196, 25, 9, 52);
  pen
    .ink('Y')
    .rect(112, 50, 9, 6)
    .rect(196, 50, 9, 6)
    .ink('W')
    .rect(140, 28, 34, 1)
    .ink('dl', 5)
    .rect(95, 66, 130, 11);
  pen.ink('n').rect(158, 25, 3, 52).ink('l').rect(90, 78, 140, 4).ink('W').rect(90, 78, 140, 1);
  pen
    .ink('W')
    .rect(168, 57, 48, 17)
    .ink('k')
    .textMiddle('BACK IN', 192, 58)
    .textMiddle('5 MIN', 192, 66);
  // Lost and found.
  pen.ink('k').rect(12, 52, 66, 52).ink('n').rect(13, 53, 64, 50).ink('nk', 6).rect(13, 78, 64, 25);
  pen.ink('W').rect(18, 62, 54, 12).ink('k').textMiddle('LOST', 45, 65);
  pen
    .ink('B')
    .poly(20, 53, 26, 40, 34, 44, 38, 53)
    .ink('r')
    .rect(44, 44, 4, 9)
    .rect(42, 42, 12, 3)
    .ink('l')
    .line(60, 53, 66, 38, 70, 40)
    .ink('W')
    .oval(56, 48, 4, 4);
  // The board, with thirty-one tickets on it.
  pen
    .ink('k')
    .rect(242, 26, 70, 50)
    .ink('n')
    .rect(243, 27, 68, 48)
    .ink('nY', 4)
    .rect(245, 29, 64, 44);
  for (let stub = 0; stub < 31; stub++) {
    const [x, y] = [248 + (stub % 8) * 7, 32 + Math.floor(stub / 8) * 10];
    pen
      .ink('W')
      .rect(x, y, 5, 8)
      .ink('r')
      .rect(x, y + 1, 5, 1)
      .ink('b')
      .rect(x + 1, y + 4, 3, 1);
  }
  // The floor, the counter under the window, and a stool.
  pen.fade('nk', 0, 104, 320, 72).ink('k').rect(0, 103, 320, 1);
  for (let x = -160; x < 480; x += 40) pen.ink('k').line(160 + (x - 160) * 0.7, 104, x, 176);
  pen
    .near(116)
    .ink('k')
    .rect(88, 82, 144, 35)
    .ink('l')
    .rect(86, 80, 148, 4)
    .ink('n')
    .rect(90, 86, 140, 30)
    .ink('k')
    .rect(136, 86, 1, 30)
    .rect(184, 86, 1, 30)
    .ink('Y')
    .rect(130, 98, 3, 2)
    .rect(178, 98, 3, 2);
  // The radio, with the muzak in it, and a calendar of lakes.
  pen
    .ink('k')
    .rect(102, 66, 28, 15)
    .ink('r')
    .rect(103, 67, 26, 13)
    .ink('Y')
    .rect(105, 69, 10, 6)
    .ink('k')
    .oval(122, 73, 4, 4)
    .ink('l')
    .line(108, 66, 100, 52);
  if (!game.has('thermos') && !game.is('poured'))
    pen
      .ink('k')
      .rect(146, 58, 11, 23)
      .ink('g')
      .rect(147, 65, 9, 15)
      .ink('G')
      .rect(148, 65, 1, 15)
      .ink('l')
      .rect(147, 59, 9, 6)
      .ink('k')
      .rect(153, 73, 2, 2);
  pen
    .near(146)
    .ink('k')
    .rect(166, 122, 26, 5)
    .ink('r')
    .rect(167, 121, 24, 4)
    .ink('l')
    .rect(170, 127, 2, 20)
    .rect(186, 127, 2, 20)
    .rect(171, 137, 16, 1)
    .near(0);
  // The way out.
  pen
    .ink('k')
    .rect(282, 80, 38, 96)
    .ink('kd', 5)
    .rect(285, 82, 35, 94)
    .ink('Y')
    .rect(286, 128, 3, 3);
}

export const name = 'The booth';
export const start = [250, 142];
export const tune = 'muzak';
export const floor = [[8, 118, 300, 54]];
export const blocks = [[164, 140, 30, 8]];

export const look = [
  'It’s the attendant’s booth, and it’s warm, and it’s exactly as wide as one man’s patience. There’s a counter with a radio, a box marked LOST, and a cork board with tickets pinned to it in rows.',
  'The sign in the window says that he’ll be back in five minutes. It’s been bleached by the lamp until you can hardly read it.',
];

export const things = {
  thermos: {
    name: 'thermos',
    called: /\b(thermos|flask|coffee)\b/,
    stand: [152, 122],
    area: [146, 58, 11, 23],
    when: (game) => !game.has('thermos') && !game.is('poured'),
    look: 'There’s a green thermos on the counter with a dent in its side, and you know that dent. It was Lake Erie, in 2009. There’s a sticky note on it: DAN — YOU LEFT THIS AGAIN. — R.',
    do: ['Take thermos'],
  },
  tickets: {
    name: 'tickets on the board',
    called: /\b(tickets?|stubs?|board|cork ?board|corkboard|names?)\b/,
    stand: [262, 124],
    area: [242, 26, 70, 50],
    look: [
      'There are thirty-one of them, all-day tickets, pinned up in a row as you’d pin up a child’s drawings. March 3rd. March 4th. March 5th. Then the 8th: so not the weekends. The last one’s from today.',
      'Each has a name on it, in ballpoint, in a hand that you’d know anywhere, because it’s on twenty-five years of birthday cards. *D. Algieri. In at 7:40. Out at 5:30.*',
      'The office where Dan works is eleven miles from here.',
    ],
    do: ['Count tickets'],
  },
  lost: {
    name: 'lost and found',
    called: /\b(lost|found|box|lost and found)\b/,
    stand: [46, 122],
    area: [12, 38, 66, 66],
    look: 'One glove. A golf club. The Holy Roman Empire, in a jar. Somebody’s temper; somebody’s train of thought; eleven umbrellas, which you go through one at a time, in case. A set of keys to a car that they don’t make anymore.',
    do: ['Search lost and found'],
  },
  radio: {
    name: 'radio',
    called: /\b(radio|music|muzak)\b/,
    stand: [118, 122],
    area: [100, 52, 30, 29],
    look: 'It’s where the music comes from. It’s a tune about the end of the world, about eight hundred years old, and somebody has given it a bossa nova and a flute.',
    do: ['Turn off radio'],
  },
  notice: {
    name: 'sign',
    called: /\b(sign|note|window)\b/,
    stand: [192, 122],
    area: [168, 57, 48, 17],
    look: 'BACK IN 5 MIN. The five has been written over a four, which was written over a three.',
  },
  stool: {
    name: 'stool',
    called: /\b(stool|chair|seat)\b/,
    stand: [178, 152],
    area: [164, 118, 30, 28],
    look: 'The seat has been worn into the shape of a man who was going to do this for one summer.',
    do: ['Sit on stool'],
  },
  counter: {
    name: 'counter',
    called: /\b(counter|desk|drawers?)\b/,
    stand: [160, 122],
    look: 'The drawers hold rubber bands, a menu for a place that burned down, and a card from Dan, thanking R. for “letting me stay late that time”.',
  },
};

export const exits = [
  {
    id: 'out',
    name: 'out',
    called: /\b(out|door|outside|back|exit|woods|garage|right|east)\b/,
    area: [296, 118, 24, 54],
    picture: [282, 80, 38, 92],
    stand: [286, 144],
    to: 'woods',
    arrive: [24, 122],
    look: 'The door, and the columns.',
  },
];

export const says = {
  thermos:
    'You take the thermos. It’s heavy, and when you unscrew the cup, it steams. You filled that at six o’clock this morning, and put it into his hand, and said, “Have a good one.” He said that he would.',
  radio:
    'You turn the knob. The flute stops, and after about two seconds of silence the radio turns itself back on, a little louder, with a clarinet.',
  sit: 'You sit for a moment, and see what he sees. It’s a wall. After a while, though, you notice that somebody has drawn a very small window on it, in pencil.',
};

export const hints = (game) =>
  game.is('looked tickets')
    ? [
        'That’s a good deal of tickets for a man who works eleven miles away. I shouldn’t draw a conclusion. I should keep going down.',
        'He’ll be glad of something hot.',
        'TAKE THERMOS, if you haven’t.',
      ]
    : [
        'There’s something on the counter that you’d know anywhere.',
        'I’d look at what’s pinned to that board, too.',
        'TAKE THERMOS, and LOOK AT TICKETS.',
      ];
