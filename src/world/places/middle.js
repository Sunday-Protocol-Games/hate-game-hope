// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { rule } from '../../engine/rules.js';

// Levels Two to Six: from the judge's desk to the gate that has to be opened by somebody else.

const says = (key) => (game) => game.say(game.scene.says[key]);
const has = (item) => (game) => game.has(item);
const not = (flag) => (game) => !game.is(flag);

/** An exit that says why not, until something has been done. */
const until = (flag, key = 'stopped') => ({
  stops(game) {
    if (game.is(flag)) return false;
    game.say(game.scene.says[key]);
    return true;
  },
});

export const minos = {
  rules: [
    rule('pull/push/hit/take/climb tail', says('pull'), { when: not('unwound') }),
    rule('untie/open/unwind/search tail', says('untie'), { when: not('unwound') }),
    rule('untie minos', says('untie'), { when: not('unwound') }),
    rule('pet tail', 'You pat the nearest loop. It’s shaking slightly.'),
    rule('* *', judge, {
      when: (game, { text }) =>
        !game.is('unwound') &&
        /\bjudge?\b|\bjudgement\b|\bjudgment\b|\bsentence\b/.test(text) &&
        !/^(look|examine|x|talk|speak|read)\b/.test(text),
    }),
    rule('ask minos', judge, {
      when: (game, { text }) =>
        !game.is('unwound') && /\b(himself|yourself)\b|\b(his|your) own\b/.test(text),
    }),
  ],
  exits: { doorway: until('unwound') },
};

/** Only a judge can be judged by this one: "judge yourself", "ask Minos to judge himself", and the like. */
function judge(game, { text }) {
  if (/\bvirgil\b/.test(text)) return game.say(game.scene.says.poet);
  if (/\b(me|bea|dan|myself|husband)\b/.test(text)) return game.say(game.scene.says.others);
  game.say(game.scene.says.judge);
  game.set('unwound');
  game.sound('chime');
  return game.award('minos');
}

export const wind = {
  rules: [
    rule('put/give/push/open/hit umbrella+fan', stopFan, {
      when: (game, { verb }) => game.has('umbrella') && verb !== 'open',
    }),
    rule('put umbrella', stopFan, { when: has('umbrella') }),
    rule('open umbrella', (game) => game.die('fan'), { when: has('umbrella') }),
    rule(
      'put/close/push/pull fan',
      (game, { nouns }) =>
        game.say(
          game.scene.says[
            nouns.length > 1 && nouns.some((noun) => game.has(noun)) ? 'nothing' : 'off'
          ],
        ),
      { when: not('fan') },
    ),
    rule('climb/go fan', 'You’ve got as far as the cage. It isn’t the cage that worries you.', {
      when: not('fan'),
    }),
    rule('sit/go bench', says('sitting')),
    rule('sit', says('sitting')),
  ],
  exits: { door: until('fan') },
};

function stopFan(game) {
  if (game.is('fan')) return;
  game.sound('crash');
  game.say(game.scene.says.jam);
  game.lose('umbrella');
  game.set('fan');
  game.stamp(2);
  game.take('book');
}

export const dog = {
  rules: [
    rule('give/put/eat leftovers', says('box'), { when: has('leftovers') }),
    rule('give/put lasagna', (game) => feed(game, 'lasagna', 'lasagna'), { when: has('lasagna') }),
    rule('give/put breadsticks', (game) => feed(game, 'breadsticks', 'bread'), {
      when: has('breadsticks'),
    }),
    rule('pet/hug/talk/ask/say dog', pet),
    rule('pet *', pet),
    rule('say *', pet, { when: (game, { text }) => /\bgood (boy|dog)\b/.test(text) }),
    rule('* *', pet, { when: (game, { text }) => /\bgood (boy|dog)\b/.test(text) }),
    rule('hit/go/climb/push dog', (game) =>
      game.is('good boy') ? game.say('You wouldn’t dream of it.') : game.die('dog'),
    ),
  ],
  exits: { door: { stops: (game) => blocked(game) } },
};

