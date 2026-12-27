// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { rule } from '../../engine/rules.js';
import { endingOf } from './middle.js';

// Levels Six to Nine, the car, and the way out.

const says = (key) => (game) => game.say(game.scene.says[key]);
const has = (item) => (game) => game.has(item);
const not = (flag) => (game) => !game.is(flag);
const until = (flag, key = 'stopped') => ({
  stops(game) {
    if (game.is(flag)) return false;
    game.say(game.scene.says[key]);
    return true;
  },
});

export const tombs = {
  rules: [
    rule(
      'give/read/put newspaper',
      (game) => {
        game.lose('newspaper');
        game.say(game.scene.says.give);
        game.set('farinata');
        game.stamp(6);
      },
      { when: has('newspaper') },
    ),
    rule('go/climb/pet/swim fire', (game) => game.die('lava')),
    rule(
      'climb/go/sit/sleep tombs',
      'You look at the space, and the number on it, and find that it isn’t yours. That’s a relief.',
    ),
  ],
  exits: { doorway: until('farinata') },
};

export const trees = {
  rules: [
    rule(
      'take/pull/ask/talk/hit trees',
      (game, { verb, text }) => {
        if (game.has('freshener') || game.is('hung'))
          return game.say(
            'The others whisper to each other, and turn on their strings. One of them got *out*.',
          );
        const isPolite = verb === 'ask' || verb === 'talk' || /\b(please|may|sorry)\b/.test(text);
        if (game.count('pulls') === 1 && !isPolite) return game.say(game.scene.says.first);
        game.take('freshener');
        game.award('freshener');
        return game.say(game.scene.says.second);
      },
      { when: (game, { text }) => !/\b(dan|husband)\b/.test(text) },
    ),
    rule('climb trees/strings', 'They’re cardboard, and they’ve suffered enough.'),
  ],
};

export const maze = {
  rules: [
    rule(
      'give/show/put cow',
      (game) => {
        game.lose('cow');
        game.say(game.scene.says.cow);
        game.set('calm');
      },
      { when: has('cow') },
    ),
    rule('push/take/open/put/pull fob', press),
    rule('go/open/push/drive truck', says('tell'), { when: not('parked') }),
    rule('talk/ask/say minotaur+truck', says('tell'), { when: not('parked') }),
    rule('hit/pet/hug/push minotaur', (game) =>
      game.is('calm')
        ? game.say('You pat him on the arm. It’s like patting a horse. He sniffs.')
        : game.die('bull'),
    ),
  ],
  exits: {
    elevator: {
      stops(game) {
        if (game.is('parked')) return false;
        if (game.is('calm'))
          game.say(
            'He’s holding out his keys to you. You can’t just leave him there, eight feet from his own truck.',
          );
        else if (game.count('bull') === 1) game.say(game.scene.says.stopped);
        else game.die('bull');
        return true;
      },
    },
  },
};

function press(game) {
  if (game.is('parked')) return game.say('*Boop-boop*, says the truck. He never gets tired of it.');
  if (!game.is('calm')) return game.say(game.scene.says.notYet);
  game.sound('horn');
  game.say(game.scene.says.press);
  game.set('parked');
  return game.stamp(7);
}

const FLOORS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

/** He takes everybody somewhere else than where they asked. */
function ride(game, text) {
  const at = FLOORS.findIndex((word, floor) =>
    new RegExp(`\\b(${word}|${floor + 1})\\b`).test(text),
  );
  if (at < 0) return false;
  if (at === 7) game.die('geryon');
  else if (at === 6) {
    game.say(game.scene.says.seven);
    game.go('maze', [300, 112]);
  } else {
    game.say(game.scene.says.lied(FLOORS[at][0].toUpperCase() + FLOORS[at].slice(1)));
    game.award('geryon');
    game.go('office', [36, 110]);
  }
  return true;
}

