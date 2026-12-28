// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

// The music. Nearly all of it is one tune, eight hundred years old, in the public domain, and about the Day of Wrath:
// the *Dies irae*. A building like this would have it as elevator music. The other one, `theme`, is Bea and Dan's.
//
// A note is its name, its octave and how many steps it lasts: "F5/2". A dash is a rest. A bar has eight steps, or six
// for a waltz, and `chords` has one for each bar.

const DIES =
  'F5/2 E5/2 F5/2 D5/2 E5/2 C5/2 D5/4 F5/2 F5/1 G5/1 F5/2 E5/2 D5/2 C5/2 E5/1 F5/1 E5/2 D5/8';
const DIES_ANSWER = 'A5/2 C6/2 A5/2 G5/2 F5/1 G5/1 A5/2 G5/2 F5/2 E5/2 D5/2 F5/2 E5/2 D5/8';
const DIES_WALTZ =
  'F5/2 E5/2 F5/2 D5/4 -/2 E5/2 C5/2 E5/2 D5/4 -/2 F5/2 F5/1 G5/1 F5/2 E5/2 D5/2 C5/2 E5/2 F5/2 E5/2 D5/4 -/2';
const THEME =
  'C5/3 D5/1 E5/4 G5/3 E5/1 D5/4 C5/3 D5/1 E5/2 C5/2 A4/8 A4/3 C5/1 D5/4 F5/3 E5/1 D5/4 E5/2 D5/2 B4/2 D5/2 C5/8';
const THEME_CHORDS = ['C', 'Em', 'Am', 'Am', 'F', 'Dm', 'G', 'C'];

export const tunes = {
  // The pirates' one. It's the same old tune, a good deal faster, and only the band of 1990 would play it.
  ditch: {
    speed: 11,
    style: 'chip',
    voice: 'organ',
    lead: `${DIES} ${DIES_ANSWER}`,
    chords: ['Dm', 'Am', 'Dm', 'Gm', 'Dm', 'F', 'C', 'A7', 'Dm'],
    isOnlyOld: true,
  },
  title: {
    speed: 4.6,
    style: 'slow',
    voice: 'organ',
    lead: `${DIES} ${DIES_ANSWER}`,
    chords: ['Dm', 'Am', 'Dm', 'Gm', 'Dm', 'F', 'C', 'Gm', 'Dm'],
  },
  rain: { speed: 3.6, style: 'slow', voice: 'bell', lead: THEME, chords: THEME_CHORDS },
  muzak: {
    speed: 5.6,
    style: 'bossa',
    voice: 'flute',
    lead: `${DIES} ${DIES_ANSWER} -/8`,
    chords: ['Dm9', 'Am7', 'Bb7', 'Gm7', 'Dm9', 'F7', 'C7', 'Gm7', 'Dm9', 'A7'],
  },
  waiting: {
    speed: 5.4,
    style: 'waltz',
    voice: 'bell',
    bar: 6,
    lead: DIES_WALTZ,
    chords: ['Dm', 'Gm', 'C', 'F', 'Bb', 'Gm', 'A', 'Dm'],
  },
  river: {
    speed: 4.2,
    style: 'boat',
    voice: 'reed',
    bar: 6,
    lead: DIES_WALTZ,
    chords: ['Dm', 'Dm', 'Am', 'Dm', 'Bb', 'Gm', 'A', 'Dm'],
  },
  tango: {
    speed: 6.4,
    style: 'tango',
    voice: 'reed',
    lead: `${DIES} ${DIES_ANSWER} A5/2 G#5/2 A5/4`,
    chords: ['Dm', 'A7', 'Dm', 'Gm', 'Dm', 'F', 'A7', 'Gm', 'Dm', 'A7'],
  },
  march: {
    speed: 7.2,
    style: 'march',
    voice: 'brass',
    lead: `${DIES} ${DIES_ANSWER} A4/2 A4/2 A4/4`,
    chords: ['Dm', 'Am', 'Bb', 'Gm', 'Dm', 'F', 'C', 'Gm', 'Dm', 'A'],
  },
  lullaby: {
    speed: 3.8,
    style: 'waltz',
    voice: 'bell',
    bar: 6,
    lead: DIES_WALTZ,
    chords: ['F', 'Bb', 'C', 'F', 'Dm', 'Gm', 'C', 'F'],
  },
  dread: {
    speed: 3.2,
    style: 'drone',
    voice: 'organ',
    lead: 'F4/4 E4/4 F4/4 D4/4 E4/4 C4/4 D4/8',
    chords: ['Dm', 'Dm', 'Am', 'Dm'],
  },
  garden: {
    speed: 6.2,
    style: 'bossa',
    voice: 'flute',
    lead: 'A5/2 G5/2 A5/2 F5/2 G5/2 E5/2 F5/4 A5/2 A5/1 A#5/1 A5/2 G5/2 F5/2 E5/2 G5/2 A5/2 F5/8',
    chords: ['F', 'C7', 'Dm', 'Bb', 'F'],
  },
  ice: {
    speed: 2.4,
    style: 'drone',
    voice: 'bell',
    lead: 'F5/4 E5/4 F5/4 D5/4 -/16',
    chords: ['Dm', 'Bb', 'Dm', 'Am'],
  },
  car: { speed: 3, style: 'drone', voice: 'bell', lead: THEME, chords: THEME_CHORDS },
  stars: { speed: 4, style: 'arpeggio', voice: 'flute', lead: THEME, chords: THEME_CHORDS },
};
