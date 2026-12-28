// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

// The monthly permits. The attendant asks for one of these before the game begins, and they're printed in the manual,
// which is built from this very list: change a word here, and it's to be built again.

export const ANIMALS = ['Leopard', 'Lion', 'Wolf'];

/** One line for each level, and on it a word for each animal, in the order above. */
export const permits = [
  ['pillar', 'lantern', 'mitten'],
  ['paddle', 'ribbon', 'kettle'],
  ['biscuit', 'gravy', 'button'],
  ['coupon', 'string', 'marble'],
  ['thimble', 'puddle', 'trombone'],
  ['pepper', 'velvet', 'mustard'],
  ['acorn', 'ladder', 'turnip'],
  ['stapler', 'custard', 'raincoat'],
  ['muffler', 'pickle', 'spoon'],
];

/** What the attendant says. `{level}` and `{animal}` are what he wants to know. */
export const attendant = {
  title: 'Monthly permit, please',
  asks: '*Level {level}, the {animal}.* What’s the word?',
  where: 'It’s on page 18 of your handbook, *So You Have Parked*.',
  field: 'The word is',
  show: 'Show it',
  cracked: 'I have the cracked version',
  right: [
    '“{word}.” Yes. That’s … yes. I’m sorry, it’s only that nobody has ever looked it up before.',
    '“{word}.” Thank you. You’ve no idea what it means to me that somebody read it.',
    '“{word}.” Correct. Go on in. You’ll be charged as if you hadn’t.',
  ],
  nothing: 'I’ll need you to say it out loud. I can’t stamp a silence. We’ve tried.',
  /** A word from somewhere else in the table: then she does have the handbook. */
  elsewhere:
    'That’s Level {level}, the {animal}. So you do have the handbook! Wonderful. Let’s try another.',
  please: 'That’s another game’s word. It’s a nice one, though. Let’s try one of ours.',
  wrong: [
    'No. It’s a good word. It isn’t one of ours. Let’s try another.',
    'No. Take your time. I have all night, and it’s a long one.',
    'No. You could look it up. It’s *page 18*. I don’t want to do it for you, but I’d like to.',
    'No. I’m not supposed to mention the other button.',
  ],
};
