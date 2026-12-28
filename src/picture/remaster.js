// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { eachBlock, LETTER_WIDTH } from './letters.js';
import { RGBA } from './palette.js';
import { HEIGHT, Pen, Squares, WIDTH } from './pen.js';
import { fall } from './weather.js';

/** One square of the old picture is two by two of these. */
export const FINER = 2;
const [WIDE, HIGH] = [WIDTH * FINER, HEIGHT * FINER];
const AROUND = 3; // squares. This near to something that has changed, a picture isn't trusted
const NIGHT = 0xff000000;

/** What a scene paints when the game is in `state`: all of it, at once. */
export function paintAll(scene, game) {
  const pen = new Pen();
  scene.paint(pen, game);
  const squares = new Squares();
  for (const stroke of pen.strokes) stroke(squares);
  return squares;
}

/** Where two old pictures aren't the same, and a little way around that. */
export function changed(one, other) {
  const marks = new Uint8Array(WIDTH * HEIGHT);
  for (let at = 0; at < marks.length; at++) {
    if (one[at] === other[at]) continue;
    const [x, y] = [at % WIDTH, Math.floor(at / WIDTH)];
    for (let row = Math.max(0, y - AROUND); row <= Math.min(HEIGHT - 1, y + AROUND); row++)
      marks.fill(
        1,
        row * WIDTH + Math.max(0, x - AROUND),
        row * WIDTH + Math.min(WIDTH - 1, x + AROUND) + 1,
      );
  }
  return marks;
}

/**
 * The remaster. It has a new painting of every place, and none of the game in it: the old drawing is still made, where
 * nobody sees it, and it's the old one that knows what's nearer than what, and what has changed.
 *
 * Some places have several paintings: a gate that's shut, and one that's open. Each was made from an old picture, so for
 * every spot it looks for a painting whose old picture is the same there as the one of this moment. That way, a gate can be
 * open and an umbrella gone, though nobody ever painted the two together.
 */
export class Remaster {
  #scenes;
  #figures;
  #folder;
  #paintings = new Map(); // by file
  #known = new Map(); // by scene: what its paintings were made from
  #sheet = null; // everybody, once they've come
  #coming = null; // the promise of that

  /** `scenes` says which paintings there are of each, and `figures` where everybody is on the sheet. */
  constructor({ scenes, figures, folder }) {
    this.#scenes = scenes;
    this.#figures = figures;
    this.#folder = folder;
  }

