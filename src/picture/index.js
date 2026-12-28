// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { blow } from './weather.js';
import { eachBlock, LETTER_WIDTH } from './letters.js';
import { numberOf, RGBA } from './palette.js';
import { HEIGHT, Squares, WIDTH } from './pen.js';
import { blowFiner, FINER, labelFiner, mix } from './remaster.js';

export const TOP = 10; // squares above the picture, for the line with the score
export const FOOT = 14; // and below it, for what is typed
export const SIZE = [WIDTH, TOP + HEIGHT + FOOT];

/**
 * Puts people into a painted scene. Each has a `drawing`, and stands at `x`, `y`. A square of the scene that's nearer
 * than their feet stays in front of them, which is all there is to walking behind a column.
 */
export function pose(squares, people, onto) {
  const order = [...people].sort((one, other) => one.y - other.y);
  for (const { drawing, x, y, mirrored, floats = 0, near = y } of order) {
    const left = Math.round(x - drawing.wide / 2);
    const top = Math.round(y - floats) - drawing.high + 1;
    for (const [down, row] of drawing.rows.entries()) {
      const at = top + down;
      if (at < 0 || at >= HEIGHT) continue;
      for (let across = 0; across < row.length; across++) {
        const color = numberOf[row[mirrored ? drawing.wide - 1 - across : across]];
        const column = left + across;
        if (color === undefined || column < 0 || column >= WIDTH) continue;
        const square = at * WIDTH + column;
        if (squares.floor[square] <= near) onto.colors[square] = color;
      }
    }
  }
}

/**
 * The screen: a scene, which paints itself, and whoever is in it. With `finer` dots (see remaster.js) it shows those, and
 * the old picture goes on underneath, for whoever would like it back.
 */
export class Picture {
  #canvas;
  #context;
  #images = new Map(); // one for each fineness
  #scene = new Squares();
  #frame = new Squares();
  #strokes = [];
  #painted = 0;
  #finer = null;
  #fineness = 0;

  constructor(canvas) {
    this.#canvas = canvas;
    this.#context = canvas.getContext('2d', { alpha: false });
    this.#setFineness(1);
  }

  #setFineness(fineness) {
    if (this.#fineness === fineness) return;
    this.#fineness = fineness;
    [this.#canvas.width, this.#canvas.height] = SIZE.map((side) => side * fineness);
    if (this.#images.has(fineness)) return;
    const image = this.#context.createImageData(WIDTH * fineness, HEIGHT * fineness);
    this.#images.set(fineness, { image, pixels: new Uint32Array(image.data.buffer) });
  }

  get isPainted() {
    return this.#painted >= this.#strokes.length;
  }

  get isFiner() {
    return this.#finer !== null;
  }

  /** How near the square at `x`, `y` is. What's drawn on top of the floor is nearer than the floor. */
  floorAt(x, y) {
    return this.#scene.floor[Math.round(y) * WIDTH + Math.round(x)];
  }

  /** A new scene. It's empty until `paint` has been called often enough. */
  open(strokes) {
    this.#strokes = strokes;
    this.#painted = 0;
    this.#scene = new Squares();
  }

  /** Changes what is there already: a gate that has opened. */
  repaint(strokes) {
    const isPainted = this.isPainted;
    this.open(strokes);
    if (isPainted) this.paint(Infinity);
  }

  /** The new painting of this scene, with who puts people in it; or null, for the old one. */
  setFiner(finer) {
    this.#finer = finer;
    this.#setFineness(finer ? FINER : 1);
  }

  paint(strokes) {
    const until = Math.min(this.#strokes.length, this.#painted + strokes);
    for (; this.#painted < until; this.#painted++) this.#strokes[this.#painted](this.#scene);
  }

  show(people, weather, time) {
    const { image, pixels } = this.#images.get(this.#fineness);
    if (this.#finer) {
      const { dots, floor, remaster } = this.#finer;
      pixels.set(dots);
      remaster.pose(floor, people, pixels);
      if (weather) blowFiner(weather, time, pixels);
      // The old picture was painted before your eyes. The new one comes up like the lights.
      if (!this.isPainted) {
        const light = this.#painted / this.#strokes.length;
        for (let at = 0; at < pixels.length; at++) pixels[at] = mix(0xff000000, pixels[at], light);
      }
    } else {
      this.#frame.colors.set(this.#scene.colors);
      if (this.isPainted) pose(this.#scene, people, this.#frame);
      if (weather) blow(weather, time, this.#frame.colors);
      for (let at = 0; at < pixels.length; at++) pixels[at] = RGBA[this.#frame.colors[at]];
    }
    this.#context.putImageData(image, 0, TOP * this.#fineness);
  }

  /** The line above the picture. */
  label(left, right) {
    const context = this.#context;
    if (this.#finer) return labelFiner(context, [left, right], TOP * FINER);
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, WIDTH, TOP);
    context.fillStyle = '#0000aa';
    const place = [2, WIDTH - right.length * LETTER_WIDTH - 1];
    for (const [at, words] of [left, right].entries())
      eachBlock(words.toUpperCase(), (x, y) => context.fillRect(place[at] + x, 1 + y, 1, 1));
  }
}
