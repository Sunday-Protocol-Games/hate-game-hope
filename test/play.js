// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { Game } from '../src/world/game.js';
import { world } from '../src/world/index.js';

export const newGame = (state) => new Game(world, state);

/** Sends a line, lets her get there, and gives back what happened. */
export function send(game, line) {
  game.send(line);
  game.settle();
  const events = game.takeEvents();
  const said = events
    .filter(({ name }) => name === 'say')
    .map(({ text }) => text)
    .join('\n');
  return { events, said, names: events.map(({ name }) => name) };
}

/** A game that has got as far as the beginning of `scene`, by the usual way. */
export async function gameAt(scene) {
  const { WAY } = await import('./walkthrough.js');
  const game = newGame();
  game.begin();
  game.takeEvents();
  for (const [at, ...lines] of WAY) {
    // The last time that the way comes through, so that everything before it has been done.
    if (at === scene && WAY.findLast(([one]) => one === scene)[1] === lines[0]) break;
    for (const line of lines) send(game, line);
  }
  return game;
}
