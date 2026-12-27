// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

/** The front of the sedan, from the hood: two seats, and who's in them. */
export function paint(pen, game) {
  const isIn = game.is('sitting');
  pen
    .near(0)
    .fade('kkb', 0, 0, 320, 60)
    .fade('BWC', 0, 60, 320, 50)
    .ink('W')
    .specks(40, 0, 0, 320, 58, 4);
  // The roof, the windshield, and the light that's on inside.
  pen
    .ink('k')
    .poly(40, 118, 78, 26, 242, 26, 280, 118)
    .ink('l')
    .poly(43, 117, 80, 28, 240, 28, 277, 117)
    .ink('k')
    .poly(54, 116, 88, 36, 232, 36, 266, 116);
  pen
    .fade('nYn', 90, 38, 140, 30)
    .ink('n')
    .poly(56, 116, 74, 72, 246, 72, 264, 116)
    .ink('k')
    .poly(56, 116, 89, 37, 90, 37, 74, 74)
    .poly(264, 116, 231, 37, 230, 37, 246, 74);
  pen.ink('W').rect(150, 38, 20, 4).ink('Y').rect(152, 42, 16, 2);
  // Two seats.
  for (const x of [112, 208])
    pen
      .ink('k')
      .rect(x - 24, 62, 48, 56)
      .ink('d')
      .rect(x - 22, 64, 44, 54)
      .ink('k')
      .rect(x - 11, 50, 22, 14)
      .ink('d')
      .rect(x - 10, 51, 20, 12);
  // Dan, in his blue suit, in the driver's seat, which is on the right of whoever's looking in.
  person(pen, 208, 'k', 'b', 'B', 'r', true);
  if (isIn) person(pen, 112, 'n', 'g', 'W', 'W', false);
  // The wheel, with his hands on it, until he takes them off.
  if (!game.is('told')) {
    pen
      .ink('k')
      .oval(208, 114, 25, 13)
      .ink('d')
      .oval(208, 114, 23, 11)
      .ink('b')
      .oval(208, 115, 19, 8);
    pen
      .ink('k')
      .oval(188, 108, 6, 5)
      .oval(228, 108, 6, 5)
      .ink('R')
      .oval(188, 108, 5, 4)
      .oval(228, 108, 5, 4);
  } else {
    pen
      .ink('k')
      .oval(208, 114, 25, 13)
      .ink('d')
      .oval(208, 114, 23, 11)
      .ink('b')
      .oval(208, 115, 19, 8);
  }
  // An air freshener: ocean.
  pen
    .ink('W')
    .line(160, 42, 160, 50)
    .ink('k')
    .poly(160, 48, 167, 62, 153, 62)
    .ink('C')
    .poly(160, 50, 165, 61, 155, 61);
  // The dashboard, and what's on it.
  pen
    .ink('k')
    .poly(48, 116, 272, 116, 284, 132, 36, 132)
    .ink('dk', 4)
    .poly(50, 117, 270, 117, 281, 131, 39, 131);
  if (game.is('poured')) {
    pen.ink('k').rect(150, 104, 13, 14).ink('G').rect(151, 105, 11, 12);
    pen.ink('W').line(153, 101, 155, 97, 153, 93).line(158, 101, 160, 97, 158, 93);
  }
  if (game.is('gave plant'))
    pen
      .ink('W')
      .rect(168, 109, 7, 8)
      .ink('g')
      .rect(171, 101, 1, 8)
      .ink('G')
      .rect(167, 101, 9, 2)
      .rect(169, 104, 7, 1);
  // The hood, the lamps, and a plate.
  pen
    .ink('k')
    .poly(36, 131, 284, 131, 306, 176, 14, 176)
    .fadeIn('Wld', 38, 133, 282, 133, 303, 176, 17, 176)
    .ink('d')
    .line(120, 133, 104, 176)
    .line(200, 133, 216, 176);
  for (const x of [48, 272])
    pen
      .ink('k')
      .oval(x, 160, 17, 11)
      .ink('Y')
      .oval(x, 160, 15, 9)
      .ink('W')
      .oval(x - 4, 157, 5, 3);
  pen
    .ink('k')
    .rect(130, 156, 60, 15)
    .ink('W')
    .rect(131, 157, 58, 13)
    .ink('b')
    .textMiddle('BEA DAN', 160, 160);
}

