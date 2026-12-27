// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { NAMES, ORDER } from '../content/art/faces.js';
import { goodbye, hello, remarks } from '../content/david.js';
import { deaths } from '../content/deaths.js';
import { STAMPS } from '../content/ticket.js';
import { tunes } from '../content/tunes.js';
import {
  choicesFor,
  choicesWith,
  offersFor,
  plainName,
  thingsHere,
} from '../src/machine/choices.js';
import { Saves } from '../src/machine/saves.js';
import { hasLetter } from '../src/picture/letters.js';
import { HEIGHT, Pen, Squares, WIDTH } from '../src/picture/pen.js';
import { chordOf, melodyOf, pitchOf } from '../src/sound/chords.js';
import { Game } from '../src/world/game.js';
import { world } from '../src/world/index.js';
import { gameAt, newGame, send } from './play.js';
import { WAY } from './walkthrough.js';

const { scenes } = world;
const copyOf = (game) => new Game(world, JSON.parse(JSON.stringify(game.state)));
const isDead = ({ names }) => names.includes('die');

/** A test that goes through everything, and tells about all that's wrong and not only the first of it. */
function every(name, run) {
  test(name, () => {
    const wrong = new Set();
    run((isRight, what) => isRight || wrong.add(what));
    assert.deepEqual([...wrong].slice(0, 60), []);
  });
}

/** Every scene as she first sees it, and again when everything in it has been done. */
const visits = [];
for (const id of Object.keys(scenes)) {
  if (id === 'stars') continue;
  const early = await gameAt(id);
  visits.push([`${id}, on arriving`, id, early]);
  const late = copyOf(await gameAt('exit'));
  late.go(id);
  late.takeEvents();
  if (id !== 'exit') visits.push([`${id}, at the end`, id, late]);
}

every('every scene can be reached, and starts where she can stand', (check) => {
  for (const [name, id, game] of visits) {
    assert.equal(game.state.scene, id, name);
    if (!game.scene.isClose) check(game.ground.canStand(...game.scene.start), `${name}: start`);
  }
});

every(
  'she can get to everything, and through every exit, without being in the way of herself',
  (check) => {
    for (const [name, , game] of visits) {
      const { things = {}, exits, isClose, guide } = game.scene;
      if (isClose) continue;
      const goals = [...Object.entries(things), ...exits.map((exit) => [exit.id, exit])].filter(
        ([, { stand }]) => stand,
      );
      for (const [id, { stand }] of goals) {
        if (name.startsWith('dog, on') && id === 'door') continue; // he's lying in front of it
        const walk = copyOf(game);
        walk.walkTo(stand);
        walk.settle();
        const far = Math.hypot(walk.state.x - stand[0], walk.state.y - stand[1]);
        check(far < 9, `${name}: ${id} is ${far.toFixed(0)} squares from where she can get`);
      }
      if (guide) check(game.ground.canStand(...guide), `${name}: Virgil stands in something`);
    }
  },
);

every('she comes out of an exit onto a floor, and not into a hole or another exit', (check) => {
  for (const [name, , game] of visits)
    for (const { id, to, arrive } of game.scene.exits) {
      if (scenes[to].isClose) continue;
      const there = copyOf(game);
      there.go(to, arrive);
      check(there.ground.canStand(...arrive), `${name}: ${id} comes out in a wall of ${to}`);
      check(!there.ground.dangerAt(...arrive), `${name}: ${id} comes out in a danger of ${to}`);
    }
});

every('the arrow keys can use every exit that a line can', (check) => {
  for (const [name, , game] of visits)
    for (const { id, area, to } of game.scene.exits) {
      if (!area || (name.startsWith('dog, on') && id === 'door')) continue;
      const [x, y] = [area[0] + area[2] / 2, area[1] + area[3] / 2];
      const inside = [];
      for (let at = area[0]; at < area[0] + area[2]; at++)
        for (let down = area[1]; down < area[1] + area[3]; down++)
          if (game.ground.canStand(at, down)) inside.push([at, down]);
      check(inside.length > 3, `${name}: nobody can walk into ${id} (${to}) near ${x}, ${y}`);
    }
});

/** To look into one of these is to do something: a coin return, a pocket, some very small print. */
const ACTS = new Set(['return', 'pocket', 'citation']);

every('everything can be looked at, by its own name', (check) => {
  for (const [name, , game] of visits) {
    const { things, exits } = thingsHere(game);
    for (const thing of [...things, ...exits]) {
      const line = `look at ${plainName(thing)}`;
      const result = send(copyOf(game), line);
      if (isDead(result)) continue;
      check(result.said.length > 5, `${name}: "${line}" says nothing`);
      const look = typeof thing.look === 'function' ? thing.look(game) : thing.look;
      const first = [look].flat()[0];
      if (first && !ACTS.has(thing.id))
        check(
          result.said.includes(first.slice(0, 30)),
          `${name}: "${line}" looks at something else: ${result.said.slice(0, 80)}`,
        );
    }
  }
});

