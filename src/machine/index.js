// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { FACES, NAMES } from '../../content/art/faces.js';
import { bea } from '../../content/art/bea.js';
import { virgil } from '../../content/art/crowd.js';
import { goodbye, hello, remarks } from '../../content/david.js';
import { deaths } from '../../content/deaths.js';
import * as title from '../../content/scenes/title.js';
import { STAMPS } from '../../content/ticket.js';
import { Picture, SIZE, TOP } from '../picture/index.js';
import { HEIGHT, Pen, WIDTH } from '../picture/pen.js';
import { Sound } from '../sound/index.js';
import { make, Windows } from '../window/index.js';
import { Game } from '../world/game.js';
import { world } from '../world/index.js';
import { choicesFor, choicesWith, offersFor, thingAt, thingsHere } from './choices.js';
import { Saves, SLOTS } from './saves.js';

const STYLE = new URL('../window/window.css', import.meta.url).href;
const LETTERS = new URL('../../content/fonts/midway.woff2', import.meta.url).href;
const PAINTS_IN = 0.9; // seconds
const STEP = 0.13; // seconds to a step
const LONGEST = 0.1; // seconds. A slow frame doesn't send her through a wall
const TOGETHER = 330; // letters. Shorter pieces of the story share a window
const ARROWS = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
};

/**
 * The whole game, for whoever has a canvas to put it on: its own page (src/page.js), or a console with other games on
 * it, which switches this on and off, and asks it to wait. Everything it adds goes away again with `stop`.
 *
 * `screen` is the canvas, and the element around it is what the windows fill. `stick` and `knob` walk, `fire` opens the
 * list of what can be done, and `second` goes to the typed line. A screen reader reads `status`.
 */
export class Machine {
  #parts;
  #layer = document.createElement('div');
  #letters = new FontFace('Midway', `url("${LETTERS}")`);
  #ending = new AbortController();
  #ready;
  #windows;
  #over;
  #line;
  #input;
  #picture;
  #sound = new Sound();
  #saves = new Saves();
  #game = null; // nothing yet: that's the title
  #events = [];
  #scene = title;
  #strokes = 0;
  #time = 0;
  #last = 0;
  #frame = 0;
  #isOn = false;
  #isHeld = false;
  #keys = new Set();
  #lines = []; // what was typed before
  #recall = 0;
  #hasSound;
  #wantsSound = true;
  #still = matchMedia('(prefers-reduced-motion: reduce)');

  constructor({ sound = true, ...parts }) {
    this.#parts = parts;
    this.#hasSound = sound;
    parts.screen.style.imageRendering = 'pixelated';
    this.#picture = new Picture(parts.screen);
    if (parts.fire) parts.fire.textContent = 'Do';
    if (parts.second) parts.second.textContent = 'Say';
    this.#addLayer();
    this.#listen();
  }

  // What the console, or the page, asks for

