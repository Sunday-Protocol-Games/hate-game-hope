// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// Paints scenes into picture files, to look at them without playing: node tools/look.js <folder> [scene …]
// Each is a PPM file, which most picture viewers open. With --floor, it's the hidden picture of how near things are.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { bea } from '../content/art/bea.js';
import { COLORS } from '../src/picture/palette.js';
import { HEIGHT, Pen, Squares, WIDTH } from '../src/picture/pen.js';
import { pose } from '../src/picture/index.js';
import { Game } from '../src/world/game.js';
import { world } from '../src/world/index.js';
import { virgil } from '../content/art/crowd.js';

const [folder, ...asked] = process.argv.slice(2).filter((word) => !word.startsWith('--'));
const isFloor = process.argv.includes('--floor');
mkdirSync(folder, { recursive: true });

for (const [id, scene] of Object.entries(world.scenes)) {
  if (asked.length && !asked.includes(id)) continue;
  const game = new Game(world);
  game.go(id);
  const pen = new Pen();
  scene.paint(pen, game);
  const squares = new Squares();
  for (const stroke of pen.strokes) stroke(squares);
  const everybody = (scene.people?.(game, 0) ?? []).map((one) => ({
    ...one,
    drawing: one.drawings[0],
  }));
  if (!scene.isClose)
    everybody.push({ drawing: bea.front[0], x: scene.start[0], y: scene.start[1] });
  if (scene.guide) everybody.push({ drawing: virgil[0], x: scene.guide[0], y: scene.guide[1] });
  pose(squares, everybody, squares);
  const bytes = Buffer.alloc(WIDTH * HEIGHT * 3);
  for (let at = 0; at < WIDTH * HEIGHT; at++) {
    const color = isFloor
      ? [squares.floor[at], squares.floor[at], squares.floor[at]]
      : COLORS[squares.colors[at]].slice(1);
    bytes.set(color, at * 3);
  }
  writeFileSync(
    join(folder, `${id}.ppm`),
    Buffer.concat([Buffer.from(`P6 ${WIDTH} ${HEIGHT} 255\n`), bytes]),
  );
  console.log(id, pen.strokes.length, 'strokes');
}
