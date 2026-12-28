// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

/** Ten at night, in the rain: the Selva Oscura on the left, and the way into the parking structure on the right. */
export function paint(pen, game) {
  // The sky, and the city under it.
  pen.near(0).fade('kkbb', 0, 0, 320, 84);
  pen.ink('kb', 6).rect(0, 38, 24, 60).rect(122, 26, 30, 70).rect(152, 44, 26, 50);
  pen.ink('Y').specks(16, 124, 30, 26, 40, 5).specks(9, 154, 48, 22, 34, 8);
  pen.ink('b').line(122, 26, 151, 26).line(152, 44, 177, 44);

  // The restaurant: brick, a green awning, and one lit window with two chairs in it.
  pen.ink('rn', 5).rect(0, 24, 122, 92);
  pen.ink('rk', 7);
  for (let y = 26; y < 116; y += 4) pen.line(0, y, 121, y);
  pen.ink('n').rect(0, 20, 124, 5).ink('Y').line(0, 20, 123, 20);
  pen.ink('k').rect(10, 27, 104, 15).ink('g').rect(11, 28, 102, 13);
  pen.ink('Y').textMiddle('SELVA OSCURA', 62, 31);
  pen.ink('k').rect(8, 58, 66, 44).fade('YYn', 10, 60, 62, 40);
  pen.ink('n').rect(40, 60, 2, 40).ink('k').rect(12, 90, 58, 2);
  // A table for two, and a candle that has nearly gone.
  pen
    .ink('W')
    .rect(20, 84, 40, 3)
    .ink('W')
    .poly(20, 87, 60, 87, 57, 99, 23, 99)
    .ink('lW', 5)
    .poly(40, 87, 60, 87, 57, 99, 40, 99);
  pen
    .ink('r')
    .rect(12, 74, 5, 26)
    .rect(63, 74, 5, 26)
    .ink('n')
    .rect(12, 72, 5, 2)
    .rect(63, 72, 5, 2);
  pen.ink('W').rect(39, 78, 2, 6).ink('R').rect(39, 75, 2, 3).ink('W').rect(39, 76, 1, 1);
  // Its door.
  pen.ink('k').rect(82, 54, 30, 62).ink('n').rect(84, 56, 26, 60).ink('Yn', 6).rect(88, 60, 18, 28);
  pen.ink('n').rect(96, 60, 2, 28).ink('Y').rect(105, 92, 2, 4);
  pen.ink('W').rect(90, 70, 14, 8).ink('r').line(92, 73, 101, 73).line(92, 75, 99, 75);
  // The awning is in front of both.
  for (let stripe = 0; stripe < 13; stripe++)
    pen
      .ink(stripe % 2 ? 'W' : 'g')
      .poly(4 + stripe * 9, 44, 13 + stripe * 9, 44, 12 + stripe * 9, 57, 3 + stripe * 9, 57);
  pen.ink('k').line(3, 58, 120, 58);

  // The structure: a great deal of concrete, with a mouth.
  pen
    .ink('dl', 5)
    .rect(178, 6, 142, 110)
    .ink('l')
    .rect(178, 6, 142, 3)
    .ink('d')
    .rect(178, 9, 142, 2);
  pen.ink('dl', 9).rect(178, 11, 6, 105);
  for (const y of [22, 30]) pen.ink('k').rect(190, y, 124, 5).ink('kd', 5).rect(190, y, 124, 1);
  pen.ink('b').rect(192, 38, 120, 17).ink('W').rect(193, 39, 118, 1).rect(193, 53, 118, 1);
  pen.ink('Y').textMiddle('MIDWAY PARKING', 252, 43);
  pen.ink('k').rect(222, 58, 90, 58).fade('kkd', 224, 60, 86, 56);
  // The ramp goes down, and the lamps go with it.
  pen
    .ink('d')
    .poly(224, 116, 310, 116, 288, 84, 246, 84)
    .ink('Y')
    .line(267, 116, 267, 110)
    .line(267, 104, 267, 100)
    .line(267, 95, 267, 92);
  pen
    .ink('k')
    .rect(246, 74, 42, 11)
    .ink('Y')
    .rect(232, 63, 10, 1)
    .rect(292, 63, 10, 1)
    .ink('Yk', 9)
    .rect(230, 64, 14, 2)
    .rect(290, 64, 14, 2);
  pen.ink('W').textMiddle('CARS', 267, 62);
  // The gate for people on foot.
  pen
    .ink('k')
    .rect(188, 62, 26, 54)
    .ink('kd', 4)
    .rect(190, 64, 22, 52)
    .ink('Y')
    .rect(192, 60, 18, 1);
  if (game.is('ticket'))
    pen.ink('Yk', 3).poly(192, 115, 198, 88, 204, 88, 210, 115).ink('l').rect(190, 70, 3, 46);
  else {
    pen.ink('l').rect(190, 71, 22, 2).rect(190, 92, 22, 2);
    for (const x of [192, 197, 202, 207]) pen.line(x, 72, x, 115);
  }

  // The sidewalk and the road, wet.
  pen.fade('ld', 0, 116, 320, 22).ink('k').line(0, 138, 320, 138).ink('d').line(0, 116, 320, 116);
  pen.ink('d');
  for (const x of [34, 92, 150, 208, 266]) pen.line(x, 116, x - 14, 137);
  pen.fade('dkk', 0, 139, 320, 37).ink('l').line(0, 139, 320, 139);
  pen
    .ink('Yk', 4)
    .poly(16, 142, 70, 142, 82, 174, 26, 174)
    .ink('Yk', 2)
    .poly(90, 142, 112, 142, 124, 176, 100, 176);
  pen
    .ink('bk', 5)
    .poly(196, 143, 312, 143, 320, 156, 210, 156)
    .ink('B')
    .specks(90, 0, 140, 320, 35, 21)
    .ink('l')
    .specks(60, 0, 118, 320, 20, 9);

  // What stands on the sidewalk, and can be walked around.
  pen
    .near(127)
    .ink('k')
    .rect(143, 99, 21, 29)
    .ink('b')
    .rect(144, 100, 19, 20)
    .ink('B')
    .rect(144, 100, 19, 2);
  pen
    .ink('W')
    .rect(146, 104, 15, 9)
    .ink('k')
    .line(148, 106, 158, 106)
    .line(148, 108, 155, 108)
    .line(148, 110, 158, 110);
  pen.ink('d').rect(145, 120, 3, 8).rect(159, 120, 3, 8).ink('l').rect(150, 115, 7, 2);
  pen
    .near(130)
    .ink('k')
    .rect(171, 91, 13, 40)
    .ink('Y')
    .rect(172, 92, 11, 30)
    .ink('n')
    .rect(181, 92, 2, 30)
    .ink('k')
    .rect(174, 95, 7, 5);
  pen.ink('r').rect(175, 104, 5, 4).ink('W').rect(174, 111, 7, 2).ink('d').rect(174, 122, 7, 9);
  if (!game.has('umbrella') && !game.is('fan'))
    pen
      .near(0)
      .ink('k')
      .poly(180, 134, 198, 131, 199, 137, 181, 137)
      .ink('d')
      .line(182, 135, 197, 133)
      .ink('n')
      .line(199, 134, 204, 134)
      .line(204, 133, 204, 131);
  // The car gate, which has opinions.
  pen
    .near(136)
    .ink('Y')
    .rect(214, 104, 8, 33)
    .ink('k')
    .rect(214, 104, 8, 1)
    .rect(214, 136, 8, 1)
    .rect(216, 108, 4, 4);
  for (let part = 0; part < 9; part++)
    pen.ink(part % 2 ? 'W' : 'r').rect(222 + part * 10, 106, 10, 4);
  pen.ink('k').line(222, 105, 311, 105).line(222, 110, 311, 110).near(0);
}

