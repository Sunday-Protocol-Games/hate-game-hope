// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/** The sixteen colors that a picture may use, by number, and the letter for each in a drawing made of letters. */
export const COLORS = [
  ['k', 0x00, 0x00, 0x00], // black
  ['b', 0x00, 0x00, 0xaa], // blue
  ['g', 0x00, 0xaa, 0x00], // green
  ['c', 0x00, 0xaa, 0xaa], // cyan
  ['r', 0xaa, 0x00, 0x00], // red
  ['m', 0xaa, 0x00, 0xaa], // magenta
  ['n', 0xaa, 0x55, 0x00], // brown
  ['l', 0xaa, 0xaa, 0xaa], // light gray
  ['d', 0x55, 0x55, 0x55], // dark gray
  ['B', 0x55, 0x55, 0xff], // bright blue
  ['G', 0x55, 0xff, 0x55], // bright green
  ['C', 0x55, 0xff, 0xff], // bright cyan
  ['R', 0xff, 0x55, 0x55], // bright red
  ['M', 0xff, 0x55, 0xff], // bright magenta
  ['Y', 0xff, 0xff, 0x55], // yellow
  ['W', 0xff, 0xff, 0xff], // white
];

export const numberOf = Object.fromEntries(COLORS.map(([letter], number) => [letter, number]));

/** As a screen wants them: red in the lowest byte. */
export const RGBA = new Uint32Array(
  COLORS.map(([, r, g, b]) => (255 << 24) | (b << 16) | (g << 8) | r),
);