  async power(on) {
    if (!on) {
      this.#isOn = false;
      this.#sound.pause(true);
      cancelAnimationFrame(this.#frame);
      return;
    }
    await this.#ready;
    if (this.#ending.signal.aborted) return;
    this.#isOn = true;
    this.#sound.setOn(this.#hasSound && this.#wantsSound);
    this.#sound.pause(this.#isHeld);
    this.#showTitle();
    this.#last = performance.now();
    this.#frame = requestAnimationFrame((now) => this.#tick(now));
  }

  /** Holds everything where it is, for somebody else's menu. */
  pause(on) {
    this.#isHeld = on;
    this.#keys.clear();
    this.#game?.push(0, 0);
    this.#sound.pause(on || !this.#isOn);
  }

  setSound(on) {
    this.#hasSound = on;
    this.#sound.setOn(on && this.#wantsSound);
  }

  /** There's no old glass in front of this one. The picture is old enough. */
  setGlass() {}

  /** What Escape is for. False if there was nowhere to go, and then the press is free for whoever is asking. */
  menu() {
    if (!this.#isOn || this.#isHeld) return false;
    if (this.#windows.isOpen) return this.#windows.goBack();
    if (!this.#game) return false;
    this.#showMenu();
    return true;
  }

  stop() {
    if (this.#ending.signal.aborted) return;
    this.#isOn = false;
    this.#ending.abort();
    cancelAnimationFrame(this.#frame);
    this.#sound.stop();
    this.#layer.remove();
    document.fonts.delete(this.#letters);
    this.#parts.screen.style.imageRendering = '';
  }

  // Time

  #tick(now) {
    if (!this.#isOn) return;
    this.#frame = requestAnimationFrame((next) => this.#tick(next));
    const seconds = Math.min(LONGEST, (now - this.#last) / 1000);
    this.#last = now;
    if (this.#isHeld) return;
    this.#time += seconds;
    if (!this.#picture.isPainted)
      this.#picture.paint(
        this.#still.matches ? Infinity : Math.ceil((this.#strokes * seconds) / PAINTS_IN),
      );
    else if (!this.#windows.isOpen) this.#goOn(seconds);
    this.#show();
  }

  /** One thing that has happened at a time; and when there's nothing left to tell, she walks on. */
  #goOn(seconds) {
    if (!this.#game) return;
    if (!this.#events.length) {
      this.#game.step(seconds);
      this.#events.push(...this.#game.takeEvents());
    }
    while (this.#events.length && !this.#windows.isOpen && this.#picture.isPainted)
      this.#tell(this.#events.shift());
    this.#line.hidden = false;
  }

  #tell(event) {
    const game = this.#game;
    if (event.name === 'say') this.#say(event);
    else if (event.name === 'scene') this.#openScene();
    else if (event.name === 'repaint') {
      if (this.#scene === game.scene) this.#picture.repaint(this.#strokesOf(game.scene));
    } else if (event.name === 'sound') this.#sound.effect(event.id);
    else if (event.name === 'award') this.#sound.effect('award');
    else if (event.name === 'show') this.#showPage(event.id);
    else if (event.name === 'die') this.#showDeath(event.id);
    else if (event.name === 'end') this.#showEnd();
  }

  #say({ text, who }) {
    const texts = [text];
    let long = text.length;
    // The next thing may as well stand in the same window, if the same one says it and there's room.
    while (
      this.#events[0]?.name === 'say' &&
      this.#events[0].who === who &&
      long + this.#events[0].text.length < TOGETHER
    ) {
      long += this.#events[0].text.length;
      texts.push(this.#events.shift().text);
    }
    const name = NAMES[who];
    this.#log(name ? `${name}: ${texts.join(' ')}` : texts.join(' '));
    const on = { label: 'Go on', does: () => this.#return() };
    this.#windows.open({
      text: texts,
      name,
      face: who && (FACES[who] ?? who),
      buttons: [on],
      back: on.does,
    });
  }

  // The picture

  #strokesOf(scene) {
    const pen = new Pen();
    scene.paint(pen, this.#game);
    this.#strokes = pen.strokes.length;
    return pen.strokes;
  }

  #openScene() {
    this.#scene = this.#game.scene;
    // Where the picture is of somebody's face, the words keep off it.
    this.#over.classList.toggle('low', Boolean(this.#scene.isTall));
    this.#picture.open(this.#strokesOf(this.#scene));
    this.#sound.play(this.#scene.tune);
    this.#saves.keep(this.#game.state);
    this.#log(this.#scene.name);
  }

  #show() {
    const game = this.#game;
    const isPainted = this.#picture.isPainted;
    const time = this.#still.matches ? 0 : this.#time;
    // While there's still something to tell about the last place, she's still in it.
    const isBehind = this.#events.some(({ name }) => name === 'scene' || name === 'repaint');
    if (game && isPainted && !isBehind && this.#scene === game.scene) {
      this.#picture.show(this.#everybody(game, time), this.#weather, time);
      const { score, most, owed } = game;
      this.#picture.label(this.#scene.name, `SCORE ${score}/${most}  OWED $${owed.toFixed(2)}`);
    } else if (!game || !isPainted) {
      this.#picture.show([], isPainted ? this.#weather : null, time);
      this.#picture.label(game ? '' : 'A HUMANS & TAX EVASION ADVENTURE', '');
    }
  }

  get #weather() {
    const { weather } = this.#scene;
    return typeof weather === 'function' ? weather(this.#game) : weather;
  }

  #everybody(game, time) {
    const breath = (drawings, every = 2) => drawings[Math.floor(time / every) % drawings.length];
    const people = (game.scene.people?.(game, time) ?? []).map((one) => ({
      ...one,
      drawing: breath(one.drawings, one.every),
    }));
    const { guide, isClose } = game.scene;
    if (guide && game.world.people.virgil.isHere(game))
      people.push({
        drawing: breath(virgil, 2.3),
        x: guide[0],
        y: guide[1],
        mirrored: game.state.x > guide[0],
      });
    if (!isClose && !game.is('hidden')) {
      const { x, y, facing } = game.state;
      const side = facing === 'left' || facing === 'right' ? 'side' : facing;
      const step = game.isWalking && !this.#windows.isOpen ? Math.floor(this.#time / STEP) % 4 : 0;
      people.push({ drawing: bea[side][step], x, y, mirrored: facing === 'left' });
    }
    return people;
  }

  // What's typed, tapped and pressed

  #send(line) {
    if (!this.#game || !line.trim()) return;
    if (line.includes('…')) {
      this.#input.value = line.slice(0, line.indexOf('…'));
      this.#input.focus();
      return;
    }
    this.#log(`> ${line}`);
    this.#game.send(line);
    this.#events.push(...this.#game.takeEvents());
  }

  #sendTyped() {
    // The line's still there behind a window, and somebody may have clicked on it. What's typed is kept.
    if (this.#windows.isOpen) return this.#windows.focus();
    const line = this.#input.value;
    this.#input.value = '';
    if (!line.trim()) return this.#windows.hasJustClosed ? undefined : this.#showHere();
    this.#lines.push(line);
    this.#recall = this.#lines.length;
    return this.#send(line);
  }

  #listen() {
    const { signal } = this.#ending;
    const { screen, stick, knob, fire, second } = this.#parts;
    addEventListener('keydown', (event) => this.#hear(event), { capture: true, signal });
    // A browser won't make a sound until somebody has touched something, and any button will do.
    addEventListener('click', () => this.#sound.wake(), { capture: true, signal });
    addEventListener('keyup', (event) => this.#keys.delete(event.key) && this.#walk(), { signal });
    addEventListener(
      'blur',
      () => {
        this.#keys.clear();
        this.#walk();
      },
      { signal },
    );
    screen.addEventListener('click', (event) => this.#tap(event), { signal });
    fire?.addEventListener(
      'click',
      () => (this.#windows.isOpen ? this.#windows.focus() : this.#showHere()),
      { signal },
    );
    second?.addEventListener(
      'click',
      () => !this.#windows.isOpen && this.#game && this.#input.focus(),
      { signal },
    );
    this.#line.addEventListener(
      'submit',
      (event) => {
        event.preventDefault();
        this.#sendTyped();
      },
      { signal },
    );
    const move = (event) => {
      const box = stick.getBoundingClientRect();
      const [x, y] = [
        (event.clientX - box.left) / box.width - 0.5,
        (event.clientY - box.top) / box.height - 0.5,
      ];
      const far = Math.hypot(x, y);
      const by = Math.min(1, 0.35 / (far || 1));
      if (knob) knob.style.transform = `translate(${x * by * 100}%, ${y * by * 100}%)`;
      if (far < 0.1) this.#push(0, 0);
      else
        this.#push(
          Math.abs(x) > far * 0.38 ? Math.sign(x) : 0,
          Math.abs(y) > far * 0.38 ? Math.sign(y) : 0,
        );
    };
    const release = () => {
      if (knob) knob.style.transform = '';
      this.#push(0, 0);
    };
    stick?.addEventListener(
      'pointerdown',
      (event) => {
        stick.setPointerCapture(event.pointerId);
        move(event);
      },
      { signal },
    );
    stick?.addEventListener(
      'pointermove',
      (event) => stick.hasPointerCapture(event.pointerId) && move(event),
      { signal },
    );
    for (const name of ['pointerup', 'pointercancel'])
      stick?.addEventListener(name, release, { signal });
  }

  #push(across, down) {
    if (this.#game && !this.#windows.isOpen && !this.#isHeld) this.#game.push(across, down);
  }

  #walk() {
    let [across, down] = [0, 0];
    for (const key of this.#keys) [across, down] = [across + ARROWS[key][0], down + ARROWS[key][1]];
    this.#push(Math.sign(across), Math.sign(down));
  }

  #hear(event) {
    if (!this.#isOn || this.#isHeld || event.ctrlKey || event.metaKey || event.altKey) return;
    this.#sound.wake();
    const inside = event.composedPath();
    const isOurs =
      inside.includes(this.#layer) ||
      inside[0] === this.#parts.screen ||
      inside[0] === document.body;
    if (!isOurs) return;
    if (this.#windows.isOpen) {
      // A key that's being held to walk doesn't choose anything.
      if ((event.key === 'Enter' || event.key === ' ') && event.repeat) this.#swallow(event);
      else if (this.#windows.hear(event)) this.#swallow(event);
      else if (!inside.includes(this.#layer)) this.#windows.focus();
      return;
    }
    if (!this.#game) return;
    if (!this.#picture.isPainted && event.key === 'Enter') return this.#picture.paint(Infinity);
    if (event.key in ARROWS) {
      // Up and down also go through what was typed before, but only with something on the line.
      if (this.#input.value && inside[0] === this.#input) {
        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') this.#remember(event);
        return;
      }
      this.#swallow(event);
      if (!event.repeat) {
        this.#keys.add(event.key);
        this.#walk();
      }
      return;
    }
    if (event.key === 'F3') {
      this.#swallow(event);
      this.#input.value = this.#lines.at(-1) ?? '';
      this.#input.focus();
    } else if (
      event.key.length === 1 &&
      inside[0] !== this.#input &&
      inside[0]?.tagName !== 'BUTTON'
    )
      this.#input.focus();
  }

  #remember(event) {
    this.#swallow(event);
    this.#recall = Math.max(
      0,
      Math.min(this.#lines.length, this.#recall + (event.key === 'ArrowUp' ? -1 : 1)),
    );
    this.#input.value = this.#lines[this.#recall] ?? '';
  }

  #swallow(event) {
    event.preventDefault();
    event.stopPropagation();
  }

  #tap(event) {
    this.#sound.wake();
    if (this.#windows.isOpen || !this.#game || this.#isHeld) return;
    if (!this.#picture.isPainted) return this.#picture.paint(Infinity);
    const box = this.#parts.screen.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * SIZE[0];
    const y = ((event.clientY - box.top) / box.height) * SIZE[1] - TOP;
    if (x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT) return;
    const thing = thingAt(this.#game, x, y);
    if (thing?.isExit) return this.#send(`go to ${thing.name}`);
    if (thing) return this.#showChoices(thing);
    this.#game.halt();
    this.#game.remember();
    this.#game.walkTo([x, y]);
  }

  // Pages

  #return() {
    if (this.#game) this.#input.focus({ preventScroll: true });
  }

  #choose(title, choices, back = () => this.#return()) {
    const buttons = choices.map(({ label, line, does }) => ({
      label,
      does:
        does ??
        (() => {
          this.#return();
          this.#send(line);
        }),
    }));
    this.#windows.open({
      kind: 'choices',
      title,
      buttons: [...buttons, { label: 'Never mind', does: back }],
      back,
    });
  }

  /** Everything that can be done here, for whoever would rather choose than type. */
  #showHere() {
    if (!this.#game) return;
    this.#game.halt();
    const { things, exits } = thingsHere(this.#game);
    this.#choose(this.#scene.name, [
      ...offersFor(this.#game),
      { label: 'Look around', line: 'look around' },
      ...things.map((thing) => ({
        label: `${thing.name[0].toUpperCase()}${thing.name.slice(1)} …`,
        does: () => this.#showChoices(thing),
      })),
      ...exits.map((exit) => ({ label: `Go: ${exit.name}`, line: `go to ${exit.name}` })),
      { label: 'Your purse …', does: () => this.#showPurse() },
      { label: 'Your ticket', line: 'look at ticket' },
      { label: 'A hint', line: 'hint' },
    ]);
  }

  #showChoices(thing) {
    const game = this.#game;
    game.halt();
    const choices = choicesFor(game, thing);
    if (!thing.isExit && game.state.has.length)
      choices.push({
        label: thing.chat ? 'Give …' : 'Use …',
        does: () => this.#choose(`${thing.chat ? 'Give' : 'Use'} what?`, choicesWith(game, thing)),
      });
    this.#choose(thing.name[0].toUpperCase() + thing.name.slice(1), choices);
  }

  #showPurse() {
    const { has } = this.#game.state;
    this.#choose(
      'In your purse',
      has.map((id) => {
        const item = world.items[id];
        const name = item.name.replace(/^(the|a|an|your) /i, '');
        return {
          label: item.name[0].toUpperCase() + item.name.slice(1),
          does: () =>
            this.#choose(item.name, [
              { label: 'Look', line: `look at ${name}` },
              ...(item.do ?? []).map((line) => ({ label: line, line })),
            ]),
        };
      }),
    );
  }

  #showPage(id) {
    const pages = {
      inventory: () => this.#showPurse(),
      ticket: () => this.#showTicket(),
      save: () => this.#showSave(),
      restore: () => this.#showRestore(),
      restart: () => this.#ask('Start over, from the rain?', 'Start over', () => this.#begin()),
      quit: () =>
        this.#ask(
          'Leave Bea where she is? It’s kept, and you can carry on from here.',
          'Quit',
          () => this.#quit(),
        ),
      score: () =>
        this.#log(`${this.#game.score} of ${this.#game.most}`) ??
        this.#note(
          `You have ${this.#game.score} points of ${this.#game.most}, and you owe $${this.#game.owed.toFixed(2)}. ${this.#game.state.deaths.length ? `You’ve died ${this.#game.state.deaths.length === 1 ? 'once' : `${this.#game.state.deaths.length} times`}.` : 'You haven’t died yet.'}`,
        ),
      sound: () => this.#turnSound(),
    };
    pages[id]();
  }

  #note(text, then = () => this.#return()) {
    this.#windows.open({ text, buttons: [{ label: 'Go on', does: then }], back: then });
  }

  #ask(text, label, does, back = () => this.#return()) {
    this.#windows.open({
      text,
      buttons: [
        { label, does },
        { label: 'Never mind', does: back },
      ],
      back,
    });
  }

  #turnSound() {
    this.#wantsSound = !this.#wantsSound;
    this.#sound.setOn(this.#wantsSound && this.#hasSound);
    this.#note(
      this.#wantsSound
        ? 'The sound’s on.'
        : 'The sound’s off. The radio in the booth takes it personally.',
    );
  }

  #showTicket() {
    if (!this.#game.is('ticket'))
      return this.#note('You haven’t got one. There’s a yellow machine that would like to help.');
    const list = make('ol', { className: 'boxes' });
    for (const [at, level] of STAMPS.entries()) {
      const isStamped = this.#game.state.stamps.includes(at + 1);
      const box = make('li', {
        textContent: `${at + 1}: ${isStamped ? level : 'empty'}`,
        className: isStamped ? 'stamped' : '',
      });
      list.append(box);
    }
    const does = () => this.#return();
    return this.#windows.open({
      kind: 'ticket',
      title: 'Midway Parking: this ticket must be validated on every level',
      list,
      buttons: [{ label: 'Go on', does }],
      back: does,
    });
  }

