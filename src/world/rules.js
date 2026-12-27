// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { levels } from '../../content/cheats.js';
import { remarks } from '../../content/david.js';
import * as words from '../../content/general.js';
import { items } from '../../content/items.js';
import { rule } from '../engine/rules.js';

// What works anywhere. The rules of a scene come first, so any of them can be answered differently in one place.

/** The next of several, and then around again. */
export function next(game, key, list) {
  return list[(game.count(key) - 1) % list.length];
}

/** The first of several, then the second, and from then on the last. */
export function upTo(game, key, list) {
  return list[Math.min(game.count(key), list.length) - 1];
}

/** Whatever's named that's really here: a thing in the scene, in her purse, or somebody who's with her. */
function find(game, noun) {
  const thing = game.scene.things?.[noun];
  if (thing && (!thing.when || thing.when(game))) return thing;
  if (items[noun] && game.has(noun)) return items[noun];
  const person = game.world.people[noun];
  return person && person.isHere(game) ? person : null;
}

const firstOf = (game, nouns, test = () => true) =>
  nouns.map((noun) => find(game, noun)).find((one) => one && test(one));

const value = (game, part) => (typeof part === 'function' ? part(game) : part);

function lookAt(game, command) {
  if (command.nouns[0] === 'bea') return game.say(words.self);
  if (/\b(purse|bag|handbag)\b/.test(command.rest)) return game.say(words.purse);
  if (!command.rest || /^(room|here|place|scene|around)$/.test(command.rest))
    return game.say(value(game, game.scene.look));
  const found = firstOf(game, command.nouns, ({ look }) => look);
  if (found) return game.say(value(game, found.look));
  const exit = game.scene.exits?.find(({ id, look }) => look && command.nouns.includes(id));
  if (exit) return game.say(value(game, exit.look));
  return answerNothing(game, command);
}

function read(game, command) {
  const found = firstOf(game, command.nouns);
  if (!found) return answerNothing(game, command);
  if (command.nouns.some((noun) => noun === 'pageone' || noun === 'pagetwo'))
    return lookAt(game, command);
  return game.say(value(game, found.reads ?? found.look));
}

function talk(game, command) {
  const person = firstOf(game, command.nouns, ({ chat }) => chat) ?? onlyPerson(game);
  if (!person) return answerNothing(game, command);
  const chat = value(game, person.chat);
  return game.say(upTo(game, `chat ${person.name}`, chat), person.who);
}

/** "Ask about Dan" is enough, if there's one person to ask. */
function onlyPerson(game) {
  const people = Object.values(game.scene.things ?? {}).filter(
    ({ chat, when }) => chat && (!when || when(game)),
  );
  return people[0] ?? Object.values(game.world.people).find((one) => one.isHere(game)) ?? null;
}

function ask(game, command) {
  const person = firstOf(game, command.nouns, ({ topics }) => topics) ?? onlyPerson(game);
  if (!person) return answerNothing(game, command);
  const about = command.nouns.filter((noun) => find(game, noun) !== person);
  const topic = about.find((noun) => person.topics[noun]);
  if (!about.length && !topic) return talk(game, command);
  if (topic) game.set(`asked ${person.name} ${topic}`);
  return game.say(value(game, person.topics[topic] ?? person.topics.other), person.who);
}

function give(game, command) {
  const item = command.nouns.find((noun) => items[noun] && game.has(noun));
  const person = firstOf(game, command.nouns, ({ chat }) => chat);
  if (!item) return game.say(command.nouns.length ? words.notHere : words.doWhat);
  return game.say(
    person?.refuses ?? next(game, 'give', words.nothing.give),
    person?.refuses ? person.who : undefined,
  );
}

