// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { eachBlock, LETTER_WIDTH } from './letters.js';
import { numberOf } from './palette.js';

export const WIDTH = 320;
export const HEIGHT = 176;

/**
 * With only sixteen colors, a seventeenth is made by mixing squares of two. This table says in which order the
 * squares of a small tile change from the first color to the second, so that they never clump.
 */
const TILE = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/**
 * Remembers strokes, and paints them later. A scene in content/scenes/ asks for the strokes once, and the picture
 * can then be painted all at once, or a few at a time in front of whoever is watching.
 *
 * Colors are the letters in palette.js. `ink('d')` is plain dark gray, and `ink('dl', 4)` is dark gray with four
 * squares in sixteen of light gray.
 *
 * `near(y)` says that whatever is drawn next stands on the floor at `y`: somebody whose feet are above that line is
 * behind it. `near(0)` is the background again, which nobody can walk behind.
 */
export class Pen {
  strokes = [];
  #ink = [0, 0, 0];
  #near = 0;

  ink(letters, mix = letters.length > 1 ? 8 : 0) {
    const [first, second = first] = [...letters].map((letter) => numberOf[letter]);
    this.#ink = [first, second, mix];
    return this;
  }

  near(y) {
    this.#near = y;
    return this;
  }

  /** Keeps a stroke, with the ink and the distance of this moment. */
  #add(paint) {
    const [ink, near] = [this.#ink, this.#near];
    this.strokes.push((canvas) => paint(canvas, ink, near));
    return this;
  }

  rect(x, y, wide, high) {
    return this.#add((canvas, ink, near) => {
      for (let at = y; at < y + high; at++) canvas.span(x, x + wide - 1, at, ink, near);
    });
  }

  /** `points` go around the outside: [x, y, x, y, …]. */
  poly(...points) {
    return this.#add((canvas, ink, near) =>
      fill(points, (...span) => canvas.span(...span, ink, near)),
    );
  }

  oval(x, y, wide, high) {
    return this.#add((canvas, ink, near) => {
      for (let down = -high; down <= high; down++) {
        const half = Math.round(wide * Math.sqrt(1 - (down / (high + 0.4)) ** 2));
        canvas.span(x - half, x + half, y + down, ink, near);
      }
    });
  }

  line(...points) {
    return this.wide(1, ...points);
  }

  wide(thick, ...points) {
    return this.#add((canvas, ink, near) => {
      for (let at = 0; at + 3 < points.length; at += 2) {
        const [x, y, toX, toY] = points.slice(at, at + 4);
        const steps = Math.max(Math.abs(toX - x), Math.abs(toY - y), 1);
        for (let step = 0; step <= steps; step++) {
          const [px, py] = [x + ((toX - x) * step) / steps, y + ((toY - y) * step) / steps].map(
            Math.round,
          );
          for (let down = 0; down < thick; down++)
            canvas.span(px, px + thick - 1, py + down, ink, near);
        }
      }
    });
  }

  /** Goes from one color to the next, down the picture or `across` it. `letters` are the colors, in order. */
  fade(letters, x, y, wide, high, across = false) {
    const colors = [...letters].map((letter) => numberOf[letter]);
    return this.#add((canvas, _, near) => {
      const long = across ? wide : high;
      for (let step = 0; step < long; step++) {
        const at = (step / long) * (colors.length - 1);
        const from = Math.floor(at);
        const ink = [colors[from], colors[from + 1], Math.round((at - from) * 16)];
        if (across)
          for (let down = y; down < y + high; down++)
            canvas.span(x + step, x + step, down, ink, near);
        else canvas.span(x, x + wide - 1, y + step, ink, near);
      }
    });
  }

  /** The same, only inside a shape. */
  fadeIn(letters, ...points) {
    const colors = [...letters].map((letter) => numberOf[letter]);
    const ys = points.filter((_, at) => at % 2);
    const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
    return this.#add((canvas, _, near) =>
      fill(points, (x, toX, y) => {
        const at = ((y - top) / Math.max(1, bottom - top + 1)) * (colors.length - 1);
        const from = Math.floor(at);
        canvas.span(
          x,
          toX,
          y,
          [colors[from], colors[from + 1], Math.round((at - from) * 16)],
          near,
        );
      }),
    );
  }

  /** Small marks, thrown in the same places every time: grit, stars, rain on the road. */
  specks(count, x, y, wide, high, seed = 1, size = 1) {
    return this.#add((canvas, ink, near) => {
      const next = shuffler(seed);
      for (let speck = 0; speck < count; speck++) {
        const [px, py] = [x + Math.floor(next() * wide), y + Math.floor(next() * high)];
        for (let down = 0; down < size; down++)
          canvas.span(px, px + size - 1, py + down, ink, near);
      }
    });
  }

  /** Words on a sign, in capitals, `size` squares to a block. */
  text(words, x, y, size = 1) {
    return this.#add((canvas, ink, near) =>
      eachBlock(words, (across, down) => {
        for (let row = 0; row < size; row++)
          canvas.span(
            x + across * size,
            x + across * size + size - 1,
            y + down * size + row,
            ink,
            near,
          );
      }),
    );
  }

  textMiddle(words, x, y, size = 1) {
    return this.text(
      words,
      Math.round(x - ((words.length * LETTER_WIDTH - 1) * size) / 2),
      y,
      size,
    );
  }

  /** A drawing made of letters: see sprites.js. */
  stamp(drawing, x, y, mirrored = false) {
    return this.#add((canvas, _, near) => canvas.stamp(drawing, x, y, near, mirrored));
  }
}

