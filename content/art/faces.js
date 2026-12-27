// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

/** Who's who in faces.png, from left to right. tools/faces.py makes that picture. */
// prettier-ignore
export const ORDER = [
  'david_polite', 'david_laughing', 'david_idea', 'david_worried', 'david_asleep', 'david_proud', 'bea', 'bea_soft',
  'dan', 'dan_smile', 'virgil', 'charon', 'minos', 'francesca', 'swift', 'gulliver', 'farinata', 'minotaur',
  'faustus', 'mephisto', 'candide', 'bottom', 'angel', 'geryon',
];

/** What it says over somebody's window. */
export const NAMES = {
  bea: 'Bea',
  bea_soft: 'Bea',
  dan: 'Dan',
  dan_smile: 'Dan',
  virgil: 'Virgil',
  charon: 'Charon',
  minos: 'Minos',
  francesca: 'Francesca',
  swift: 'The Chairman',
  gulliver: 'Gulliver',
  farinata: 'Farinata',
  minotaur: 'The Minotaur',
  faustus: 'Doctor Faustus',
  mephisto: 'Mephistopheles',
  candide: 'Candide',
  bottom: 'The man at the bottom',
  ...Object.fromEntries(
    ORDER.filter((face) => face.startsWith('david')).map((face) => [face, 'David Singer']),
  ),
  angel: 'An angel',
  geryon: 'Geryon',
  author: 'The Author',
};
/** Those who share a face with somebody. */
export const FACES = { author: 'david_idea' };