function feed(game, item, flag) {
  game.lose(item);
  game.say(game.scene.says[flag]);
  game.set(`fed ${flag}`);
  game.sound('take');
  if (game.is('fed lasagna') && game.is('fed bread')) game.say(game.scene.says.both);
}

function pet(game) {
  const { says: words } = game.scene;
  if (game.is('good boy')) return game.say(words.again);
  if (!game.is('fed lasagna') || !game.is('fed bread')) {
    game.sound('growl');
    return game.say(words.petEarly);
  }
  game.say(words.pet);
  game.set('good boy');
  game.sound('bark');
  return game.award('dog');
}

function blocked(game) {
  if (game.is('good boy')) return false;
  // The first time, he only says so.
  if (game.count('dog') === 1) {
    game.sound('growl');
    game.say(game.scene.says.stopped);
  } else game.die('dog');
  return true;
}

export const committee = {
  rules: [
    rule('look/read/take/open proposal', (game) => {
      game.set('read proposal');
      game.say(game.scene.things.proposal.look);
    }),
    rule('propose *', move, { from: 'here' }),
    rule('ask/talk/say/give swift/members/proposal', move, {
      from: 'here',
      when: (game, { text }) =>
        /\b(expedients?|last page|tax (the )?landlords?|absentees?)\b/.test(text) &&
        !/^(look|read)/.test(text),
    }),
    rule('say *', move, {
      from: 'here',
      when: (game, { text }) => /\b(move|motion|propose|expedients?)\b/.test(text),
    }),
    rule(
      'eat/take lunch',
      'You’ve lost your appetite. It went out by the same door as theirs came in.',
    ),
    rule('sit *', 'There’s a chair free. It has crumbs on it, and a motion pending.'),
    rule('sit', 'There’s a chair free. It has crumbs on it, and a motion pending.'),
  ],
  exits: { door: until('adjourned') },
};

function move(game, { text }) {
  const { says: words } = game.scene;
  if (game.is('adjourned')) return game.say(words.adjourned);
  if (!game.is('read proposal')) return game.say(words.nothingRead);
  if (
    !/\b(expedients?|others?|last page|list|tax\w*|landlords?|absentees?|mercy|alternatives?|amend\w*|adjourn)\b/.test(
      text,
    )
  )
    return game.say(words.eat);
  game.say(words.moved);
  game.set('adjourned');
  return game.stamp(3);
}

export const carts = {
  rules: [
    rule('search/look/open/take/push/put return', (game) => {
      if (game.is('quarter')) return game.say(game.scene.says.noQuarter);
      game.set('quarter');
      game.take('quarter');
      game.sound('coin');
      game.award('quarter');
      return game.say(game.scene.says.quarter);
    }),
    rule(
      'push/hit/open/search plutus',
      (game) =>
        game.say(
          'It says PAPE SATÀN, and something small rattles down into the coin return, and stops there.',
        ),
      { when: not('quarter') },
    ),
    rule('take/go/push/ride carts', says('cross')),
    rule('go/hit souls', says('cross')),
    rule('give/put quarter', toll, { when: has('quarter') }),
  ],
  exits: {
    door: {
      stops(game) {
        if (game.is('toll')) return false;
        if (!game.has('quarter')) {
          game.count('toll');
          game.say(game.scene.says.stuck);
        } else {
          if (game.count('toll') === 1) game.say(game.scene.says.stuck);
          toll(game);
        }
        return !game.is('toll');
      },
    },
  },
};

function toll(game) {
  game.lose('quarter');
  game.set('toll');
  game.sound('coin');
  game.say(game.scene.says.pay);
}