/** Numbers that look random, and are the same every time. */
export function shuffler(seed) {
  let state = (seed * 48271) % 2147483647;
  return () => (state = (state * 48271) % 2147483647) / 2147483647;
}

/** Finds the inside of a shape, one row at a time. */
function fill(points, span) {
  const ys = points.filter((_, at) => at % 2);
  for (
    let y = Math.max(0, Math.floor(Math.min(...ys)));
    y <= Math.min(HEIGHT - 1, Math.max(...ys));
    y++
  ) {
    const crossings = [];
    for (let at = 0; at < points.length; at += 2) {
      const [x, fromY] = [points[at], points[at + 1]];
      const [toX, toY] = [points[(at + 2) % points.length], points[(at + 3) % points.length]];
      const middle = y + 0.5;
      if (fromY <= middle !== toY <= middle)
        crossings.push(x + ((middle - fromY) / (toY - fromY)) * (toX - x));
    }
    crossings.sort((one, other) => one - other);
    for (let at = 0; at + 1 < crossings.length; at += 2)
      span(Math.round(crossings[at]), Math.round(crossings[at + 1]) - 1, y);
  }
}

/** The squares themselves. `colors` is what is seen, and `floor` is how near each square is: see `Pen.near`. */
export class Squares {
  constructor(wide = WIDTH, high = HEIGHT) {
    this.wide = wide;
    this.high = high;
    this.colors = new Uint8Array(wide * high);
    this.floor = new Uint8Array(wide * high);
  }

  span(x, toX, y, [first, second, mix], near) {
    if (y < 0 || y >= this.high) return;
    for (let at = Math.max(0, x); at <= Math.min(this.wide - 1, toX); at++) {
      const isSecond = TILE[(y & 3) * 4 + (at & 3)] < mix;
      this.colors[y * this.wide + at] = isSecond ? second : first;
      this.floor[y * this.wide + at] = near;
    }
  }

  stamp({ rows, wide }, x, y, near, mirrored) {
    for (const [down, row] of rows.entries()) {
      if (y + down < 0 || y + down >= this.high) continue;
      for (let across = 0; across < row.length; across++) {
        const color = numberOf[row[across]];
        const at = x + (mirrored ? wide - 1 - across : across);
        if (color === undefined || at < 0 || at >= this.wide) continue;
        this.colors[(y + down) * this.wide + at] = color;
        this.floor[(y + down) * this.wide + at] = near;
      }
    }
  }
}