export const elevator = {
  hears: (game, line) =>
    !/^\s*(hint|help|look|read|ask)\b/i.test(line) && ride(game, line.toLowerCase()),
  rules: [
    rule('push/open/say/ask buttons', says('ask')),
    rule('say *', says('ask')),
    rule(
      'hit/pull geryon',
      'He doesn’t stop smiling. Behind the mirror, something long gets ready.',
    ),
  ],
};

export const office = {
  rules: [
    rule(
      'put/give/hug/open/take freshener',
      (game) => {
        game.lose('freshener');
        game.say(game.scene.says.hang);
        game.set('hung');
        game.award('hung');
      },
      { when: has('freshener') },
    ),
    rule(
      'look/pull smell',
      (game) =>
        game.is('hung') ? game.say(game.scene.things.smell.look(game)) : game.die('smell'),
      { when: (game, { text }) => /^(smell|sniff)/.test(text) },
    ),
  ],
  exits: {
    door: {
      stops(game) {
        if (game.is('hung')) return false;
        if (game.count('smell') < 3) game.say(game.scene.says.stopped);
        else game.die('smell');
        return true;
      },
    },
  },
};

export const ditch = {
  rules: [
    rule('open/search/take/put cabinet', (game) => {
      if (game.is('cabinet')) return game.say(game.scene.things.cabinet.look(game));
      game.say(game.scene.says.cabinet);
      game.set('cabinet');
      game.take('clause');
      game.take('pageone');
      game.award('pageone');
      return game.say(game.scene.says.pageNote);
    }),
    rule(
      'take/drink/open soda',
      (game) => {
        game.take('soda');
        game.award('soda');
        game.say(game.scene.says.soda);
      },
      { when: (game) => !game.has('soda') },
    ),
    rule('untie/open/cut author', says('free')),
    rule('take notes', 'You straighten one. He’d miss it.'),
  ],
};

export const faustus = {
  rules: [
    rule('give/put clause', swap, { when: has('clause') }),
    rule('give/put pageone', 'He looks at it. “A page ONE,” he says. “I HAVE a page one!”', {
      when: (game) => game.has('pageone') && !game.has('clause'),
    }),
    // "Give the page to Faustus" can only mean the one that's his.
    rule('give faustus', swap, {
      when: (game, { text }) => game.has('clause') && /\b(page|paper|parchment)\b/.test(text),
    }),
    rule('take/pull/search faustus/pagetwo', says('need'), { when: not('faustus') }),
    rule('open/put/push contract', says('noSign'), {
      when: (game, { text }) => !/\bsign\b/.test(text),
    }),
    rule('* *', (game) => game.die('contract'), {
      when: (game, { text }) => /^(sign|write name|write my name)\b/.test(text),
    }),
  ],
  exits: { door: until('faustus') },
};

function swap(game) {
  game.lose('clause');
  game.say(game.scene.says.swap);
  game.set('faustus');
  game.take('pagetwo');
  game.stamp(8);
}

export const garden = {
  rules: [
    rule('take plants', (game) => {
      if (game.has('seedling')) return game.say(game.scene.things.plants.look(game));
      game.take('seedling');
      game.award('seedling');
      return game.say(game.scene.says.plant);
    }),
    rule('put plants', says('water')),
    rule(
      'eat plants',
      'You have one, off the vine. It’s still warm from the lamp. You’d forgotten that food could be on your side.',
    ),
    rule('swim/go/climb drop', 'You step back. “Good,” says Candide, without looking around.'),
  ],
};

export const ice = {
  rules: [
    rule('swim/drink/go holes', (game) => game.die('ice')),
    rule('swim', (game) => game.die('ice')),
    rule('knock/open/untie/hit/pet frozen', (game) => game.say(game.scene.things.frozen.chat[0])),
    rule('take cones', 'You leave them. Somebody else might come this way.'),
  ],
};

