// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// The new graphics: that there's a painting of everything that can be seen on the way through the game, and somebody new
// for everybody who's in it. And the walking, by keys and by clicks, which has no business getting stuck.

import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { bea } from '../content/art/bea.js';
import { BOXES } from '../content/remaster/boxes.js';
import { figures } from '../content/remaster/figures.js';
import { paintings } from '../content/remaster/paintings.js';
import { tunes } from '../content/tunes.js';
import { LENGTHS } from '../content/music/lengths.js';
import { thingAt } from '../src/machine/choices.js';
import { WIDTH, HEIGHT } from '../src/picture/pen.js';
import { changed, paintAll } from '../src/picture/remaster.js';
import { melodyOf } from '../src/sound/chords.js';
import { Game } from '../src/world/game.js';
import { world } from '../src/world/index.js';
import { gameAt, newGame, send } from './play.js';
import { WAY } from './walkthrough.js';

const { scenes } = world;
const FOLDER = new URL('../content/remaster/', import.meta.url);
const inState = (scene, state) => new Game(world, { ...world.newState(), scene, ...state });

test('every place has its paintings, and there are none that nobody asks for', () => {
  assert.deepEqual(Object.keys(paintings).sort(), [...Object.keys(scenes), 'title'].sort());
  const files = Object.values(paintings).flatMap((list) => list.map(({ file }) => file));
  for (const file of files) assert.ok(existsSync(new URL(file, FOLDER)), file);
  const there = readdirSync(FOLDER).filter((file) => /-\d+\.webp$/.test(file));
  assert.deepEqual(there.sort(), files.sort());
});

test('all that’s seen on the way through has been painted', () => {
  const known = {};
  const missing = new Set();
  const look = (game) => {
    const { scene } = game.state;
    known[scene] ??= paintings[scene].map(
      ({ state }) => paintAll(game.scene, inState(scene, state)).colors,
    );
    const now = paintAll(game.scene, game).colors;
    const marks = known[scene].map((old) => changed(old, now));
    for (let at = 0; at < now.length; at++)
      if (marks.every((mark) => mark[at])) return missing.add(scene);
  };
  const game = newGame();
  game.begin();
  look(game);
  for (const [, ...lines] of WAY)
    for (const line of lines) {
      send(game, line);
      look(game);
    }
  assert.deepEqual([...missing], []);
});