/** Head and shoulders. */
function person(pen, x, hair, coat, shirt, tie, isDan) {
  pen
    .ink('k')
    .poly(x - 23, 118, x - 20, 92, x - 9, 85, x + 9, 85, x + 20, 92, x + 23, 118)
    .ink(coat)
    .poly(x - 21, 118, x - 18, 93, x - 8, 87, x + 8, 87, x + 18, 93, x + 21, 118);
  pen
    .ink(shirt)
    .poly(x - 7, 86, x + 7, 86, x, 104)
    .ink(tie)
    .poly(x - 2, 90, x + 2, 90, x + 3, 104, x, 108, x - 3, 104);
  if (!isDan)
    pen
      .ink('W')
      .poly(x - 10, 84, x + 10, 84, x + 12, 93, x - 12, 93)
      .ink('k')
      .oval(x, 67, 16, 17)
      .ink(hair)
      .oval(x, 67, 15, 16)
      .ink('l')
      .line(x - 5, 52, x - 9, 58);
  pen.ink('k').oval(x, 70, 12, 15).ink('RY', 6).oval(x, 70, 11, 14);
  if (isDan)
    pen
      .ink('k')
      .poly(x - 13, 68, x - 13, 58, x - 6, 53, x - 9, 62)
      .poly(x + 13, 68, x + 13, 58, x + 6, 53, x + 9, 62)
      .ink(hair)
      .rect(x - 5, 55, 10, 2);
  else
    pen.ink(hair).poly(x - 12, 66, x - 10, 54, x, 51, x + 11, 55, x + 12, 66, x + 5, 58, x - 4, 60);
  pen
    .ink('W')
    .rect(x - 7, 66, 5, 3)
    .rect(x + 3, 66, 5, 3)
    .ink('k')
    .rect(x - (isDan ? 6 : 4), 66, 2, 3)
    .rect(x + (isDan ? 3 : 5), 66, 2, 3);
  if (!isDan)
    pen
      .ink('d')
      .rect(x - 8, 70, 7, 1)
      .rect(x + 2, 70, 7, 1)
      .rect(x - 1, 68, 3, 1);
  pen
    .ink('n')
    .rect(x - 7, 63, 5, 1)
    .rect(x + 3, 63, 5, 1)
    .ink('r')
    .rect(x - 1, 72, 3, 2)
    .ink('r')
    .rect(x - 3, 78, 7, 1);
}

export const name = 'Dan';
export const isClose = true;
export const isTall = true;
export const start = [160, 150];
export const tune = 'car';
export const floor = [[150, 145, 20, 10]];

export const look = (game) =>
  game.is('answered')
    ? 'It’s your car. It smells of coffee and Ocean. Dan’s next to you. The keys are in it. There’s only one way out, he says, and it’s down.'
    : game.is('sitting')
      ? 'You’re in the car, with the door shut. It’s warm. There’s a lunch bag on the dash, folded to be used again. Dan has his hands at ten and two, and he’s looking at a wall.'
      : 'It’s Dan. He’s in his good suit, with his seat belt on, and he hasn’t gone anywhere. The door on your side is unlocked. It always is: he leans across and does it, before he does his own.';

export const things = {
  dan: {
    name: 'Dan',
    called: /\b(dan|husband|him|his|he|daniel)\b/,
    who: 'dan',
    area: [184, 50, 48, 66],
    look: (game) =>
      game.is('answered')
        ? 'He looks like Dan. You hadn’t noticed, since about March, that he hadn’t.'
        : 'He’s fifty-two. He has on the blue suit, and the tie that you gave him, and he’s had a haircut for tonight. His eyes are red. He’s got his face nearly right.',
    chat: null, // everything that's said in here is in places/lower.js
    do: ['Wait', 'Hold his hand'],
  },
  seat: {
    name: 'your seat',
    called: /\b(seat|car|door|passenger|in|beside)\b/,
    area: [88, 50, 48, 66],
    when: (game) => !game.is('sitting'),
    look: 'The passenger seat. It’s still set to where you had it at half past six.',
    do: ['Sit down'],
  },
  wheel: {
    name: 'the wheel',
    called: /\b(wheel|steering wheel|keys?|dash|dashboard|lunch bag|lunch|bag)\b/,
    look: 'The keys are in it. There’s a lunch bag on the dash. You’ve packed that lunch every morning since March 3rd, with a note in it. All the notes are there, behind the visor, in order.',
  },
  freshener: {
    name: 'the air freshener',
    called: /\b(air freshener|freshener|ocean|mirror)\b/,
    area: [152, 42, 16, 22],
    look: 'Ocean. It turns a little, tactfully, to face the other way.',
  },
};