  #showMenu() {
    const back = () => this.#return();
    this.#game.halt();
    this.#windows.open({
      kind: 'choices',
      title: 'Midway Parking: help desk',
      buttons: [
        { label: 'Carry on', does: back },
        { label: 'Save', does: () => this.#showSave() },
        { label: 'Restore', does: () => this.#showRestore() },
        { label: `Sound: ${this.#wantsSound ? 'on' : 'off'}`, does: () => this.#turnSound() },
        { label: 'How to play', does: () => this.#send('help') },
        { label: 'Restart', does: () => this.#showPage('restart') },
        { label: 'Quit', does: () => this.#showPage('quit') },
      ],
      back,
    });
  }

  #slots(does, isFull) {
    return SLOTS.map((slot) => {
      const saved = this.#saves.read(slot);
      return {
        label: saved ? `${slot}. ${saved.name}` : `${slot}. Empty`,
        note: saved ? world.scenes[saved.state.scene]?.name : '',
        isOff: isFull && !saved,
        does: () => does(slot, saved),
      };
    });
  }

  #showSave() {
    const back = () => this.#return();
    const state = JSON.parse(JSON.stringify(this.#game.state));
    const save = (slot, name) =>
      this.#note(
        this.#saves.write(slot, name.trim() || this.#scene.name, state)
          ? 'Saved. It’s kept in this browser, and nobody else can see it.'
          : 'This browser won’t keep anything, so it couldn’t be saved.',
      );
    const name = (slot, saved) =>
      this.#windows.open({
        title: 'Save the game',
        field: { label: 'What shall we call it?', value: saved?.name ?? this.#scene.name },
        buttons: [
          { label: 'Save', does: (value) => save(slot, value) },
          { label: 'Never mind', does: back },
        ],
        back,
      });
    this.#windows.open({
      kind: 'choices',
      title: 'Save the game',
      buttons: [...this.#slots(name), { label: 'Never mind', does: back }],
      back,
    });
  }