every('every choice on the list is understood', (check) => {
  for (const [name, , game] of visits) {
    const { things, exits } = thingsHere(game);
    for (const thing of [...things, ...exits.map((exit) => ({ ...exit, isExit: true }))]) {
      const lines = [
        ...choicesFor(game, thing),
        ...(thing.isExit ? [] : choicesWith(game, thing)),
      ].map(({ line }) => line);
      for (const line of lines) {
        if (line.includes('…')) continue;
        const again = copyOf(game);
        const { events, said } = send(again, line);
        check(events.length, `${name}: "${line}" does nothing`);
        check(
          !/fewer words|plainer word|beyond you tonight/.test(said),
          `${name}: "${line}" isn't understood`,
        );
      }
    }
  }
});

every('the whole game can be finished by choosing, without a letter typed', (check) => {
  // Everything that matters. What has been counted, or said twice, doesn't.
  const key = ({ scene, has, stamps, scored, flags }) =>
    JSON.stringify([scene, has, stamps, scored, flags]);
  const game = newGame();
  game.begin();
  game.takeEvents();
  for (const [scene, ...lines] of WAY)
    for (const line of lines) {
      const { things, exits } = thingsHere(game);
      const all = [
        ...offersFor(game),
        ...things.flatMap((thing) => [...choicesFor(game, thing), ...choicesWith(game, thing)]),
        ...exits.flatMap((exit) => choicesFor(game, { ...exit, isExit: true })),
        ...game.state.has.flatMap((item) =>
          (world.items[item].do ?? []).map((one) => ({ line: one })),
        ),
      ];
      const after = (one) => {
        const again = copyOf(game);
        send(again, one);
        return key(again.state);
      };
      const wanted = after(line);
      check(
        all.some((one) => !one.line.includes('…') && after(one.line) === wanted),
        `${scene}: nothing to choose does "${line}"`,
      );
      send(game, line);
    }
  assert.equal(game.state.scene, 'stars');
});

