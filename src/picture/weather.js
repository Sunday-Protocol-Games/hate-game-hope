// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { numberOf } from './palette.js';
import { HEIGHT, shuffler, WIDTH } from './pen.js';

/** For each kind: how many, their colors, how long each is, and how far it goes in a second, across and down. */
const KINDS = {
  rain: { count: 70, colors: 'BBl', long: 5, across: -40, down: 230 },
  wind: { count: 46, colors: 'Wl', long: 14, across: 300, down: 8, isFlat: true },
  snow: { count: 80, colors: 'WWC', long: 1, across: -26, down: 22 },
  gale: { count: 90, colors: 'WC', long: 3, across: -150, down: 40, isFlat: true },
  embers: { count: 26, colors: 'YRr', long: 1, across: 6, down: -24 },
};

/** Draws what the air is doing onto `colors`. At time 0 it hangs where it is, for whoever wants stillness. */
export function blow(kind, time, colors) {
  fall(kind, time, 1, (x, y, color) => (colors[y * WIDTH + x] = color));
}

/** Calls `dot(x, y, color)` for everything in the air, in a picture that's `finer` times as fine as the old one. */
export function fall(kind, time, finer, dot) {
  const { count, colors: letters, long, across, down, isFlat } = KINDS[kind];
  const [wide, high] = [WIDTH * finer, HEIGHT * finer];
  const next = shuffler(17);
  for (let drop = 0; drop < count * finer; drop++) {
    const speed = 0.7 + next() * 0.6;
    const x = wrap(next() * wide + across * finer * speed * time, wide);
    const y = wrap(next() * high + down * finer * speed * time, high);
    const color = numberOf[letters[drop % letters.length]];
    for (let at = 0; at < long * finer; at++) {
      const column = wrap(
        Math.round(x + (isFlat ? at : (at * across) / Math.abs(down || 1))),
        wide,
      );
      const row = Math.round(y + (isFlat ? 0 : at));
      if (row < high) dot(column, row, color);
    }
  }
}

function wrap(value, size) {
  return Math.floor(((value % size) + size) % size);
}
