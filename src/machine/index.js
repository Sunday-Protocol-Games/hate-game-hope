// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { FACES, NAMES } from '../../content/art/faces.js';
import { bea } from '../../content/art/bea.js';
import { virgil } from '../../content/art/crowd.js';
import { goodbye, hello, remarks } from '../../content/david.js';
import { deaths } from '../../content/deaths.js';
import { ditch } from '../../content/ditch.js';
import { attendant } from '../../content/permits.js';
import { paintings } from '../../content/remaster/paintings.js';
import { figures } from '../../content/remaster/figures.js';
import * as title from '../../content/scenes/title.js';
import { STAMPS } from '../../content/ticket.js';
import { drawIntro, INTRO_SIZE } from '../picture/intro.js';
import { Picture, SIZE, TOP } from '../picture/index.js';
import { HEIGHT, Pen, WIDTH } from '../picture/pen.js';
import { paintAll, Remaster } from '../picture/remaster.js';
import { drawing } from '../picture/sprites.js';
import { Sound } from '../sound/index.js';
import { make, Windows } from '../window/index.js';
import { Game } from '../world/game.js';
import { world } from '../world/index.js';
import { choicesFor, choicesWith, offersFor, thingAt, thingsHere } from './choices.js';
import { answer, askFor, question } from './permit.js';
import { Saves, SLOTS } from './saves.js';