export const lilliput = {
  rules: [
    rule('search/open/look/take/put pocket', (game) => {
      if (game.is('spectacles')) return game.say(game.scene.says.hadSpectacles);
      game.set('spectacles');
      game.sound('take');
      return game.say(game.scene.says.spectacles);
    }),
    rule('search gulliver', (game) => game.send('search coat pocket'), { when: not('spectacles') }),
    rule('look/read/search/take/open citation', (game) => {
      if (game.is('free')) return game.say(game.scene.says.done);
      if (!game.is('spectacles')) return game.say(game.scene.things.citation.look(game));
      game.say(game.scene.says.read);
      game.set('free');
      game.stamp(4);
      return game.take('cow');
    }),
    rule('untie/hit/pull/open/take threads', says('cut'), { when: not('free') }),
    rule('untie gulliver', says('cut'), { when: not('free') }),
    rule(
      'hit/climb town',
      'You’re a guest here, and about the size of the weather. You keep your elbows in.',
    ),
  ],
};

function read(game) {
  const { says: words } = game.scene;
  if (game.is('jam')) return game.say(words.again);
  game.say(words.begin);
  game.say(words.ask);
  return game.set('reading');
}

export const jam = {
  // While they wait for the ending, whatever she types is what the Queen says.
  hears(game, line) {
    if (!game.is('reading') || game.is('jam')) return false;
    // Something to do isn't something to say; and nor is what the list of choices sends.
    if (
      /^\s*(hint|help|save|restore|restart|quit|look( at| around|$)|examine|inventory|score|sound|read|push|(talk|give|ask|use) .+|go to (back|the|down))\b/i.test(
        line,
      )
    )
      return false;
    const { says: words } = game.scene;
    game.state.ending = line
      .trim()
      .replace(/^["“']|["”']$/g, '')
      .replace(/^(say|she says|the queen says|type)[:,]?\s+/i, '');
    game.say(
      `*“${endingOf(game).replace(/\.$/, ',')}”* you say, into the microphone, as the Queen; and you let go of the button.`,
    );
    game.say(words.after);
    game.set('jam');
    game.stamp(5);
    return true;
  },
  rules: [
    rule('read/say/put/open/give book', read, { when: has('book') }),
    rule('read/say/put newspaper', says('paper'), { when: has('newspaper') }),
    rule('push/put/talk/say/ask speaker', (game) =>
      game.has('book') && game.count('button') > 1 ? read(game) : game.say(game.scene.says.button),
    ),
    rule('say *', says('button'), { when: not('jam') }),
    rule('push/drive/open/hit/climb cars', 'It isn’t the cars that won’t move.'),
    rule(
      'swim/go sulkers',
      'You’ve been in there. You know what it’s like. It’s warm, and nobody asks you anything.',
    ),
  ],
  exits: { ramp: until('jam') },
};

/** What was typed, with a full stop if it wants one. */
export function endingOf(game) {
  const { ending } = game.state;
  const text = ending ? ending[0].toUpperCase() + ending.slice(1) : 'Tell me anyway.';
  return /[.!?…]$/.test(text) ? text : `${text}.`;
}

export const dis = {
  enter(game) {
    if (game.is('dis')) game.set('angel gone');
  },
  rules: [
    rule('look/read/talk/ask/search/hit/push/take medusa', (game) => game.die('gorgon')),
    rule('close medusa', 'You’d have to look at it to find the switch.'),
    rule('push/call/talk/ask/open/put intercom', call),
    rule('call *', call, { when: (game, { text }) => /\bassist|\bhelp/.test(text) }),
    rule('take/read/search/open magazines', (game) => {
      if (game.has('newspaper') || game.is('farinata'))
        return game.say(game.scene.things.magazines.look(game));
      game.take('newspaper');
      return game.say('You take tonight’s paper. You’ll want something to read.');
    }),
    rule('knock/push/open/hit/pull gate', says('shut'), { when: not('dis') }),
    rule('go gate', (game) => game.leaveBy(game.scene.exits.find(({ id }) => id === 'gateway'))),
  ],
  exits: { gateway: until('dis', 'shut') },
};

function call(game) {
  const { says: words } = game.scene;
  if (game.is('dis')) return game.say(words.again);
  const { length } = game.state.stamps;
  if (length < 5) return game.say(words.notEnough(length));
  game.sound('ring');
  game.say(words.angel);
  game.sound('crash');
  game.set('dis');
  return game.award('angel');
}
