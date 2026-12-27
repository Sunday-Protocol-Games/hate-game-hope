// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import * as limboWords from '../../../content/scenes/limbo.js';
import { rule } from '../../engine/rules.js';

// The street, and everything above the river.

const lacks = (item) => (game) => !game.has(item);

export const street = {
  rules: [
    rule(
      'take/search umbrella',
      (game) => {
        game.take('umbrella');
        game.award('umbrella');
        game.say(game.scene.says.umbrella);
      },
      { when: (game) => !game.has('umbrella') && !game.is('fan') },
    ),
    rule('open umbrella', (game) => game.say(game.scene.says.noUmbrella), {
      when: (game) => game.has('umbrella'),
    }),
    rule('take/open/buy/search newspapers', (game) => {
      if (game.is('paper')) return game.say(game.scene.says.hasPaper);
      game.set('paper');
      game.take('newspaper');
      game.award('newspaper');
      return game.say(game.scene.says.newspaper);
    }),
    rule('push/take/put/open machine', pushButton),
    rule('knock/open/talk/go restaurant/window', (game) => game.say(game.scene.says.knock)),
    rule('go/climb/push/open/drive cargate', (game) => game.die('barrier')),
    rule('open/push/knock gate', (game) => game.leaveBy(game.scene.exits[0])),
  ],
  exits: {
    gate: { stops: (game) => !game.is('ticket') && (game.say(game.scene.says.locked), true) },
  },
};

function pushButton(game) {
  if (game.is('ticket')) return game.say(game.scene.says.hasTicket);
  game.set('ticket');
  game.sound('ticket');
  game.award('ticket');
  return game.say(game.scene.says.ticket);
}

export const gate = {
  rules: [
    rule('swim/go/climb shaft', (game) => game.die('shaft')),
    rule('swim', (game) => game.die('shaft')),
  ],
};

export const woods = {
  exits: {
    ramp: {
      stops(game) {
        if (game.is('virgil')) return false;
        const { first, second, third, meet, after } = game.scene.says;
        const tries = game.count('ramp');
        if (tries < 3) game.say([first, second][tries - 1]);
        else {
          game.say(third);
          game.say(meet, 'virgil');
          game.say(after);
          game.set('virgil');
          game.award('virgil');
        }
        game.sound(tries < 3 ? 'growl' : 'chime');
        return true;
      },
    },
  },
};

export const booth = {
  rules: [
    rule(
      'take/open thermos',
      (game) => {
        game.take('thermos');
        game.award('thermos');
        game.say(game.scene.says.thermos);
      },
      { when: lacks('thermos') },
    ),
    rule('look/read/search/take tickets', (game) => {
      game.set('looked tickets');
      game.award('tickets');
      game.say(game.scene.things.tickets.look);
    }),
    rule('search/open/take lost', (game) => game.say(game.scene.things.lost.look)),
    rule('put/close/push/open/take radio', (game) => game.say(game.scene.says.radio)),
    rule('search/open counter', (game) => game.say(game.scene.things.counter.look)),
    rule('sit *', (game) => game.say(game.scene.says.sit)),
    rule('sit', (game) => game.say(game.scene.says.sit)),
  ],
};

function guess(game, { text }) {
  const { says } = limboWords;
  if (game.is('rhymed')) return game.say(says.done);
  if (/\bpark(ed|ing)?\b/.test(text)) {
    game.say(says.solved);
    game.set('rhymed');
    game.stamp(1);
    return game.take('obol');
  }
  const word = Object.keys(says.wrong).find((one) => new RegExp(`\\b${one}\\b`).test(text));
  return game.say(says.wrong[word] ?? says.other);
}

export const limbo = {
  rules: [
    rule('say *', guess, { from: 'here' }),
    rule('* poem', guess, { from: 'here', when: (game, { text }) => /\bpark\b/.test(text) }),
    rule('talk/ask/give poets', guess, {
      from: 'here',
      when: (game, { text }) => /\bpark\b/.test(text) && !game.is('rhymed'),
    }),
    rule('take coin', (game) => game.say(game.scene.says.coin), { when: lacks('obol') }),
    rule('take poem', (game) => game.say(game.scene.things.poem.look)),
    rule('push/pull/hit/open/put/take vending', (game) => {
      if (game.count('shoves') < 3) game.say(game.scene.says.push);
      else game.die('vending');
    }),
  ],
  // One word is enough of an answer, when somebody has asked for one.
  hears: (game, line) =>
    /^\W*(bark|ark|lark|shark|mark|spark|park)\W*$/i.test(line) &&
    (guess(game, { text: line.toLowerCase() }), true),
};

export const river = {
  rules: [
    rule('give/put quarter', (game) => game.say(game.scene.says.wrongCoin), {
      when: (game) => game.has('quarter') && !game.has('obol'),
    }),
    rule('give/put obol', pay, { when: (game) => game.has('obol') }),
    rule('go/sit/climb/take boat', (game) =>
      game.has('obol') || game.is('paid') ? pay(game) : game.say(game.scene.says.noCoin),
    ),
    rule('give/talk charon', pay, {
      when: (game, { text }) => game.has('obol') && /\b(pay|give)\b/.test(text),
    }),
    rule('swim *', (game) => game.die('river')),
    rule('swim', (game) => game.die('river')),
    rule('drink water', (game) => game.die('river')),
  ],
};

function pay(game) {
  if (!game.is('paid')) {
    game.lose('obol');
    game.say(game.scene.says.pay);
    game.set('paid');
    game.say(game.scene.says.cross);
  }
  game.sound('oar');
  game.go('minos');
}
