// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// Paints the old picture of every state that the remaster has a painting for (content/remaster/paintings.js), into
// art/remaster/old/. That's what the new ones are painted from, and laid over by tools/remaster.py. `node tools/states.js`

import { mkdirSync, writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';
import { paintings } from '../content/remaster/paintings.js';
import * as title from '../content/scenes/title.js';
import { world } from '../src/world/index.js';
import { COLORS } from '../src/picture/palette.js';
import { HEIGHT, WIDTH } from '../src/picture/pen.js';
import { paintAll } from '../src/picture/remaster.js';
import { Game } from '../src/world/game.js';

const folder = new URL('../art/remaster/old/', import.meta.url);
mkdirSync(folder, { recursive: true });

function chunk(kind, data) {
  const body = Buffer.concat([Buffer.from(kind), data]);
  const [length, sum] = [Buffer.alloc(4), Buffer.alloc(4)];
  length.writeUInt32BE(data.length);
  sum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, sum]);
}

/** A picture with a palette is a short thing to write: the size, the colors, and the squares, row by row. */
function png(squares) {
  const size = Buffer.alloc(13);
  size.writeUInt32BE(WIDTH, 0);
  size.writeUInt32BE(HEIGHT, 4);
  size.set([8, 3], 8);
  const rows = Buffer.alloc((WIDTH + 1) * HEIGHT);
  for (let y = 0; y < HEIGHT; y++)
    rows.set(squares.subarray(y * WIDTH, (y + 1) * WIDTH), y * (WIDTH + 1) + 1);
  return Buffer.concat([
    Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'),
    chunk('IHDR', size),
    chunk('PLTE', Buffer.from(COLORS.flatMap(([, ...rgb]) => rgb))),
    chunk('IDAT', deflateSync(rows)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

for (const [id, list] of Object.entries(paintings))
  for (const { file, state } of list) {
    const scene = id === 'title' ? title : world.scenes[id];
    const game =
      id === 'title' ? null : new Game(world, { ...world.newState(), scene: id, ...state });
    writeFileSync(
      new URL(file.replace('.webp', '.png'), folder),
      png(paintAll(scene, game).colors),
    );
  }
