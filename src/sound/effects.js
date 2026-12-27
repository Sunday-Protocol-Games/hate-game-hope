// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { pitchOf } from './chords.js';

const notes = (list, gap, long, options) => (sound, time) => {
  for (const [at, note] of list.entries())
    sound.note(pitchOf(note), time + at * gap, long, options);
};

/** Each is given the Sound, and when. */
export const effects = {
  take: notes(['E5', 'A5'], 0.07, 0.09, { loud: 0.06 }),
  award: notes(['C5', 'E5', 'G5', 'C6'], 0.06, 0.12, { loud: 0.05 }),
  chime: notes(['D5', 'A5', 'F5'], 0.18, 0.7, { wave: 'triangle', loud: 0.12, fades: true }),
  // A ticket machine hums the beginning of the tune that everything here is made of.
  ticket: notes(['F5', 'E5', 'F5', 'D5', 'E5', 'C5', 'D5'], 0.1, 0.09, { loud: 0.05 }),
  die: notes(['F4', 'E4', 'F4', 'D4'], 0.24, 0.26, { wave: 'sawtooth', loud: 0.09 }),
  stamp(sound, time) {
    sound.note(120, time, 0.14, { wave: 'sine', loud: 0.6, to: 40 });
    sound.noise(time, 0.08, { loud: 0.5, pitch: 900 });
  },
  steps(sound, time) {
    for (const at of [0, 0.16, 0.32]) sound.noise(time + at, 0.05, { loud: 0.14, pitch: 500 });
  },
  growl(sound, time) {
    sound.note(62, time, 0.7, { wave: 'sawtooth', loud: 0.12, to: 44, attack: 0.1 });
  },
  oar(sound, time) {
    for (const at of [0, 0.7, 1.4]) sound.noise(time + at, 0.4, { loud: 0.16, pitch: 700 });
  },
  crash(sound, time) {
    sound.noise(time, 0.5, { loud: 0.5, pitch: 1400 });
    sound.note(90, time, 0.4, { wave: 'square', loud: 0.12, to: 35 });
  },
  ring(sound, time) {
    for (const at of [0, 0.6])
      for (let beat = 0; beat < 8; beat++)
        sound.note(beat % 2 ? 1400 : 1150, time + at + beat * 0.045, 0.045, { loud: 0.03 });
  },
  bark(sound, time) {
    for (const at of [0, 0.25, 0.5])
      sound.note(300, time + at, 0.12, { wave: 'sawtooth', loud: 0.12, to: 120 });
  },
  coin: notes(['B5', 'E6'], 0.07, 0.25, { loud: 0.06, fades: true }),
  horn: notes(['F4', 'A4'], 0, 0.45, { wave: 'sawtooth', loud: 0.06 }),
};