function go(game, command) {
  const exits = game.scene.exits ?? [];
  const exit = exits.find(({ id }) => command.nouns.includes(id));
  if (exit) return game.leaveBy(exit);
  if (command.text.startsWith('go back') || command.rest === 'back') {
    const back = exits.find(({ to }) => to === game.state.from);
    if (back) return game.walkTo(back.stand, () => game.leaveBy(back));
  }
  if (firstOf(game, command.nouns)) return game.say(next(game, 'over', words.over));
  return game.say(next(game, 'nowhere', words.nothing.go));
}

export function answerNothing(game, { verb, nouns, rest }) {
  const isKnown = nouns.some(
    (noun) => find(game, noun) || game.scene.exits?.some(({ id }) => id === noun),
  );
  if (!rest) return game.say(words.plain[verb] ?? words.doWhat);
  if (!isKnown) return game.say(words.notHere);
  return game.say(next(game, `no ${verb}`, words.nothing[verb] ?? words.unknown));
}

function hint(game) {
  const { hints } = game.scene;
  const list = value(game, hints) ?? value(game, game.world.hints);
  // A new difficulty starts from the gentlest hint again.
  const said = upTo(game, `hint ${game.state.scene} ${list[0].slice(0, 24)}`, list);
  return game.say(said, game.is('virgil') ? 'virgil' : undefined);
}

const has = (item) => (game) => game.has(item);

/** Straight to a level, with everything that she'd have by then. */
function cheat(game, { text }) {
  const { scene, has: purse, stamps, flags } = levels[text.match(/\d/)[0]];
  Object.assign(game.state, { has: [...purse], stamps: [...stamps] });
  for (const flag of flags) game.state.flags[flag] = true;
  game.go(scene);
}

export const rules = [
  rule('* *', cheat, { from: 'here', when: (game, { text }) => /^midway [2-9]$/.test(text) }),
  rule(
    '* *',
    (game) => {
      const { face, text } = next(game, 'david', remarks);
      game.say(text, face);
    },
    { from: 'here', when: (game, { text }) => text === 'hello david' },
  ),
  rule(
    'open/search leftovers',
    (game) => {
      game.lose('leftovers');
      game.take('lasagna');
      game.take('breadsticks');
      game.say('You undo the swan. Now you have half a lasagna, and four breadsticks in a napkin.');
    },
    { when: has('leftovers') },
  ),
  rule('eat lasagna/breadsticks/leftovers', 'It’s his half.', {
    when: (game) => ['lasagna', 'breadsticks', 'leftovers'].some((item) => game.has(item)),
  }),
  rule('call dan/phone', (game) => game.say(next(game, 'calls', words.callsDan))),
  rule('call', (game) => game.say(next(game, 'calls', words.callsDan))),
  rule(
    'open/drink/put thermos',
    'You unscrew the cup, and the steam comes up smelling of your own kitchen. You screw it back down. He’ll want it.',
    { when: has('thermos') },
  ),
  rule('open umbrella', 'You open it, indoors, underground, with your luck. You close it again.', {
    when: has('umbrella'),
  }),
  rule('drink/open soda', 'You have a sip. It’s flat, and kindly meant.', { when: has('soda') }),
  rule('look *', lookAt),
  rule('look', lookAt),
  rule('read *', read),
  rule('talk *', talk),
  rule('talk', talk),
  rule('ask *', ask),
  rule('ask', talk),
  rule('give *', give),
  rule('go *', go),
  rule('go', go),
  rule('hint', hint),
  rule('help', (game) => game.say(words.help)),
  rule('wait *', (game) => game.say(next(game, 'waits', words.plain.wait))),
  ...['inventory', 'ticket', 'save', 'restore', 'restart', 'quit', 'score', 'sound'].map((id) =>
    rule(`${id} *`, (game) => game.show(id)),
  ),
  rule('swear *', words.plain.swear),
  ...['yes', 'no', 'sleep', 'pray', 'dance', 'love', 'know', 'forgive', 'stand', 'where'].map(
    (verb) => rule(`${verb} *`, words.plain[verb]),
  ),
];
