// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { ditch } from '../../content/ditch.js';
import { eachBlock, LETTER_WIDTH } from './letters.js';

// What a gang of pirates put in front of a game that they'd cracked: their name, stars, and a line of boasting that
// waves as it goes by. It was drawn anew in every frame from almost nothing, and showing that off was the point of it.
// Everything here moves smoothly, and nothing in it blinks.

export const INTRO_SIZE = [320, 200];
const [WIDE, HIGH] = INTRO_SIZE;
const BIG = 4; // squares to a block of the name
const WAVE = { top: 80, high: 8, block: 2, speed: 62 }; // the boasting: where, how wavy, how large, and squares a second
const NAME_TOP = 12;
const SNAKE = 57; // how far down he goes by
// The colors run down through the name. In 1990 this took a very good programmer and a great deal of coffee.
const BARS = [
  '#5a0d2e',
  '#a3123c',
  '#e8452c',
  '#ff9a2e',
  '#ffe45c',
  '#ff9a2e',
  '#e8452c',
  '#a3123c',
];

/** A number that looks like chance, but is the same each time for the same `seed`. */
const chance = (seed) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};
const STARS = Array.from({ length: 70 }, (_, at) => ({
  x: chance(at) * WIDE,
  y: chance(at + 100) * HIGH,
  near: 1 + Math.floor(chance(at + 200) * 3),
}));

/** Draws the whole of it, as it is `time` seconds in. If it's `isStill`, the boasting stands still, and can be read. */
export function drawIntro(context, time, isStill = false) {
  context.fillStyle = '#07040f';
  context.fillRect(0, 0, WIDE, HIGH);
  for (const { x, y, near } of STARS) {
    context.fillStyle = ['#3d3560', '#7d74b0', '#e6e0ff'][near - 1];
    context.fillRect(Math.floor((x + time * near * 14) % WIDE), Math.floor(y), 1, 1);
  }

  const left = Math.floor((WIDE - (ditch.name.length * LETTER_WIDTH - 1) * BIG) / 2);
  eachBlock(ditch.name, (column, row) => {
    const [x, y] = [left + column * BIG, NAME_TOP + row * BIG];
    context.fillStyle = '#2b1030';
    context.fillRect(x + 2, y + 2, BIG, BIG);
    for (let line = 0; line < BIG; line++) {
      const bar = Math.floor((y + line) / 2 - time * 7);
      context.fillStyle = BARS[((bar % BARS.length) + BARS.length) % BARS.length];
      context.fillRect(x, y + line, BIG, 1);
    }
  });

  drawSnake(context, time);

  if (isStill) {
    context.fillStyle = '#8df0c8';
    for (const [at, line] of ditch.boast.entries()) {
      const from = Math.floor((WIDE - line.length * LETTER_WIDTH * 2) / 2);
      eachBlock(line, (x, y) => context.fillRect(from + x * 2, 74 + at * 18 + y * 2, 2, 2));
    }
    return;
  }
  // Only the letters that are on the screen: the whole line is some two thousand long.
  const { top, high, block, speed } = WAVE;
  const wide = LETTER_WIDTH * block;
  const gone = (time * speed) % (ditch.scroll.length * wide + WIDE);
  const first = Math.max(0, Math.floor((gone - WIDE) / wide));
  context.fillStyle = '#8df0c8';
  for (let at = first; at < Math.min(ditch.scroll.length, first + WIDE / wide + 2); at++) {
    const x = Math.floor(WIDE - gone + at * wide);
    const y = Math.round(top + Math.sin(x / 34 + time * 2.4) * high);
    eachBlock(ditch.scroll[at], (column, row) =>
      context.fillRect(x + column * block, y + row * block, block, block),
    );
  }
}

/** One of the gang. He was a thief until quite recently. */
function drawSnake(context, time) {
  const head = ((time * 38) % (WIDE + 220)) - 10;
  for (let at = 26; at >= 0; at--) {
    const x = head - at * 5;
    const y = SNAKE + Math.sin(x / 13) * 6;
    context.fillStyle = at % 4 < 2 ? '#3fae5a' : '#1f6e44';
    const thick = at > 20 ? 2 + (26 - at) / 2 : 6;
    context.fillRect(Math.round(x), Math.round(y - thick / 2), 6, Math.round(thick));
  }
  const y = Math.round(SNAKE + Math.sin(head / 13) * 6);
  const x = Math.round(head);
  context.fillStyle = '#5fd47c';
  context.fillRect(x + 1, y - 6, 13, 11);
  // A burglar's mask. He's had it since before.
  context.fillStyle = '#07040f';
  context.fillRect(x + 1, y - 4, 11, 4);
  context.fillStyle = '#ffffff';
  context.fillRect(x + 7, y - 3, 2, 2);
  context.fillStyle = '#e8452c';
  context.fillRect(x + 14, y + 2, 4, 1);
  context.fillRect(x + 18, y + 1, 2, 1);
  context.fillRect(x + 18, y + 3, 2, 1);
}
