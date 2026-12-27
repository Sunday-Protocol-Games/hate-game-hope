// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/** A drawing made of letters, one for each square: see palette.js. Anything else, such as a dot, is left open. */
export function drawing(text) {
  const rows = text.split('\n').filter((row) => row.trim());
  const wide = Math.max(...rows.map((row) => row.length));
  return { rows: rows.map((row) => row.padEnd(wide, '.')), wide, high: rows.length };
}

/** One drawing on top of another, both in the middle: a coat, and what the legs are doing. */
export function stack(top, bottom) {
  return drawing([...top.rows, ...bottom.rows].join('\n'));
}

/**
 * Somebody who can walk. `front`, `back` and `side` are each a body, and three pairs of legs: standing, and the two
 * steps. Whoever walks to the left is the side, in a mirror.
 */
export function walker({ front, back, side }) {
  const pictures = ([body, stands, step, other]) => {
    const [still, one, two] = [stands, step, other].map((legs) =>
      stack(drawing(body), drawing(legs)),
    );
    return [still, one, still, two];
  };
  return { front: pictures(front), back: pictures(back), side: pictures(side) };
}