test('everybody has been drawn again, and is on the sheet', async () => {
  for (const drawings of Object.values(bea))
    for (const drawing of drawings) assert.ok(figures.has(drawing), 'Bea');
  for (const scene of Object.keys(scenes)) {
    const game = await gameAt(scene);
    for (const { drawings } of scenes[scene].people?.(game, 0) ?? [])
      for (const drawing of drawings) assert.ok(figures.has(drawing), scene);
  }
  // A lossless WebP says how big it is in the 28 bits after its mark.
  const bits = readFileSync(new URL('figures.webp', FOLDER)).readUInt32LE(21);
  const [wide, high] = [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  for (const [name, [left, top, width, height]] of Object.entries(BOXES))
    assert.ok(left + width <= wide && top + height <= high, name);
});

test('the orchestra has every tune, and is never out of step with the band of 1990', () => {
  const both = Object.entries(tunes).filter(([, { isOnlyOld }]) => !isOnlyOld);
  assert.deepEqual(Object.keys(LENGTHS).sort(), both.map(([name]) => name).sort());
  for (const [name, { lead, speed }] of both) {
    assert.ok(existsSync(new URL(`../content/music/${name}.mp3`, import.meta.url)), name);
    const times = (LENGTHS[name] * speed) / melodyOf(lead).long;
    assert.ok(Math.abs(times - Math.round(times)) < 0.001, `${name}: ${times} times through`);
  }
});

const WAYS = [-1, 0, 1].flatMap((x) => [-1, 0, 1].map((y) => [x, y])).filter(([x, y]) => x || y);

/** How far she gets in half a second of holding the arrows. */
function pushed(game, x, y, way) {
  const one = new Game(world, JSON.parse(JSON.stringify(game.state)));
  Object.assign(one.state, { x, y });
  one.push(...way);
  const scene = one.state.scene;
  for (let step = 0; step < 15; step++) one.step(1 / 30);
  if (one.state.scene !== scene || one.takeEvents().some(({ name }) => name === 'die')) return 99;
  return Math.hypot(one.state.x - x, one.state.y - y);
}

test('wherever she can stand, there’s an arrow that takes her away', async () => {
  const stuck = [];
  for (const [id, scene] of Object.entries(scenes)) {
    if (scene.isClose) continue;
    const game = await gameAt(id);
    for (let y = 2; y < HEIGHT; y += 6)
      for (let x = 2; x < WIDTH; x += 9) {
        if (!game.ground.canStand(x, y) || game.ground.dangerAt(x, y)) continue;
        if (!WAYS.some((way) => pushed(game, x, y, way) > 4)) stuck.push(`${id} ${x},${y}`);
      }
  }
  assert.deepEqual(stuck, []);
});

test('holding down an arrow doesn’t end at the ticket machine', () => {
  // On the first screen, she used to walk up to it from the left, and stop.
  const game = newGame();
  game.begin();
  game.push(1, 0);
  for (let step = 0; step < 120; step++) game.step(1 / 30);
  assert.ok(game.state.x > 205, `she got to ${game.state.x}`);
});

test('and from where she can’t, too: something may have been put down on her', () => {
  const game = newGame();
  game.begin();
  assert.ok(!game.ground.canStand(100, 20));
  assert.ok(WAYS.some((way) => pushed(game, 100, 20, way) > 4));
});

test('a click on open floor is for walking, however many people are on it', async () => {
  for (const id of ['carts', 'ice']) {
    const game = await gameAt(id);
    let [floor, taken] = [0, 0];
    for (let y = 0; y < HEIGHT; y += 4)
      for (let x = 0; x < WIDTH; x += 4) {
        if (!game.ground.canStand(x, y)) continue;
        floor++;
        if (thingAt(game, x, y)) taken++;
      }
    assert.ok(taken < floor * 0.3, `${id}: ${taken} of ${floor}`);
  }
});

test('a click anywhere on a door, or in it, goes through it', () => {
  // She used to walk into the doorway, and stand there.
  const game = newGame();
  game.begin();
  const used = new Set();
  const tryDoors = () => {
    for (const exit of game.scene.exits) {
      const id = `${game.state.scene}: ${exit.name}`;
      let doors = 0;
      for (const area of [exit.picture, exit.area].filter(Boolean)) {
        const [left, top, wide, high] = area;
        for (let y = top + 1; y < Math.min(HEIGHT, top + high); y += 3)
          for (let x = left + 1; x < Math.min(WIDTH, left + wide); x += 3) {
            const found = thingAt(game, x, y);
            assert.ok(found, `${id} is only floor at ${x}, ${y}`);
            if (found.isExit && found.id === exit.id) doors++;
          }
      }
      if (!doors) continue;
      const copy = inState(game.state.scene, structuredClone(game.state));
      send(copy, `go to ${exit.name}`);
      if (copy.state.scene === exit.to) used.add(id);
    }
  };
  tryDoors();
  for (const [, ...lines] of WAY)
    for (const line of lines) {
      send(game, line);
      tryDoors();
    }
  for (const [scene, { exits, isClose }] of Object.entries(scenes))
    for (const { name, area } of exits)
      if (area && !isClose && !(scene === 'bottom' && name === 'the car'))
        // the car is a thing as well, and says "Go"
        assert.ok(used.has(`${scene}: ${name}`), `${scene}: ${name}`);
});

test('the layer over the picture lets the clicks through', () => {
  // It didn't, once, and nobody could click on anything.
  const css = readFileSync(new URL('../src/window/window.css', import.meta.url), 'utf8');
  assert.match(css, /:host \{[^}]*pointer-events: none/);
});
