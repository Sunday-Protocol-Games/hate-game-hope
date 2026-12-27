// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { levels } from '../content/cheats.js';
import { WAY } from './walkthrough.js';
import { newGame, send } from './play.js';

test('the whole game can be played from the rain to the stars', () => {
  const game = newGame();
  game.begin();
  game.takeEvents();
  for (const [scene, ...lines] of WAY) {
    assert.equal(game.state.scene, scene, `on the way to ${scene}: she is in ${game.state.scene}`);
    for (const line of lines) {
      const { names, said } = send(game, line);
      assert.ok(!names.includes('die'), `"${line}" in ${scene} killed her`);
      assert.ok(said || names.includes('scene'), `"${line}" in ${scene} did nothing`);
    }
  }
  assert.equal(game.state.scene, 'stars');
  assert.ok(game.state.isOver);
  assert.deepEqual([...game.state.stamps].sort(), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(
    game.score,
    game.most,
    `missing: ${Object.keys(game.world.points).filter((id) => !game.state.scored.includes(id))}`,
  );
});

test('what the Queen says comes back at the bottom', () => {
  const game = newGame();
  game.begin();
  let last = '';
  for (const [, ...lines] of WAY)
    for (const line of lines) {
      const { said } = send(game, line);
      if (said.includes('the speaker came on')) last = said;
    }
  assert.match(last, /Tell me anyway\./);
});

test('the walkthrough is right, line for line', () => {
  const text = readFileSync(new URL('../docs/WALKTHROUGH.txt', import.meta.url), 'utf8');
  const lines = [...text.matchAll(/^ +> (.+)$/gm)].map(([, line]) => line);
  assert.deepEqual(
    lines,
    WAY.flatMap(([, ...rest]) => rest),
  );
  assert.ok(text.split('\n').every((line) => line.length < 80 && /^[ -~]*$/.test(line)));
  assert.match(
    text,
    new RegExp(
      `game version ${JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version}\n`,
    ),
  );
  const { points } = newGame().world;
  assert.match(
    text,
    new RegExp(`all ${Object.values(points).reduce((one, other) => one + other)} of them`),
  );
});

test('from every level that the cheat code goes to, the rest can be played', () => {
  for (const [level, { scene }] of Object.entries(levels)) {
    const game = newGame();
    game.begin();
    send(game, `midway ${level}`);
    assert.equal(game.state.scene, scene);
    const from = WAY.findIndex(([one]) => one === scene);
    for (const [, ...lines] of WAY.slice(from)) for (const line of lines) send(game, line);
    assert.equal(game.state.scene, 'stars', `from level ${level}`);
  }
});
