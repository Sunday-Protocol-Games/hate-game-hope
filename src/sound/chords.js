// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

const NAMES = {
  C: 0,
  'C#': 1,
  D: 2,
  'D#': 3,
  E: 4,
  F: 5,
  'F#': 6,
  G: 7,
  'G#': 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
};
const KINDS = {
  '': [0, 4, 7],
  m: [0, 3, 7],
  7: [0, 4, 7, 10],
  m7: [0, 3, 7, 10],
  m9: [0, 3, 10, 14],
};

/** A note's name, such as F#5, as how many times a second the air has to move. */
export function pitchOf(note) {
  const [, name, octave] = note.match(/^([A-G](?:#|b)?)(\d)$/);
  return 440 * 2 ** ((NAMES[name] - 9) / 12 + (Number(octave) - 4));
}

/** The lowest note of a chord, for the bass, and the notes to go in the middle. */
export function chordOf(chord) {
  const [, name, kind] = chord.match(/^([A-G](?:#|b)?)(.*)$/);
  const root = NAMES[name];
  const pitch = (steps, octave) => 440 * 2 ** ((steps - 9) / 12 + (octave - 4));
  return {
    bass: [pitch(root, 2), pitch(root + 7, 2)],
    notes: KINDS[kind].map((step) => pitch(root + step, root > 6 ? 3 : 4)),
  };
}

/** "F5/2 -/2" as [{ at, note, long }], and how many steps it all takes. */
export function melodyOf(text) {
  let at = 0;
  const notes = [];
  for (const one of text.split(' ')) {
    const [note, long] = one.split('/');
    if (note !== '-') notes.push({ at, note, long: Number(long) });
    at += Number(long);
  }
  return { notes, long: at };
}
