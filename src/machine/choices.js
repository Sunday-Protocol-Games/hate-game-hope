// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { isInside } from '../world/ground.js';

// What can be done without typing. Every choice is a line, as if somebody had typed it, so there's only one set of
// rules. A line that ends in "…" is only begun: the player finishes it.

const capital = (text) => text[0].toUpperCase() + text.slice(1);

export function thingsHere(game) {
  const { things = {}, exits = [] } = game.scene;
  const here = Object.entries(things)
    .filter(([, { when }]) => !when || when(game))
    .map(([id, thing]) => ({ id, ...thing }));
  const people = Object.entries(game.world.people)
    .filter(([, one]) => one.isHere(game))
    .map(([id, one]) => ({ id, ...one }));
  return { things: [...here, ...people], exits };
}

/** What's at a square of the picture. The smallest thing wins, since it's usually in front of a larger one. */
export function thingAt(game, x, y) {
  const canWalk = game.ground.canStand(x, y);
  const { things, exits } = thingsHere(game);
  const guide = game.scene.guide;
  const all = [
    ...things.map((thing) => ({
      ...thing,
      area: thing.area ?? (thing.isHere && guide ? [guide[0] - 9, guide[1] - 30, 18, 32] : null),
    })),
    // A door is what's painted, and the floor in it as well: nobody who clicks there means "and stand in the doorway".
    ...exits.flatMap((exit) =>
      [exit.picture, exit.area].map((area) => ({ ...exit, isExit: true, area })),
    ),
  ].filter(
    // What covers the whole floor (forty people with carts) mustn't be in the way of walking on it.
    ({ area, isAllOver }) => area && !(isAllOver && canWalk) && isInside(area, x, y),
  );
  return all.sort((one, other) => size(one.area) - size(other.area))[0] ?? null;
}

const size = (area) => (area.length === 4 ? area[2] * area[3] : Infinity);

/** What to call a thing in a line, so that the parser finds that very thing. */
export const plainName = ({ name }) => name.replace(/^(the|a|an|your|some) /i, '');

export function choicesFor(game, thing) {
  const name = plainName(thing);
  if (thing.isExit || thing.to)
    return [
      { label: `Go: ${thing.name}`, line: `go to ${name}` },
      { label: `Look: ${name}`, line: `look at ${name}` },
    ];
  const choices = [{ label: 'Look', line: `look at ${name}` }];
  if (thing.chat) {
    choices.push({ label: 'Talk', line: `talk to ${name}` });
    choices.push({ label: 'Ask about Dan', line: `ask ${name} about dan` });
    if (thing.topics) choices.push({ label: 'Ask about …', line: `Ask ${name} about …` });
  }
  for (const line of valueOf(thing.do, game) ?? [])
    if (!choices.some((one) => one.line === line.toLowerCase()))
      choices.push({ label: line, line });
  return choices;
}

/** What there is to say, in the few places where somebody's waiting for an answer. */
export const offersFor = (game) =>
  (valueOf(game.scene.offers, game) ?? []).map((line) => ({ label: line, line }));

const valueOf = (value, game) => (typeof value === 'function' ? value(game) : value);

/** For everything in her purse: to give it, or to use it. */
export function choicesWith(game, thing) {
  const name = plainName(thing);
  return game.state.has.map((item) => ({
    label: capital(game.world.items[item].name),
    line: thing.chat
      ? `give ${plainName(game.world.items[item])} to ${name}`
      : `use ${plainName(game.world.items[item])} on ${name}`,
  }));
}