export const exits = [
  {
    id: 'back',
    name: 'the ice outside',
    called: /\b(back|ice|outside|get out|leave)\b/,
    stand: [160, 150],
    to: 'bottom',
    arrive: [280, 148],
    look: 'The ice, and the dripping.',
  },
  {
    id: 'drive',
    name: 'down, and home',
    called: /\b(home|down|drive|exit|on|away|out)\b/,
    stand: [160, 150],
    to: 'exit',
    arrive: [160, 150],
    look: 'It goes down, past him, into the dark. Dan says that it comes up on the other side.',
  },
];

/** Whatever she does, it's the right thing. */
export const offers = (game) =>
  game.is('told') && !game.is('answered')
    ? ['Hold his hand', 'Say “I love you”', 'Say “We’ll manage”', 'Say nothing']
    : [];

export const says = {
  arrive: [
    'You walk up to the car. He hasn’t seen you. He’s talking, quite quietly, to the windshield. Then he looks around, and stops.',
    { says: 'Bea? … You’ll be soaked. Did you eat? I was only going to be a minute.', who: 'dan' },
    'He leans across, and unlocks your door.',
  ],
  sit: [
    'You get in, and shut the door, and it’s very quiet. The seat’s where you left it. Neither of you says anything for a bit. You’ve been married for twenty-five years today, and you know most of his silences. This one’s got somebody in it.',
    {
      says: 'Bea. I have to tell you something. And I need you to let me get to the end of it.',
      who: 'dan',
    },
    'He feels in one pocket of his jacket, and then in all the others. “I had it written down,” he says.',
  ],
  parts: [
    {
      says: 'On March 2nd they called us all into the cafeteria. It took eleven minutes. They gave everybody a folder, and mine had somebody else’s name on it, and I went up to say so, and they’d run out. So I’ve got Gary’s folder. … I made that part for twenty-six years. I don’t know what it goes in. I never asked.',
      who: 'dan',
    },
    {
      says: 'I was going to tell you that night, and you’d made the soup. And then it was your birthday. And then it wasn’t one thing that I hadn’t told you, it was nine, it was thirty. So I’d get up, and I’d put the suit on, and you’d give me the thermos, and say, “Have a good one.” And I’d come here. I’ve just been *here*, Bea. I wasn’t anywhere bad. I had my lunch, and I came home at the right time.',
      who: 'dan',
    },
  ],
  last: (ending) => [
    {
      says: 'I had it all ready for tonight. I got as far as the coffee. And I looked at you, and I said, “I’ll get the car.” I thought, I’ll just go and get my face right. Then I couldn’t find the pages. Then I couldn’t find my *face*. I was going to turn the key, and drive around until it was some other day.',
      who: 'dan',
    },
    {
      says: `And then the speaker came on, the one for headlights. And it was *you*. You were reading, like when my back was out. And the Queen says, *“${ending}”* … And I thought, well, I’d better stay where I am, then. She’s on her way down.`,
      who: 'dan',
    },
    { says: 'That’s it. That’s the end of it. There isn’t any more.', who: 'dan' },
    'He takes his hands off the wheel. (Now it’s your turn. You can do or say anything that you like.)',
  ],
  shush:
    'You begin to say something, and he shakes his head. “I’ll never get back on,” he says. “Let me just.” So you wait. (WAIT, and he’ll go on.)',
  knowEarly: [
    '“Dan,” you say. “I know.”',
    {
      says: 'I know that you know. You always know. But I’ve got to be the one that says it. Please.',
      who: 'dan',
    },
  ],
  pages: [
    'You take them out of your purse, page one and page two, and hold them out. He looks at them, and then at you, and then at how far down this is.',
    {
      says: 'You found … both of them? … No. No, you hold on to them. I think I’d better do it without.',
      who: 'dan',
    },
  ],
  onePage:
    'You give him the page that you’ve got. He looks at his own writing, and folds it up small. “I’d better do it without,” he says.',
  thermos: [
    'You unscrew the cup, and pour, and the whole car smells of six o’clock in the morning. You put it into his hands. He holds it, and doesn’t drink it.',
    {
      says: 'I left it in the booth. I had to go back up three levels for it on Monday, and I thought, if I’ve lost the thermos, that’s it, I’m telling her.',
      who: 'dan',
    },
  ],
  seedling:
    'You unbutton your coat, and stand the paper cup on the dash. He looks at it for a long moment, and touches one leaf with the side of his finger. “He needs a bigger pot,” he says.',
  soda: 'You give him the soda. “Oh, you met him!” he says. “Did he show you the cabinet?”',
  hand: 'You take his hand. It’s cold. It’s got dirt under the nails, and you’d wondered about that, in March. He doesn’t stop talking. But he holds on.',
  replies: {
    love: ['“I love you,” you say. “You idiot.”'],
    know: ['“I know,” you say.'],
    forgive: ['“It’s all right,” you say. “It’s all right. Come here.”'],
    hug: [
      'You don’t say anything. You lean across the thing with the cup holders, which gets you in the ribs, as it always has, and put your arms around him. He smells of soap and tomatoes.',
    ],
    hand: [
      'You don’t say anything. You take his hand off his knee, where he’s put it down like something that he’d borrowed, and hold on to it. There’s dirt under the nails. You had wondered about that, in March.',
    ],
    wait: [
      'You don’t say anything. You move over, as far as the seat belt lets you, and put your head on his shoulder; and there you both are, looking at a wall.',
    ],
    say: (line) => [`“${line}” you say.`],
  },
  hers: [
    {
      says: 'You’re not … ? I thought that you’d be … I had a whole *page* about how you’d be.',
      who: 'dan',
    },
    '“Dan,” you say. “The deposit stopped on the nineteenth of March. I do this for a living.”',
    { says: '… You *knew*?', who: 'dan' },
    {
      says: 'I saw it, and I thought, he’ll tell me when he can. And then you didn’t, and I was cross, and I put our return at the bottom of the pile, and whenever you asked me what was the matter, I said that I was *fine*. I’ve been fine for twenty-six days. So that’s mine. I’ve got one too.',
      who: 'bea',
    },
    'He looks at you. You look at him. It begins somewhere around his shoulders, and you hold out for about two seconds, and then the pair of you are laughing so hard that the car shakes, and out on the ice, somebody enormous looks up, and wipes his eyes, and smiles.',
    { says: 'Oh, God. Oh, *Bea*. We’re going to have to do a budget.', who: 'dan_smile' },
    { says: 'I’ve *done* the budget. It’s in the purse.', who: 'bea_soft' },
  ],
  after: {
    says: 'Come on. I’ll take you home. It’s down. I know. But I’ve been past it on my lunch.',
    who: 'dan_smile',
  },
  notYet:
    'You haven’t come nine levels for the car. He’s trying to tell you something. (WAIT, and let him.)',
  notYet2: 'Not yet. He’s said it, and he’s waiting, and it’s your turn.',
  leave: 'You’ve only just found him. You’re not getting out of this car.',
};

export const hints = (game) =>
  game.is('answered')
    ? ['There’s only one way out of here, and Dan knows it. Go home.', 'GO HOME.']
    : game.is('told')
      ? [
          'There’s no wrong thing to say. You could say nothing.',
          'Type whatever you’d say. Or HOLD HIS HAND, or HUG DAN.',
        ]
      : game.is('sitting')
        ? ['He asked you to let him get to the end of it.', 'WAIT.']
        : ['He’s unlocked your door.', 'SIT DOWN.'];