export const name = 'Halfway Street';
export const start = [100, 128];
export const weather = 'rain';
export const tune = 'rain';
export const floor = [[0, 118, 320, 20]];
export const blocks = [
  [140, 114, 26, 14],
  [168, 118, 18, 13],
  [210, 118, 16, 20],
];
export const dangers = [{ area: [228, 112, 92, 26], death: 'barrier' }];

export const look = [
  'You’re on Halfway Street, in the rain. On your left is the Selva Oscura, where they’re putting up the chairs. On your right is Midway Parking: nine levels, all of them down.',
  'There’s a gate for people on foot, with a ticket machine beside it, and a wide one for cars. A blue newspaper box stands between you and all that.',
];

export const things = {
  umbrella: {
    name: 'umbrella',
    called: /\b(umbrella|brolly)\b/,
    stand: [182, 134],
    area: [178, 130, 26, 9],
    when: (game) => !game.has('umbrella') && !game.is('fan'),
    look: 'It’s Dan’s umbrella, lying by the gate with its handle in the gutter. You had his initials put on that handle. He’d have needed both hands for something, or he wouldn’t have put it down.',
    do: ['Take umbrella'],
  },
  newspapers: {
    name: 'newspaper box',
    called: /\b(newspaper|newspapers|news|paper|blue box|box)\b/,
    stand: [153, 132],
    area: [143, 99, 21, 29],
    look: 'THE EVENING MIDWAY. One copy left. The coin slot has been jammed with a mint, so that it’s free, and so that it smells of mint.',
    do: ['Take newspaper'],
  },
  machine: {
    name: 'ticket machine',
    called: /\b(machine|ticket machine|button|ticket)\b/,
    stand: [178, 135],
    area: [171, 91, 13, 40],
    look: 'WELCOME TO MIDWAY. PUSH BUTTON FOR TICKET. Under that, in smaller letters: *Keep this ticket with you. Those who have lost their tickets will be charged for all of it.* Naturally you read the smaller letters.',
    do: ['Push button'],
  },
  restaurant: {
    name: 'Selva Oscura',
    called: /\b(restaurant|selva|oscura|door|sign on door)\b/,
    stand: [97, 122],
    area: [82, 54, 30, 62],
    look: 'The Selva Oscura. Northern Italian. It means the dark wood, and they’ve gone rather heavily into paneling. The card on the door says CLOSED, and that they hope you found what you were looking for.',
    do: ['Knock on door'],
  },
  window: {
    name: 'window',
    called: /\b(window|table|chairs?|candle|waiter)\b/,
    stand: [42, 122],
    area: [8, 58, 66, 44],
    look: 'That was your table. Two chairs, one candle, and two tiramisu plates on the same side. The waiter sees you looking. He puts his hand on his heart, and then he goes back to counting the forks.',
  },
  cargate: {
    name: 'car gate',
    called: /\b(car gate|barrier|arm|cars|ramp|car entrance)\b/,
    stand: [204, 134],
    area: [214, 58, 98, 58],
    look: 'The ramp for cars. The arm goes up, waits for about as long as a car takes, and comes down like the end of an argument. NO PEDESTRIANS, it says, and there’s a small picture of why.',
  },
  road: {
    name: 'road',
    called: /\b(road|street|puddles?|rain|sidewalk)\b/,
    look: 'It’s the kind of rain that has been told about you.',
  },
  city: {
    name: 'city',
    called: /\b(city|buildings?|sky|lights?)\b/,
    area: [122, 26, 56, 70],
    look: 'There are nine lit windows. You always count them. People have left things until the last night, and you know what kind of things, and which box they go in.',
  },
};