  #showRestore(back = () => this.#return()) {
    this.#windows.open({
      kind: 'choices',
      title: 'Restore a game',
      buttons: [
        ...this.#slots((_, { state }) => this.#resume(state), true),
        { label: 'Never mind', does: back },
      ],
      back,
    });
  }

  // From one game to another

  #showTitle() {
    this.#game = null;
    this.#events = [];
    this.#scene = title;
    this.#over.classList.remove('low');
    this.#line.hidden = true;
    this.#picture.open(this.#strokesOf(title));
    this.#sound.play(title.tune);
    const { kept } = this.#saves;
    const again = () => this.#showTitle();
    const buttons = [{ label: 'New game', does: () => this.#showHello(() => this.#begin()) }];
    if (kept && !kept.state.isOver)
      buttons.unshift({ label: 'Carry on', does: () => this.#resume(kept.state) });
    if (!this.#saves.isEmpty)
      buttons.push({ label: 'Restore', does: () => this.#showRestore(again) });
    this.#windows.open({ kind: 'title', title: 'Abandon Hope, All Ye Who Park Here', buttons });
  }

  #showHello(then) {
    this.#showDavid(hello.pages, hello.title, then);
  }

  #showDavid([page, ...rest], heading, then) {
    const on = () => (rest.length ? this.#showDavid(rest, heading, then) : then());
    this.#log(page.text);
    this.#windows.open({
      kind: 'david',
      title: heading,
      face: page.face,
      text: page.text.split('\n\n'),
      buttons: [{ label: rest.length ? 'Go on' : 'Thank you, David', does: on }],
      back: then,
    });
  }

  #begin() {
    this.#game = new Game(world);
    this.#start();
    this.#game.begin();
  }

  #resume(state) {
    this.#game = new Game(world, { ...world.newState(), ...JSON.parse(JSON.stringify(state)) });
    this.#start();
    this.#game.remember();
  }

  #start() {
    this.#events = [];
    this.#keys.clear();
    this.#openScene();
    this.#return();
  }

  #quit() {
    this.#saves.keep(this.#game.state);
    this.#showTitle();
  }

  /** She's put back to just before it, always. */
  #showDeath(id) {
    const game = this.#game;
    this.#events = [];
    this.#keys.clear();
    this.#sound.effect('die');
    const { title: heading, text } = deaths[id];
    const { face, text: remark } = remarks[(game.state.deaths.length * 7 + 1) % remarks.length];
    const again = () => {
      game.goBack();
      game.takeEvents();
      this.#openScene();
      this.#return();
    };
    this.#log(`${heading}. ${text} David says: ${remark}`);
    const says = make('p', { className: 'remark', textContent: `David says: “${remark}”` });
    this.#windows.open({
      kind: 'death',
      title: heading,
      face,
      text,
      list: says,
      back: again,
      buttons: [
        { label: 'Restore', note: 'a moment ago', does: again },
        { label: 'Restart', does: () => this.#begin() },
        {
          label: 'Quit',
          does: () => {
            game.goBack();
            this.#quit();
          },
        },
      ],
    });
  }

  #showEnd() {
    const game = this.#game;
    this.#saves.keep(game.state);
    const { deaths: died } = game.state;
    const ways = new Set(died).size;
    const text = [
      `You have ${game.score} points of ${game.most}, nine stamps, and a husband.`,
      `You died ${died.length === 0 ? 'not even once, which David would like to talk to you about' : `${died.length} time${died.length === 1 ? '' : 's'}, in ${ways} of ${Object.keys(deaths).length} ways`}. You owe $0.00.`,
    ];
    this.#log(text.join(' '));
    this.#windows.open({
      title: 'The end',
      text,
      buttons: [
        {
          label: 'Go on',
          does: () =>
            this.#showDavid(goodbye, 'David Singer would like to thank you', () =>
              this.#showTitle(),
            ),
        },
      ],
    });
  }

  // The layer over the picture

  #addLayer() {
    const root = this.#layer.attachShadow({ mode: 'open' });
    const style = make('link', { rel: 'stylesheet', href: STYLE });
    this.#input = make('input', {
      type: 'text',
      autocomplete: 'off',
      spellcheck: false,
      maxLength: 120,
      enterKeyHint: 'go',
    });
    this.#input.setAttribute('autocapitalize', 'none');
    this.#input.setAttribute('aria-label', 'What should Bea do?');
    const label = make('label', {}, '>', this.#input);
    const list = make('button', { type: 'button', textContent: 'Do …' });
    list.addEventListener('click', () => this.#showHere());
    this.#line = make('form', { className: 'line', hidden: true }, label, list);
    const over = make('div', { className: 'over' }, this.#line);
    this.#windows = new Windows(over);
    this.#over = over;
    const isStyled = new Promise((resolve, reject) => {
      style.onload = resolve;
      style.onerror = () => reject(new Error('The windows have lost their styles'));
    });
    document.fonts.add(this.#letters);
    this.#ready = Promise.all([
      isStyled,
      this.#letters.load().catch(() => {}),
      this.#windows.ready(),
    ]);
    this.#ready.catch(() => {}); // `power` is who tells
    root.append(style, over);
    this.#parts.screen.after(this.#layer);
  }

  #log(text) {
    const { status } = this.#parts;
    if (!status || !text) return;
    status.append(make('p', { textContent: text.replaceAll('*', '') }));
    while (status.childElementCount > 30) status.firstElementChild.remove();
  }
}
