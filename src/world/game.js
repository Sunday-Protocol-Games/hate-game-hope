// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { parse } from '../engine/parser.js';
import { findRule } from '../engine/rules.js';
import { Ground, isInside } from './ground.js';

const SPEED = [62, 40]; // squares a second, across and down: down is farther away
const SLIDES = [0, 0.4, -0.4, 0.8, -0.8, 1.15, -1.15]; // how far a push may be turned by a wall, in radians
const AROUND = 60; // squares. She walks this much farther than you'd meant, to get around something
const FEE = { first: 14, each: 0.75, every: 15 }; // dollars, dollars, and seconds

/**
 * The whole game, without a screen. Lines go in with `send`, time goes by with `step`, and what happens comes out of
 * `takeEvents`, for the page to show, or for a test to read:
 *
 *   { name: 'say', text, who }    somebody says something, or the storyteller does if there's no `who`
 *   { name: 'scene' }             she's somewhere else
 *   { name: 'repaint' }           something in the picture has changed
 *   { name: 'die', id }           and that's that, until the page calls `goBack`
 *   { name: 'award', points }, { name: 'sound', id }, { name: 'show', id }, { name: 'end' }
 *
 * `world` has `scenes`, `verbs`, `items`, `people`, `rules`, `points`, `begin` and `unknown`: see index.js. `state` is
 * plain data, so to save a game is JSON.stringify(game.state).
 */
export class Game {
  #events = [];
  #way = [];
  #then = null;
  #around = null; // the way around what a push has run into: points, or none if there's no way
  #before = null;
  heading = null; // which way the keys are pushing her
  isWalking = false;

  constructor(world, state = world.newState()) {
    this.world = world;
    this.state = state;
    this.#lay();
  }

  get scene() {
    return this.world.scenes[this.state.scene];
  }

  begin() {
    this.world.begin(this);
    this.remember();
  }

  takeEvents() {
    const events = this.#events;
    this.#events = [];
    return events;
  }

  // What the page asks for