const STYLE = new URL('../window/window.css', import.meta.url).href;
const LETTERS = new URL('../../content/fonts/midway.woff2', import.meta.url).href;
const REMASTER = new URL('../../content/remaster/', import.meta.url);
const LOOK = 'abandon-hope-look'; // where the browser keeps which graphics are wanted
const PAINTS_IN = { old: 0.9, new: 0.35 }; // seconds
// Where she's been sent to, by a click. It stays until she's there.
const MARK = drawing('WWW.WWW\nW.....W\nWWW.WWW');
const STEP = 0.13; // seconds to a step
const LONGEST = 0.1; // seconds. A slow frame doesn't send her through a wall
const RESTS = 0.5; // seconds. In a new place, a key that's still held waits this long before it walks on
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
  #remaster = new Remaster({ scenes: paintings, figures, folder: REMASTER });
  #look = 'new';
  #toggles; // one on the line, and one on the title
  #tag;
  #sound = new Sound();
  #saves = new Saves();
  #game = null; // nothing yet: that's the title
  #intro = null; // the pirates', while it's showing
  #events = [];
  #scene = title;
  #strokes = 0;
  #time = 0;
  #last = 0;
  #frame = 0;
  #isOn = false;
  #isHeld = false;
  #keys = new Set(); // the arrows that are down
  #rests = 0;
  #lines = []; // what was typed before
  #recall = 0;
  #hasSound;
  #wantsSound = true;
  #thumbs = matchMedia('(pointer: coarse)');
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
        this.#still.matches
          ? Infinity
          : Math.ceil((this.#strokes * seconds) / PAINTS_IN[this.#picture.isFiner ? 'new' : 'old']),
      );
    else if (!this.#windows.isOpen) this.#goOn(seconds);
    this.#show();
  }

  /** One thing that has happened at a time; and when there's nothing left to tell, she walks on. */
  #goOn(seconds) {
    if (!this.#game) return;
    if (!this.#events.length) {
      // The keys are asked every time, and not only when one goes down or up: a window may have come and gone since.
      this.#rests -= seconds;
      if (this.#rests <= 0 && this.#keys.size) this.#walk();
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
      if (this.#scene === game.scene) {
        this.#picture.repaint(this.#strokesOf(game.scene));
        this.#refine();
      }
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
    this.#openWindow({
      text: texts,
      name,
      face: who && (FACES[who] ?? who),
      buttons: [on],
      back: on.does,
    });
  }

  /** Opens a window. Whatever she was doing with the keys, she stands still behind it. */
  #openWindow(window) {
    this.#tag.hidden = true;
    this.#game?.push(0, 0);
    this.#windows.open(window);
  }

  // The picture

  #strokesOf(scene) {
    const pen = new Pen();
    scene.paint(pen, this.#game);
    this.#strokes = pen.strokes.length;
    return pen.strokes;
  }

  /** Which of the scenes this is, by name. */
  get #place() {
    return this.#scene === title ? 'title' : this.#game.state.scene;
  }

  /** Shows the new painting of this place, if it's wanted and it has come; and asks for the ones next door. */
  #refine() {
    if (this.#look === 'old') return this.#picture.setFiner(null);
    const [place, scene] = [this.#place, this.#scene];
    if (!this.#remaster.has(place)) {
      this.#picture.setFiner(null);
      this.#remaster.fetch(place).then(() => {
        if (this.#scene === scene && this.#remaster.has(place)) this.#refine();
      });
      return;
    }
    const now = paintAll(scene, this.#game);
    const asItWas = (state) => new Game(world, { ...world.newState(), scene: place, ...state });
    this.#picture.setFiner({
      dots: this.#remaster.compose(place, scene, now, scene === title ? () => null : asItWas),
      floor: now.floor,
      remaster: this.#remaster,
    });
    for (const { to } of scene.exits ?? [{ to: 'street' }]) this.#remaster.fetch(to);
  }

  /** The new graphics and the orchestra, or everything as it was in 1990. */
  #setLook(look) {
    this.#look = look;
    try {
      localStorage.setItem(LOOK, look);
    } catch {
      // Then it's forgotten, and nobody's hurt.
    }
    this.#dress();
    this.#refine();
  }

  #dress() {
    const isNew = this.#look === 'new';
    this.#over.classList.toggle('new', isNew);
    this.#windows.setLook(this.#look);
    void this.#sound.setOrchestra(isNew);
    for (const toggle of this.#toggles) {
      toggle.textContent = isNew ? '1990' : 'New';
      toggle.setAttribute(
        'aria-label',
        isNew
          ? 'The original version, from 1990: graphics and music'
          : 'The new version: graphics and music',
      );
      toggle.title = `${isNew ? 'The original, from 1990' : 'The new version'} (F8)`;
    }
  }

  #openScene() {
    this.#scene = this.#game.scene;
    this.#rests = RESTS;
    // Where the picture is of somebody's face, the words keep off it.
    this.#over.classList.toggle('low', Boolean(this.#scene.isTall));
    this.#tag.hidden = true;
    this.#picture.open(this.#strokesOf(this.#scene));
    this.#refine();
    this.#sound.play(this.#scene.tune);
    this.#saves.keep(this.#game.state);
    this.#log(this.#scene.name);
  }

  #show() {
    if (this.#intro) return this.#playIntro();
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
    if (game.goal && !this.#windows.isOpen)
      people.push({ drawing: MARK, x: game.goal[0], y: game.goal[1] + 1 });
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
    screen.addEventListener('pointermove', (event) => this.#point(event), { signal });
    screen.addEventListener('pointerleave', () => (this.#tag.hidden = true), { signal });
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
    if (!this.#game || this.#windows.isOpen || this.#isHeld || this.#scene.isClose) return;
    const [x, y] = this.#game.heading ?? [0, 0];
    if (x !== across || y !== down) this.#game.push(across, down);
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
    // An arrow is for walking wherever the keyboard is, if it was only left on a button; but a list or a line of text
    // that isn't ours has a use for it.
    const isLeft = event.key in ARROWS && inside[0].matches?.('button, a');
    if (!isOurs && !isLeft) return;
    if (event.key === 'F8') {
      this.#swallow(event);
      if (!event.repeat) this.#setLook(this.#look === 'new' ? 'old' : 'new');
      return;
    }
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
      // The arrows walk, whatever's on the line. With Shift, they're for the line: along it, and through what was typed before.
      if (event.shiftKey && inside[0] === this.#input) {
        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') this.#remember(event);
        return;
      }
      this.#swallow(event);
      // In a picture of somebody's face there's nowhere to walk to, so an arrow asks what can be done instead.
      if (this.#scene.isClose) {
        if (!event.repeat && this.#picture.isPainted && !this.#events.length) this.#showHere();
        return;
      }
      this.#keys.add(event.key);
      if (this.#rests <= 0) this.#walk();
      else if (!event.repeat) this.#rests = 0; // pressed anew: she needn't wait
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

  /** Which square of the picture that is, or null if it's outside of it. */
  #squareAt(event) {
    const box = this.#parts.screen.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * SIZE[0];
    const y = ((event.clientY - box.top) / box.height) * SIZE[1] - TOP;
    return x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT ? null : [x, y];
  }

  /** What the mouse is over says what it is. A finger isn't over anything until it has tapped it. */
  #point(event) {
    const { screen } = this.#parts;
    const isReady = this.#game && !this.#windows.isOpen && !this.#isHeld && this.#picture.isPainted;
    const at = isReady && event.pointerType !== 'touch' ? this.#squareAt(event) : null;
    const thing = at && thingAt(this.#game, ...at);
    this.#tag.hidden = !thing;
    const canWalk = at && !this.#scene.isClose && this.#game.ground.canStand(...at);
    screen.style.cursor = thing ? 'pointer' : canWalk ? 'crosshair' : '';
    if (!thing) return;
    this.#tag.textContent = thing.isExit ? `Go: ${thing.name}` : thing.name;
    const box = screen.getBoundingClientRect();
    const [x, y] = [event.clientX - box.left, event.clientY - box.top];
    this.#tag.classList.toggle('left', x > box.width * 0.6);
    this.#tag.style.left = `${x}px`;
    this.#tag.style.top = `${y}px`;
  }

  #tap(event) {
    this.#sound.wake();
    if (this.#windows.isOpen || !this.#game || this.#isHeld) return;
    if (!this.#picture.isPainted) return this.#picture.paint(Infinity);
    this.#tag.hidden = true;
    const at = this.#squareAt(event);
    if (!at) return;
    const thing = thingAt(this.#game, ...at);
    if (thing?.isExit) return this.#send(`go to ${thing.name}`);
    if (thing) return this.#showChoices(thing);
    if (this.#scene.isClose) return this.#showHere();
    this.#game.halt();
    this.#game.remember();
    this.#game.walkTo(at);
  }

  // Pages

  /** Back to the line; but on a phone, that would open its keyboard over the picture every time. */
  #return() {
    if (!this.#game) return;
    if (this.#thumbs.matches) this.#over.focus({ preventScroll: true });
    else this.#input.focus({ preventScroll: true });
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
    this.#openWindow({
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
    this.#openWindow({ text, buttons: [{ label: 'Go on', does: then }], back: then });
  }

  #ask(text, label, does, back = () => this.#return()) {
    this.#openWindow({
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
    return this.#openWindow({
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
    this.#openWindow({
      kind: 'choices',
      title: 'Midway Parking: help desk',
      buttons: [
        { label: 'Carry on', does: back },
        { label: 'Save', does: () => this.#showSave() },
        { label: 'Restore', does: () => this.#showRestore() },
        { label: `Sound: ${this.#wantsSound ? 'on' : 'off'}`, does: () => this.#turnSound() },
        {
          label: `Version: ${this.#look === 'new' ? 'new' : '1990'}`,
          does: () => {
            this.#setLook(this.#look === 'new' ? 'old' : 'new');
            this.#showMenu();
          },
        },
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
      this.#openWindow({
        title: 'Save the game',
        field: { label: 'What shall we call it?', value: saved?.name ?? this.#scene.name },
        buttons: [
          { label: 'Save', does: (value) => save(slot, value) },
          { label: 'Never mind', does: back },
        ],
        back,
      });
    this.#openWindow({
      kind: 'choices',
      title: 'Save the game',
      buttons: [...this.#slots(name), { label: 'Never mind', does: back }],
      back,
    });
  }

  #showRestore(back = () => this.#return()) {
    this.#openWindow({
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
    this.#closeIntro();
    this.#game = null;
    this.#events = [];
    this.#scene = title;
    this.#over.classList.remove('low');
    this.#line.hidden = true;
    this.#picture.open(this.#strokesOf(title));
    this.#refine();
    this.#sound.play(title.tune);
    const { kept } = this.#saves;
    const again = () => this.#showTitle();
    const buttons = [{ label: 'New game', does: () => this.#askPermit() }];
    if (kept && !kept.state.isOver)
      buttons.unshift({ label: 'Carry on', does: () => this.#resume(kept.state) });
    if (!this.#saves.isEmpty)
      buttons.push({ label: 'Restore', does: () => this.#showRestore(again) });
    this.#openWindow({ kind: 'title', title: 'Abandon Hope, All Ye Who Park Here', buttons });
  }

  /** Copy protection: see permit.js. Whoever carries on with a game has been asked already. */
  #askPermit(said = null, last = null, tries = 0) {
    const asked = askFor(last);
    const text = [said, question(asked), tries ? null : attendant.where].filter(Boolean);
    this.#log(text.join(' '));
    this.#openWindow({
      kind: 'permit',
      title: attendant.title,
      text,
      field: { label: attendant.field },
      buttons: [
        {
          label: attendant.show,
          does: (word) => {
            const { isRight, says } = answer(asked, word, tries);
            if (!isRight) return this.#askPermit(says, asked, tries + 1);
            this.#sound.effect('stamp');
            this.#openWindow({
              title: attendant.title,
              text: says,
              buttons: [{ label: 'Go in', does: () => this.#welcome() }],
              back: () => this.#welcome(),
            });
          },
        },
        { label: attendant.cracked, does: () => this.#showIntro() },
      ],
      back: () => this.#showTitle(),
    });
  }

  #welcome() {
    this.#closeIntro();
    this.#showHello(() => this.#begin());
  }

  /** The pirates' own title, in front of everybody else's. It has a canvas of its own, and always looks like 1990. */
  #showIntro() {
    const [width, height] = INTRO_SIZE;
    const canvas = make('canvas', { width, height, className: 'intro' });
    canvas.setAttribute('aria-hidden', 'true'); // a screen reader has all of the boasting in the log
    this.#over.prepend(canvas); // behind the windows
    this.#intro = { canvas, context: canvas.getContext('2d', { alpha: false }), from: this.#time };
    this.#intro.stopped = this.#still.matches ? 4 : null; // by then there's something to see
    this.#sound.play('ditch');
    this.#log(`${ditch.scroll.toLowerCase()} ${ditch.plain}`);
    this.#offerStart();
  }

  #offerStart() {
    const isStill = this.#intro.stopped !== null;
    const start = () => this.#welcome();
    this.#openWindow({
      kind: 'ditch',
      title: ditch.title,
      text: ditch.plain,
      buttons: [
        { label: ditch.start, does: start },
        {
          label: isStill ? ditch.moving : ditch.still,
          does: () => {
            const passed = this.#time - this.#intro.from;
            if (isStill) this.#intro.from = this.#time - this.#intro.stopped;
            this.#intro.stopped = isStill ? null : passed;
            this.#offerStart();
          },
        },
      ],
      back: start,
    });
  }

  #playIntro() {
    const { context, from, stopped } = this.#intro;
    drawIntro(context, stopped ?? this.#time - from, stopped !== null);
  }

  #closeIntro() {
    if (!this.#intro) return;
    this.#intro.canvas.remove();
    this.#intro = null;
    this.#sound.play(title.tune);
  }

  #showHello(then) {
    this.#showDavid(hello.pages, hello.title, then);
  }

  #showDavid([page, ...rest], heading, then) {
    const on = () => (rest.length ? this.#showDavid(rest, heading, then) : then());
    this.#log(page.text);
    this.#openWindow({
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
    this.#openWindow({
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
    this.#openWindow({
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
      placeholder: 'Click to walk, or type',
    });
    this.#input.setAttribute('autocapitalize', 'none');
    this.#input.setAttribute('aria-label', 'What should Bea do?');
    const label = make('label', {}, '>', this.#input);
    const list = make('button', { type: 'button', textContent: 'Do …' });
    list.addEventListener('click', () => this.#showHere());
    this.#line = make('form', { className: 'line', hidden: true }, label, list);
    this.#toggles = [0, 1].map(() => {
      const toggle = make('button', { type: 'button', className: 'look' });
      toggle.addEventListener('click', () => {
        this.#setLook(this.#look === 'new' ? 'old' : 'new');
        if (!this.#windows.isOpen) this.#return();
      });
      return toggle;
    });
    this.#line.append(this.#toggles[0]);
    // What the mouse is over. A screen reader has the list under "Do …" instead.
    this.#tag = make('div', { className: 'tag', hidden: true });
    this.#tag.setAttribute('aria-hidden', 'true');
    const over = make(
      'div',
      { className: 'over', tabIndex: -1 },
      this.#line,
      this.#toggles[1],
      this.#tag,
    );
    this.#windows = new Windows(over);
    this.#over = over;
    try {
      if (localStorage.getItem(LOOK) === 'old') this.#look = 'old';
    } catch {
      // The new ones, then.
    }
    this.#dress();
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
    this.#coverPicture();
  }

  /**
   * The layer lies on the picture and nowhere else. A page may put the picture in the middle of something much wider (the
   * console does), and windows measured by that would be larger than the picture.
   */
  #coverPicture() {
    const { screen } = this.#parts;
    const cover = () => {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = screen;
      if (!offsetWidth) return; // it isn't showing
      Object.assign(this.#layer.style, {
        inset: `${offsetTop}px auto auto ${offsetLeft}px`,
        margin: 0,
        width: `${offsetWidth}px`,
        height: `${offsetHeight}px`,
      });
    };
    // It moves when it's resized, and when what it's in is.
    const observer = new ResizeObserver(cover);
    observer.observe(screen);
    if (screen.offsetParent) observer.observe(screen.offsetParent);
    this.#ending.signal.addEventListener('abort', () => observer.disconnect());
    cover();
  }

  #log(text) {
    const { status } = this.#parts;
    if (!status || !text) return;
    status.append(make('p', { textContent: text.replaceAll('*', '') }));
    while (status.childElementCount > 30) status.firstElementChild.remove();
  }
}