  has(id) {
    return Boolean(this.#sheet && this.#scenes[id]?.every(({ file }) => this.#paintings.get(file)));
  }

  /** Fetches what a scene needs. Whoever's playing doesn't wait for it: until it's there, they have the old picture. */
  async fetch(id) {
    const files = (this.#scenes[id] ?? []).map(({ file }) => file);
    await Promise.all([
      this.#fetchFigures(),
      ...files.map(async (file) => {
        if (this.#paintings.has(file)) return;
        this.#paintings.set(file, null);
        try {
          this.#paintings.set(file, (await dotsOf(new URL(file, this.#folder))).dots);
        } catch {
          this.#paintings.delete(file);
        }
      }),
    ]);
  }

  async #fetchFigures() {
    this.#coming ??= dotsOf(new URL('figures.webp', this.#folder)).then(
      (sheet) => (this.#sheet = sheet),
      () => (this.#coming = null), // it can be asked for again
    );
    await this.#coming;
  }

  /** The painting for how things are now. `asItWas(state)` gives a game in that state, to paint the old picture from. */
  compose(id, scene, now, asItWas) {
    const paintings = this.#scenes[id];
    if (!this.#known.has(id))
      this.#known.set(
        id,
        paintings.map(({ state }) => paintAll(scene, asItWas(state)).colors),
      );
    const olds = this.#known.get(id);
    // The likeliest one first: what has the least in it that's different.
    const all = paintings
      .map(({ file }, at) => {
        const marks = changed(olds[at], now.colors);
        const wrong = marks.reduce((sum, mark) => sum + mark, 0);
        return { old: olds[at], painting: this.#paintings.get(file), marks, wrong };
      })
      .sort((one, other) => one.wrong - other.wrong);
    const dots = new Uint32Array(WIDE * HIGH);
    for (let at = 0; at < WIDTH * HEIGHT; at++) {
      // Never seen like this: the painting that agrees about this very square, or else the old square itself.
      const from =
        all.find(({ marks }) => !marks[at]) ?? all.find(({ old }) => old[at] === now.colors[at]);
      const [x, y] = [(at % WIDTH) * FINER, Math.floor(at / WIDTH) * FINER];
      for (let down = 0; down < FINER; down++)
        for (let across = 0; across < FINER; across++) {
          const dot = (y + down) * WIDE + x + across;
          dots[dot] = from ? from.painting[dot] : RGBA[now.colors[at]];
        }
    }
    return dots;
  }

  /** Puts people into a painting, as `pose` does in the old picture. */
  pose(floor, people, dots) {
    const order = [...people].sort((one, other) => one.y - other.y);
    for (const { drawing, x, y, mirrored, floats = 0, near = y } of order) {
      const figure = this.#figures.get(drawing);
      if (figure) this.#stand(figure, floor, { x, y: y - floats, mirrored, near }, dots);
      else standOld(drawing, floor, { x, y: y - floats, mirrored, near }, dots);
    }
  }

  #stand({ box: [left, top, wide, high], sinks }, floor, { x, y, mirrored, near }, dots) {
    const sheet = this.#sheet;
    const [toX, toY] = [Math.round(x * FINER - wide / 2), Math.round(y) * FINER + FINER - high];
    const middle = Math.floor(high * 0.55);
    for (let down = 0; down < high; down++) {
      // Breathing in is the top half, one row lower.
      const row = top + (sinks && down <= middle ? down - 1 : down);
      const at = toY + down;
      if (row < top || at < 0 || at >= HIGH) continue;
      for (let across = 0; across < wide; across++) {
        const column = toX + across;
        if (column < 0 || column >= WIDE) continue;
        const dot = sheet.dots[row * sheet.wide + left + (mirrored ? wide - 1 - across : across)];
        if (dot >>> 24 < 128) continue;
        if (floor[Math.floor(at / FINER) * WIDTH + Math.floor(column / FINER)] > near) continue;
        dots[at * WIDE + column] = dot | NIGHT;
      }
    }
  }
}

/** Somebody who hasn't been drawn again yet, as they were. */
function standOld({ rows, wide, high }, floor, { x, y, mirrored, near }, dots) {
  const numbers = new Squares(wide, high);
  numbers.colors.fill(255);
  numbers.stamp({ rows, wide }, 0, 0, 0, mirrored);
  const [left, top] = [Math.round(x - wide / 2), Math.round(y) - high + 1];
  for (let at = 0; at < wide * high; at++) {
    const [column, row] = [left + (at % wide), top + Math.floor(at / wide)];
    if (numbers.colors[at] === 255 || column < 0 || column >= WIDTH || row < 0 || row >= HEIGHT)
      continue;
    if (floor[row * WIDTH + column] > near) continue;
    for (let dot = 0; dot < FINER * FINER; dot++)
      dots[(row * FINER + (dot >> 1)) * WIDE + column * FINER + (dot & 1)] =
        RGBA[numbers.colors[at]];
  }
}

/** Rain that can be seen through. */
export function blowFiner(kind, time, dots) {
  fall(kind, time, FINER, (x, y, color) => {
    const at = y * WIDE + x;
    dots[at] = mix(dots[at], RGBA[color], 0.45);
  });
}

/** `part` of the second color in the first. */
export function mix(one, other, part) {
  let out = NIGHT;
  for (const shift of [0, 8, 16]) {
    const [a, b] = [(one >>> shift) & 255, (other >>> shift) & 255];
    out |= Math.round(a + (b - a) * part) << shift;
  }
  return out >>> 0;
}

/** The line above the picture: brass on dark wood. */
export function labelFiner(context, [left, right], high) {
  const fade = context.createLinearGradient(0, 0, 0, high);
  fade.addColorStop(0, '#3a2230');
  fade.addColorStop(1, '#150c14');
  context.fillStyle = fade;
  context.fillRect(0, 0, WIDE, high);
  context.fillStyle = '#8a6a2c';
  context.fillRect(0, high - 1, WIDE, 1);
  const place = [4, WIDE - right.length * LETTER_WIDTH * FINER - 2];
  for (const [at, words] of [left, right].entries())
    for (const [color, by] of [
      ['#000', 1],
      ['#f3d38a', 0],
    ]) {
      context.fillStyle = color;
      eachBlock(words.toUpperCase(), (x, y) =>
        context.fillRect(place[at] + x * FINER + by, 2 + y * FINER + by, FINER, FINER),
      );
    }
}

/** A picture's dots, as numbers. */
async function dotsOf(url) {
  const image = new Image();
  image.src = url.href;
  await image.decode();
  const [wide, high] = [image.naturalWidth, image.naturalHeight];
  const canvas = Object.assign(document.createElement('canvas'), { width: wide, height: high });
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0);
  return { wide, high, dots: new Uint32Array(context.getImageData(0, 0, wide, high).data.buffer) };
}