export const exits = [
  {
    id: 'gate',
    name: 'the gate',
    called: /\b(gate|structure|midway|parking|pedestrian gate|in|inside|garage|down|entrance)\b/,
    area: [188, 116, 22, 5],
    picture: [188, 60, 25, 56],
    stand: [200, 122],
    to: 'gate',
    arrive: [60, 142],
    look: 'A gate for people on foot, under a yellow lamp.',
  },
];

export const says = {
  locked:
    'The gate’s locked. A small red light suggests that you take a ticket, and the machine beside it is holding one out in spirit.',
  umbrella:
    'You pick up Dan’s umbrella and shake the gutter off it. The handle’s cold. He’s been gone for all of three hours, and it’s the first thing that you’ve had in your hand that was his.',
  newspaper:
    'You take the last copy of the EVENING MIDWAY. You’ll want something to read. You always do.',
  hasPaper: 'That was the last one. The box now holds a mint.',
  ticket: [
    'You push the button. The machine thinks, hums eleven notes of something you nearly know, and puts out its tongue. It’s a ticket, with nine empty boxes on it.',
    'MIDWAY PARKING. THIS TICKET MUST BE VALIDATED ON EVERY LEVEL. The gate beside you unlocks, with a sound like a throat being cleared.',
  ],
  hasTicket: 'ONE TICKET PER SOUL, says the machine.',
  knock:
    'The waiter comes, and looks at you through the glass with such sympathy that you wish you hadn’t knocked. He points at the parking structure. Then, after a moment, he points down.',
  noUmbrella:
    'You put it up. It rains on you anyway, from the side. You put it down again: you’ll want both hands.',
};

export const hints = (game) =>
  game.is('ticket')
    ? [
        'The gate for people on foot is open, and Dan isn’t out here.',
        'Go through the pedestrian gate. If you’ve left something lying on the sidewalk that belongs to your husband, take that first.',
        'TAKE UMBRELLA, TAKE NEWSPAPER, and then GO IN.',
      ]
    : [
        'You need a way in. That gate isn’t the one for cars, and there’s a machine next to it.',
        'The yellow machine by the gate has a button on it.',
        'PUSH BUTTON.',
      ];