  /** Takes a line from the player. If she has to walk somewhere first, the rest happens when she gets there. */
  send(line) {
    const command = parse(line, { verbs: this.world.verbs, nouns: this.#nouns() });
    if (!command.text) return;
    this.halt();
    this.remember();
    if (this.scene.hears?.(this, line)) return;
    const found = findRule(this.#rules(), this, command);
    if (!found) {
      this.world.unknown(this, command);
      return;
    }
    const act = () => {
      if (typeof found.response === 'string') this.say(found.response);
      else found.response(this, command);
    };
    const spot = found.from === 'here' ? null : this.#spotFor(command);
    if (spot) this.walkTo(spot, act);
    else act();
  }

  /** She goes to `spot`, and `then` it happens. */
  walkTo(spot, then = null) {
    this.heading = null;
    this.#way = this.ground.way([this.state.x, this.state.y], spot);
    this.#then = then;
    this.isWalking = this.#way.length > 0;
    if (!this.isWalking) this.#arrive();
  }

  /** Where she's on her way to, if anywhere. */
  get goal() {
    return this.#way.at(-1) ?? null;
  }

  /** The keys: -1, 0 or 1 across, and down. */
  push(across, down) {
    this.#around = null;
    if (!across && !down) {
      if (this.heading) this.isWalking = false;
      this.heading = null;
      return;
    }
    if (!this.heading) this.remember();
    this.#way = [];
    this.#then = null;
    this.heading = [across, down];
  }

  halt() {
    this.#around = null;
    this.#way = [];
    this.#then = null;
    this.heading = null;
    this.isWalking = false;
  }

  step(seconds) {
    this.state.time += seconds;
    if (this.heading) this.#pushOn(seconds);
    else if (this.#way.length) this.#walkOn(seconds);
  }

  /** For a test, or for whoever can't wait: she's there. */
  settle() {
    for (let step = 0; step < 4000 && this.#way.length; step++) this.step(0.05);
  }

  /** What there is to undo: the state just before the last thing that was asked for. */
  remember() {
    this.#before = JSON.stringify(this.state);
  }

  goBack() {
    const { deaths } = this.state;
    this.halt();
    this.state = { ...JSON.parse(this.#before), deaths };
    this.#lay();
    this.#tell('scene');
  }

  // What a rule can do

  say(text, who) {
    if (Array.isArray(text)) for (const one of text) this.say(one, who);
    else if (text && typeof text === 'object') this.say(text.says, text.who);
    else if (text) this.#tell('say', { text, who });
  }

  is(flag) {
    return Boolean(this.state.flags[flag]);
  }

  set(flag, value = true) {
    this.state.flags[flag] = value;
    this.#lay();
    this.#tell('repaint');
  }

  /** Counts one more of something, and returns how many that makes. The first time returns 1. */
  count(key) {
    this.state.counts[key] = (this.state.counts[key] ?? 0) + 1;
    return this.state.counts[key];
  }

  has(item) {
    return this.state.has.includes(item);
  }

  take(item) {
    if (!this.has(item)) this.state.has.push(item);
    this.sound('take');
    this.#tell('repaint');
  }

  lose(item) {
    this.state.has = this.state.has.filter((one) => one !== item);
    this.#tell('repaint');
  }

  /** Once for each. */
  award(id) {
    if (this.state.scored.includes(id)) return;
    if (!(id in this.world.points)) throw new Error(`Nobody has said what ${id} is worth`);
    this.state.scored.push(id);
    this.#tell('award', { points: this.world.points[id] });
  }

  stamp(level) {
    if (this.state.stamps.includes(level)) return;
    this.state.stamps.push(level);
    this.sound('stamp');
    this.award(`stamp${level}`);
  }

  sound(id) {
    this.#tell('sound', { id });
  }

  show(id) {
    this.#tell('show', { id });
  }

  die(id) {
    this.halt();
    this.state.deaths.push(id);
    this.#tell('die', { id });
  }

  end() {
    this.halt();
    this.state.isOver = true;
    this.#tell('end');
  }

  go(scene, spot) {
    this.halt();
    this.state.from = this.state.scene;
    this.state.scene = scene;
    [this.state.x, this.state.y] = spot ?? this.scene.start;
    this.#lay();
    this.#tell('scene');
    const isFirst = !this.state.seen.includes(scene);
    if (isFirst) this.state.seen.push(scene);
    this.scene.enter?.(this, isFirst);
    this.remember();
  }

  /** Something may be in the way now, or not any longer. */
  repaint() {
    this.#lay();
    this.#tell('repaint');
  }

  get score() {
    return this.state.scored.reduce((total, id) => total + this.world.points[id], 0);
  }

  get most() {
    return Object.values(this.world.points).reduce((total, points) => total + points, 0);
  }

  get owed() {
    return FEE.first + FEE.each * Math.floor(this.state.time / FEE.every);
  }

  // Everything else

  #tell(name, more = {}) {
    this.#events.push({ name, ...more });
  }

  #lay() {
    const value = (part) => (typeof part === 'function' ? part(this) : part);
    const { floor, blocks, dangers } = this.scene;
    this.ground = new Ground({
      floor: value(floor),
      blocks: value(blocks),
      dangers: value(dangers),
    });
  }

  /** The things that can be named here, before everything that can be named anywhere. */
  #nouns() {
    const { things = {}, exits = [] } = this.scene;
    const here = Object.entries(things).filter(([, { when }]) => !when || when(this));
    return [
      ...here.map(([id, { called }]) => [id, called]),
      ...exits.map(({ id, called }) => [id, called]),
      ...Object.entries(this.world.items).map(([id, { called }]) => [id, called]),
      ...Object.entries(this.world.people).map(([id, { called }]) => [id, called]),
      ...this.world.topics,
    ];
  }

  #rules() {
    return [...(this.scene.rules ?? []), ...this.world.rules];
  }

  /** Where she has to stand for it. To look at something, or to talk, she can stay where she is. */
  #spotFor({ verb, nouns }) {
    if (this.world.fromHere.includes(verb)) return null;
    const { things = {}, exits = [] } = this.scene;
    const named = nouns.map((noun) => things[noun] ?? exits.find(({ id }) => id === noun));
    return named.find((one) => one?.stand)?.stand ?? null;
  }

  #arrive() {
    this.isWalking = false;
    const then = this.#then;
    this.#then = null;
    then?.();
  }

  #walkOn(seconds) {
    this.#follow(this.#way, seconds);
    if (!this.#way.length) this.#arrive();
  }

  /** From point to point, for as long as there's time. Those that she has passed are taken off the list. */
  #follow(points, seconds) {
    let left = seconds;
    while (left > 0 && points.length) {
      const [x, y] = [points[0][0] - this.state.x, points[0][1] - this.state.y];
      const needs = Math.hypot(x / SPEED[0], y / SPEED[1]);
      this.#face(x, y);
      if (needs <= left) {
        [this.state.x, this.state.y] = points.shift();
        left -= needs;
      } else {
        this.state.x += (x * left) / needs;
        this.state.y += (y * left) / needs;
        left = 0;
      }
    }
  }