every('any verb with any thing gets a real answer', (check) => {
  const words =
    'take open close push pull put give read eat drink hit climb untie search talk ask say pet hug sit go swim drive judge propose knock call wait love wear smell throw'.split(
      ' ',
    );
  for (const [name, , game] of visits) {
    const nouns = [
      ...thingsHere(game).things.map(plainName),
      ...game.state.has.map((item) => plainName(world.items[item])),
      'dan',
      'me',
      'virgil',
      'zebra',
      '',
    ];
    for (const verb of words)
      for (const noun of nouns) {
        const again = copyOf(game);
        const { events, said } = send(again, `${verb} ${noun}`);
        check(events.length, `${name}: "${verb} ${noun}" does nothing`);
        check(!/undefined|\[object|null|NaN/.test(said), `${name}: "${verb} ${noun}" says ${said}`);
      }
  }
});

every('people can be asked about everything that they have an answer to', (check) => {
  for (const [name, , game] of visits)
    for (const person of thingsHere(game).things.filter(({ topics }) => topics))
      for (const [topic, answer] of Object.entries(person.topics)) {
        check(
          topic === 'other' ||
            [
              ...world.topics,
              ...Object.entries(world.items),
              ...Object.entries(game.scene.things ?? {}),
              ...Object.entries(world.people),
            ].some(([id]) => id === topic),
          `${name}: nobody can say "${topic}" to ${person.name}`,
        );
        const text = typeof answer === 'function' ? answer(game) : answer;
        check(text === null || text.length > 5, `${name}: ${person.name} on ${topic}`);
      }
});

every('there are hints everywhere, and they end with what to do', (check) => {
  for (const [name, , game] of visits) {
    const { hints } = game.scene;
    const list = typeof hints === 'function' ? hints(game) : hints;
    check(list?.length >= 1, `${name} has no hints`);
    assert.match(list.at(-1), /[A-Z]{2,}/, `${name}: the last hint isn't plain enough`);
  }
});

every(
  'every scene can be painted, before and after, and has a name, a look and a tune',
  (check) => {
    for (const [name, , game] of visits) {
      const { scene } = game;
      const pen = new Pen();
      scene.paint(pen, game);
      const squares = new Squares();
      for (const stroke of pen.strokes) stroke(squares);
      assert.equal(squares.colors.length, WIDTH * HEIGHT);
      check(
        squares.colors.every((color) => color < 16),
        name,
      );
      check(scene.name && scene.look && scene.tune in tunes, name);
      for (const letter of scene.name.toUpperCase()) check(hasLetter(letter), `${name}: ${letter}`);
      for (const { drawings, x } of scene.people?.(game, 7.3) ?? [])
        check(drawings.every(({ rows }) => rows.length) && Number.isFinite(x), name);
    }
  },
);

every('every death is written, can happen, and gives everything back', (check) => {
  const found = new Set();
  const ways = {
    street: ['climb the barrier'],
    gate: ['jump in the hole'],
    limbo: ['push vending machine', 'push vending machine', 'push vending machine'],
    river: ['swim'],
    wind: ['open umbrella'],
    dog: ['kick dog'],
    dis: ['look at the monitor'],
    tombs: ['go to the fire'],
    maze: ['hit minotaur'],
    elevator: ['say eight'],
    office: ['smell the smell'],
    faustus: ['sign contract'],
    ice: ['swim'],
  };
  for (const [name, id, game] of visits.filter(([name]) => name.endsWith('arriving'))) {
    for (const line of ways[id] ?? []) {
      const before = JSON.stringify({ ...game.state, deaths: 0, time: 0, counts: 0 });
      const { events } = send(game, line);
      const death = events.find((event) => event.name === 'die');
      if (!death) continue;
      found.add(death.id);
      game.goBack();
      assert.equal(
        JSON.stringify({ ...game.state, deaths: 0, time: 0, counts: 0 }),
        before,
        `${name}: something is lost by dying`,
      );
    }
    for (const { death } of game.ground.dangers) found.add(death);
  }
  assert.deepEqual([...found].sort(), Object.keys(deaths).sort());
  for (const { title, text } of Object.values(deaths)) check(title && text.length > 40);
});

every('a way that she finds by herself never goes through a danger', (check) => {
  for (const [name, , game] of visits) {
    if (!game.ground.dangers.length) continue;
    for (let x = 6; x < WIDTH; x += 23)
      for (let y = 100; y < HEIGHT; y += 11) {
        const walk = copyOf(game);
        walk.walkTo([x, y]);
        for (let step = 0; step < 900 && walk.isWalking; step++) {
          walk.step(0.05);
          check(!walk.ground.dangerAt(walk.state.x, walk.state.y), `${name}: to ${x}, ${y}`);
        }
      }
  }
});

every('a saved game is the same game', (check) => {
  const kept = new Map();
  const storage = {
    getItem: (key) => kept.get(key) ?? null,
    setItem: (key, value) => kept.set(key, value),
  };
  const game = visits.find(([, id]) => id === 'jam')[2];
  new Saves(storage).write('1', 'Before the book', game.state);
  assert.deepEqual(new Saves(storage).read('1').state, JSON.parse(JSON.stringify(game.state)));
  const broken = {
    getItem: () => '{',
    setItem() {
      throw new Error('full');
    },
  };
  assert.equal(new Saves(broken).keep(game.state), false);
});

every('the tunes are in time, and in tune', (check) => {
  for (const [name, { lead, chords, bar = 8 }] of Object.entries(tunes)) {
    const { long, notes } = melodyOf(lead);
    assert.equal(long % bar, 0, `${name} is ${long} steps, in bars of ${bar}`);
    assert.equal(
      (long / bar) % chords.length,
      0,
      `${name} has ${chords.length} chords for ${long / bar} bars`,
    );
    for (const { note } of notes)
      check(pitchOf(note) > 100 && pitchOf(note) < 2000, `${name}: ${note}`);
    for (const chord of chords)
      check(
        chordOf(chord).notes.every((pitch) => pitch > 100),
        `${name}: ${chord}`,
      );
  }
});

every('everybody who speaks has a face, and nine levels have a stamp', (check) => {
  assert.equal(STAMPS.length, 9);
  assert.equal(new Set(ORDER).size, 24);
  for (const { face } of [...hello.pages, ...goodbye, ...remarks])
    check(ORDER.includes(face), face);
  for (const file of Object.keys(scenes)) {
    const text = readFileSync(new URL(`../content/scenes/${file}.js`, import.meta.url), 'utf8');
    for (const [, who] of text.matchAll(/who: '(\w+)'/g)) check(who in NAMES, `${file}: ${who}`);
  }
});

every('the letters that are used can all be drawn', (check) => {
  const drawn = new Set([
    ...readFileSync(new URL('../art/letters.txt', import.meta.url), 'utf8')
      .split('\n')
      .slice(1)
      .map((line) => line[0])
      .join(''),
    ...'\n ',
  ]);
  const files = [
    ...Object.keys(scenes).map((id) => `scenes/${id}`),
    'general',
    'items',
    'people',
    'david',
    'deaths',
    'ticket',
  ];
  const missing = new Set();
  for (const file of files) {
    const text = readFileSync(new URL(`../content/${file}.js`, import.meta.url), 'utf8');
    for (const letter of text)
      if (letter.charCodeAt(0) > 126 && !drawn.has(letter) && !hasLetter(letter))
        missing.add(letter);
  }
  assert.deepEqual([...missing], []);
});

every('nobody has a real game, or a trademark, in mind', (check) => {
  for (const id of Object.keys(scenes)) {
    const text = readFileSync(new URL(`../content/scenes/${id}.js`, import.meta.url), 'utf8');
    check(!/®/.test(text), id);
  }
  check(newGame().most > 100);
});
