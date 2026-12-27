// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { opening, unknown } from '../../content/general.js';
import { items } from '../../content/items.js';
import { hints, people } from '../../content/people.js';
import { points } from '../../content/points.js';
import { scenes as pictures } from '../../content/scenes/index.js';
import { places } from './places/index.js';
import { answerNothing, next, rules } from './rules.js';
import { fromHere, topics, verbs } from './vocabulary.js';

/** A scene is a picture and its words, from content/scenes/, and what can be done there, from places/. */
const scenes = Object.fromEntries(
  Object.entries(pictures).map(([id, picture]) => {
    const { exits: stops = {}, ...place } = places[id] ?? {};
    const exits = picture.exits.map((exit) => ({ ...exit, ...stops[exit.id] }));
    return [id, { ...picture, ...place, exits }];
  }),
);

export const world = {
  scenes,
  items,
  people,
  hints,
  points,
  rules,
  verbs,
  topics,
  fromHere,
  newState: () => ({
    scene: 'street',
    from: null,
    x: scenes.street.start[0],
    y: scenes.street.start[1],
    facing: 'front',
    has: ['leftovers', 'phone'],
    stamps: [],
    flags: {},
    counts: {},
    scored: [],
    seen: ['street'],
    deaths: [],
    time: 0,
    ending: '', // how she says that the book ends
  }),
  begin(game) {
    game.say(opening);
  },
  unknown(game, command) {
    if (command.verb) answerNothing(game, command);
    // "Umbrella", by itself, is as good as looking at it.
    else if (command.nouns.length) game.send(`look at ${command.line}`);
    else game.say(next(game, 'unknown', unknown), undefined);
  },
};