const KIND =
  /\bhow (are|is|do|'re)\b.*\b(you|he|feel|him|himself|doing|it going)\b|\bhow're you\b|\bare you (ok|okay|all right|alright|sad|well|cold|lonely)\b|\byou (ok|okay|all right|alright)\b|\bwhat('s| is) (wrong|matter)\b|\b(his|your) (day|feelings)\b|\bfeelings?\b|\bhow('s| is) (it going|things|life)\b|\bif (he|you)('s| is|'re| are) (ok|okay|all right|alright|cold|sad)\b/;

function askHim(game) {
  if (game.is('still')) return game.say('“Better,” he says. “Thank you. I keep checking.”');
  game.say(game.scene.says.ask);
  game.set('still');
  return game.stamp(9);
}

export const bottom = {
  alone: (game) => game.is('farewell'),
  hears(game, line) {
    const text = line.toLowerCase().replaceAll('’', "'");
    if (!KIND.test(text)) return false;
    askHim(game);
    return true;
  },
  rules: [
    rule('ask/talk/say feelings', askHim, { from: 'here' }),
    rule(
      'hug/pet/forgive bottom',
      (game) =>
        game.is('still')
          ? game.say(
              'You can reach about as far as his thumb. You hold on to that. He keeps it very still.',
            )
          : askHim(game),
      { from: 'here' },
    ),
    rule('hug/pet/forgive *', askHim, { from: 'here', when: not('still') }),
    rule(
      'go/open/knock/talk/sit sedan/car',
      (game) => {
        if (game.is('still')) game.leaveBy(game.scene.exits.find(({ id }) => id === 'car'));
        else pushOn(game);
      },
      { from: 'here' },
    ),
    rule('hit bottom', 'Everybody’s done that. You’d only be next.'),
    rule(
      'give thermos',
      'You pour him a cup. It’s about as much to him as a raindrop. “It’s *hot*,” he says, in wonder.',
      { when: (game, { nouns }) => game.has('thermos') && nouns.includes('bottom') },
    ),
  ],
  exits: {
    car: {
      stops(game) {
        if (!game.is('still')) return pushOn(game);
        if (!game.is('farewell')) {
          game.say(game.scene.says.farewell);
          game.set('farewell');
        }
        return false;
      },
    },
  },
};

function pushOn(game) {
  if (game.count('blown') < 2) game.say(game.scene.says.blown);
  else game.die('wings');
  return true;
}

// The car. He has to be let get to the end of it; and then whatever she does is right.

function sitDown(game) {
  if (game.is('sitting')) return game.say('You’re in. The seat’s still warm, or you are.');
  game.say(game.scene.says.sit);
  return game.set('sitting');
}

function goOn(game) {
  const { parts, last } = game.scene.says;
  if (!game.is('sitting')) return sitDown(game);
  const at = game.count('told');
  if (at <= parts.length) return game.say(parts[at - 1]);
  game.say(last(endingOf(game)));
  game.set('told');
  return game.award('listened');
}

function answer(game, kind, line) {
  const { replies, hers, after } = game.scene.says;
  game.say(kind === 'say' ? replies.say(line) : replies[kind]);
  game.say(hers);
  game.say(after);
  game.set('answered');
  game.award('answered');
}

const ANSWERS = {
  love: 'love',
  know: 'know',
  forgive: 'forgive',
  hug: 'hug',
  pet: 'hug',
  wait: 'wait',
};

export const car = {
  enter(game, isFirst) {
    if (isFirst) game.say(game.scene.says.arrive);
  },
  rules: [
    rule('sit *', sitDown),
    rule('sit', sitDown),
    rule('go/open seat', sitDown, { when: not('sitting') }),
    rule('knock *', sitDown, { when: not('sitting') }),
    rule(
      'give/open/drink/put thermos',
      (game) => {
        game.lose('thermos');
        game.set('poured');
        game.award('coffee');
        game.say(game.scene.says.thermos);
      },
      { when: has('thermos') },
    ),
    rule(
      'give/put seedling',
      (game) => {
        game.lose('seedling');
        game.set('gave plant');
        game.say(game.scene.says.seedling);
      },
      { when: has('seedling') },
    ),
    rule(
      'give soda',
      (game) => {
        game.lose('soda');
        game.say(game.scene.says.soda);
      },
      { when: has('soda') },
    ),
    rule('give/show pageone/pagetwo', (game) =>
      game.say(game.scene.says[game.has('pagetwo') ? 'pages' : 'onePage']),
    ),
    // From here on, it's what she says to him.
    ...Object.entries(ANSWERS).map(([verb, kind]) =>
      rule(
        `${verb} *`,
        (game, { text }) => answer(game, kind === 'hug' && /\bhand/.test(text) ? 'hand' : kind),
        { when: (game) => game.is('told') && !game.is('answered') },
      ),
    ),
    rule('hug/pet *', says('hand'), { when: (game) => game.is('sitting') && !game.is('told') }),
    rule('know *', says('knowEarly'), { when: (game) => game.is('sitting') && !game.is('told') }),
    rule('wait *', goOn, { when: not('told') }),
    rule(
      'talk/ask/say/yes/no/love/forgive *',
      (game) => (game.is('sitting') ? game.say(game.scene.says.shush) : sitDown(game)),
      { when: not('told') },
    ),
    rule('drive *', (game) => game.leaveBy(game.scene.exits.find(({ id }) => id === 'drive'))),
    rule(
      'talk/ask/say *',
      (game) => game.say('I’ve been thinking about that dog. Did you see that dog?', 'dan_smile'),
      { when: (game) => game.is('answered') },
    ),
    rule('hug/love/pet/forgive/know *', 'You do it again. There’s no rule about it.', {
      when: (game) => game.is('answered'),
    }),
  ],
  /** Once he's done, anything that isn't something to do is something to say. */
  hears(game, line) {
    if (!game.is('told') || game.is('answered')) return false;
    if (
      /^\s*(hint|help|save|restore|restart|quit|look|examine|x|read|inventory|i|purse|score|sound|ticket|give|pour|open|drink|go|drive|wait|hug|hold|kiss|embrace|pat|pet|take his|say nothing|love|i love you|say i love you|tell him i love|i know|forgive|i forgive|it's (ok|okay|all right)|do nothing|listen|put|show)\b/i.test(
        line.replaceAll('’', "'"),
      )
    )
      return false;
    const said = line
      .trim()
      .replace(
        /^(say|tell (him|dan)( that)?|answer|ask (him|dan)|talk to (him|dan)|reply)[:,]?\s+/i,
        '',
      )
      .replace(/^["“]|["”]$/g, '');
    const words = said[0].toUpperCase() + said.slice(1);
    answer(game, 'say', /[.!?…]$/.test(words) ? words : `${words},`);
    return true;
  },
  exits: {
    back: { stops: (game) => (game.say(game.scene.says.leave), true) },
    drive: {
      stops(game) {
        if (game.is('answered')) {
          game.say(game.world.scenes.exit.says.turn);
          return false;
        }
        game.say(game.scene.says[game.is('told') ? 'notYet2' : 'notYet']);
        return true;
      },
    },
  },
};

export const exit = {
  rules: [
    rule('put/give/push stamps', pay),
    rule('put/push/open/give machine', pay),
    rule('give/put attendant', pay),
    rule('drive *', (game) => game.leaveBy(game.scene.exits[0])),
    rule('go arm', (game) => game.leaveBy(game.scene.exits[0])),
  ],
  exits: { out: until('out') },
};

function pay(game) {
  if (game.is('out')) return game.say('It’s had it. It’s keeping it.');
  game.say(game.scene.says.paid(game.owed.toFixed(2)));
  game.sound('chime');
  game.set('out');
  return game.award('home');
}

export const stars = {
  enter(game) {
    const { end, plant, noPlant } = game.scene.says;
    game.say(end(game.is('gave plant') || game.has('seedling') ? plant : noPlant));
    game.end();
  },
};