  #pushOn(seconds) {
    if (this.#around?.length) this.#follow(this.#around, seconds);
    else this.#stepOn(seconds);
    const danger = this.ground.dangerAt(this.state.x, this.state.y);
    if (danger) {
      this.die(danger.death);
      return;
    }
    const exit = this.scene.exits?.find(
      ({ area }) => area && isInside(area, this.state.x, this.state.y),
    );
    if (!exit) return;
    this.halt();
    this.leaveBy(exit);
  }

  #stepOn(seconds) {
    const [across, down] = this.heading;
    const slower = across && down ? Math.SQRT1_2 : 1;
    this.#face(across * 1.2, down);
    const by = [across * SPEED[0] * seconds * slower, down * SPEED[1] * seconds * slower];
    const to = this.ground.canStand(this.state.x, this.state.y)
      ? this.#along(by)
      : this.ground.nearest(this.state.x, this.state.y); // something was put down where she stood
    if (to) {
      [this.state.x, this.state.y] = to;
      this.#around = null;
    } else this.#around ??= this.#wayAround();
    this.isWalking = Boolean(to) || this.#around.length > 0;
  }

  /**
   * She has walked right up against something flat, such as a ticket machine. If the floor goes on behind it, not too far
   * around, she takes that way: nobody who's holding down an arrow has meant "and stop at the ticket machine". It never
   * leads through a danger or a door.
   */
  #wayAround() {
    const [across, down] = this.heading;
    const { x, y } = this.state;
    for (let far = 6; far <= AROUND * 2; far += 6) {
      const goal = [x + across * far, y + down * far * 0.6];
      if (!this.ground.canStand(...goal) || this.ground.dangerAt(...goal)) continue;
      const points = this.ground.way([x, y], goal);
      let [long, last] = [0, [x, y]];
      for (const point of points) {
        long += Math.hypot(point[0] - last[0], point[1] - last[1]);
        last = point;
      }
      if (last[0] !== goal[0] || last[1] !== goal[1]) continue; // it's on an island
      if (long > far + AROUND) return [];
      return this.#meetsExit([[x, y], ...points]) ? [] : points;
    }
    return [];
  }

  #meetsExit(points) {
    const areas = (this.scene.exits ?? []).map(({ area }) => area).filter(Boolean);
    return points.slice(1).some(([toX, toY], at) => {
      const [x, y] = points[at];
      for (let part = 0; part <= 1; part += 0.05)
        if (areas.some((area) => isInside(area, x + (toX - x) * part, y + (toY - y) * part)))
          return true;
      return false;
    });
  }

  /**
   * Where a push takes her: straight on, or else along whatever is in the way. A wall may run at any slant, so she tries
   * a little to each side first, and then more. Null if there's only wall. She slides along a wall, and never into a danger:
   * for that, she has to be steered there.
   */
  #along([x, y]) {
    for (const turn of SLIDES) {
      const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
      // Slower the more she's turned, as anybody is who's leaning on a wall.
      const to = [
        this.state.x + (x * cos - y * sin) * cos,
        this.state.y + (x * sin + y * cos) * cos,
      ];
      if (this.ground.canStand(...to) && !(turn && this.ground.dangerAt(...to))) return to;
    }
    return null;
  }

  /** `stops` says why not, if there's a reason. */
  leaveBy(exit) {
    if (exit.stops?.(this)) {
      // A step back, or the next push would only ask again.
      if (exit.stand) [this.state.x, this.state.y] = exit.stand;
      return;
    }
    this.sound(exit.sound ?? 'steps');
    this.go(exit.to, exit.arrive);
  }

  #face(x, y) {
    if (Math.abs(x) * 0.8 >= Math.abs(y)) this.state.facing = x < 0 ? 'left' : 'right';
    else this.state.facing = y < 0 ? 'back' : 'front';
  }
}
