// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { bea } from '../art/bea.js';

/** Midway Parking at night, from across the street, with everything below it showing. */
export function paint(pen) {
  pen.near(0).fade('kkb', 0, 0, 320, 90).ink('l').specks(40, 0, 0, 320, 60, 21);
  // The city, going to bed.
  for (const [x, wide, top] of [
    [0, 34, 60],
    [30, 26, 48],
    [60, 30, 66],
    [230, 30, 56],
    [262, 24, 44],
    [284, 36, 62],
  ]) {
    pen.ink('k').rect(x, top, wide, 40);
    pen.ink('Y').specks(5, x + 3, top + 4, wide - 6, 26, x + 7);
  }
  // The structure, which has a mouth.
  pen
    .ink('k')
    .rect(92, 50, 136, 44)
    .ink('ld', 7)
    .rect(94, 52, 132, 42)
    .ink('k')
    .rect(98, 57, 124, 4)
    .rect(98, 64, 124, 4);
  pen.ink('b').rect(118, 53, 84, 12).ink('Y').textMiddle('MIDWAY PARKING', 160, 55);
  pen
    .ink('k')
    .poly(120, 94, 120, 78, 132, 70, 188, 70, 200, 78, 200, 94)
    .ink('Y')
    .rect(140, 73, 8, 1)
    .rect(172, 73, 8, 1);
  pen.ink('dk', 6).rect(0, 92, 320, 6).ink('W').rect(0, 92, 320, 1);
  // Everything under the street, down to the ice.
  pen.fade('krrk', 0, 98, 320, 78);
  for (let level = 0; level < 9; level++) {
    const [y, half] = [98 + level * 8, 150 - level * 15];
    pen.ink('k').rect(160 - half, y, half * 2, 8);
    pen.fade(level > 7 ? 'cC' : level % 2 ? 'rR' : 'nr', 162 - half, y + 1, half * 2 - 4, 6);
    pen.ink('k');
    for (let x = 170 - half; x < 150 + half; x += 18) pen.rect(x, y + 1, 3, 6);
    pen.ink('Y').specks(6, 162 - half, y + 2, half * 2 - 4, 4, level + 3);
  }
  pen
    .ink('k')
    .poly(120, 94, 200, 94, 184, 106, 136, 106)
    .fadeIn('kr', 126, 96, 194, 96, 182, 105, 138, 105);
  // The name.
  pen
    .ink('k')
    .textMiddle('ABANDON HOPE', 162, 10, 4)
    .ink('r')
    .textMiddle('ABANDON HOPE', 161, 9, 4)
    .ink('Y')
    .textMiddle('ABANDON HOPE', 160, 8, 4);
  pen
    .ink('k')
    .textMiddle('ALL YE WHO PARK HERE', 161, 39, 2)
    .ink('W')
    .textMiddle('ALL YE WHO PARK HERE', 160, 38, 2);
  pen.ink('W').rect(144, 92, 32, 1).stamp(bea.back[0], 153, 66);
}

export const weather = 'rain';
export const tune = 'title';
