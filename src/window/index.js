// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { ORDER } from '../../content/art/faces.js';

const FACE = [88, 104];
const SHEETS = {
  old: new URL('../../content/art/faces.png', import.meta.url).href,
  new: new URL('../../content/remaster/faces.webp', import.meta.url).href,
};
const FINER = 2; // the new portraits have this many times as many dots, each way

/** Puts words into an element. *Stars* are for a title or a stress, and a new line is a new line. */
export function write(element, text) {
  for (const [at, line] of text.split('\n').entries()) {
    if (at) element.append(document.createElement('br'));
    for (const [each, part] of line.split('*').entries()) {
      if (each % 2) element.append(make('em', { textContent: part }));
      else element.append(part);
    }
  }
}

export function make(name, properties = {}, ...inside) {
  const element = Object.assign(document.createElement(name), properties);
  element.append(...inside);
  return element;
}

/**
 * The windows that open over the picture, one at a time. They're ordinary elements, so that the words in them can be
 * read out, selected and made larger. Whoever opens one is told which button was chosen.
 */
export class Windows {
  #root;
  #sheets = { old: new Image(), new: new Image() };
  #look = 'old';
  #face = null; // the portrait that's showing
  #open = null;
  #closedAt = -Infinity;

  constructor(root) {
    this.#root = root;
    for (const [look, sheet] of Object.entries(this.#sheets)) sheet.src = SHEETS[look];
  }

  /** Just now: whoever's pressing Enter to get through a conversation often does it once too many. */
  get hasJustClosed() {
    return performance.now() - this.#closedAt < 600;
  }

  get isOpen() {
    return this.#open !== null;
  }

  get kind() {
    return this.#open?.kind ?? null;
  }

  async ready() {
    await Promise.all(Object.values(this.#sheets).map((sheet) => sheet.decode()));
  }

  /** 'new' or 'old', for the portraits. The one that's showing changes too. */
  setLook(look) {
    this.#look = look;
    if (!this.#face?.canvas.isConnected) return;
    const { canvas, face } = this.#face;
    canvas.replaceWith(this.#portrait(face));
  }

  /**
   * `buttons` is a list of { label, does, note }, and the first has the keyboard. With `back`, Escape does that one;
   * without it, Escape is nobody's. `field` asks for a line of text, which every button is given.
   */
  open({ kind = 'say', title, name, face, text, list, buttons, back, field }) {
    this.close();
    const id = 'window-title';
    const element = make('section', { className: `window ${kind}` });
    element.setAttribute('role', 'dialog');
    element.setAttribute('aria-modal', 'true');
    const heading = title ?? name;
    if (heading) {
      element.append(make('h2', { id, textContent: heading }));
      element.setAttribute('aria-labelledby', id);
    } else element.setAttribute('aria-label', 'The story');
    const body = make('div', { className: 'body' });
    if (face) body.append(this.#portrait(face));
    const words = make('div', { className: 'words', id: 'window-words' });
    for (const one of [text ?? []].flat()) {
      const paragraph = make('p');
      write(paragraph, one);
      words.append(paragraph);
    }
    if (list) words.append(list);
    body.append(words);
    if (text) element.setAttribute('aria-describedby', 'window-words');

    let input;
    if (field) {
      input = make('input', {
        type: 'text',
        value: field.value ?? '',
        maxLength: 200,
        autocomplete: 'off',
      });
      words.append(make('label', {}, field.label, input));
    }
    if (words.childNodes.length) element.append(body);
    const row = make('div', { className: 'buttons' });
    for (const { label, does, note, isOff } of buttons) {
      const button = make('button', {
        type: 'button',
        textContent: label,
        disabled: Boolean(isOff),
      });
      if (note) button.append(make('small', { textContent: note }));
      button.addEventListener('click', () => this.#choose(does, input?.value));
      row.append(button);
    }
    element.append(row);
    this.#root.append(element);
    this.#open = { kind, element, back, input };
    this.focus();
  }

  focus() {
    const { element, input } = this.#open ?? {};
    (input ?? element?.querySelector('.buttons button:not(:disabled)'))?.focus({
      preventScroll: true,
    });
  }

  close() {
    if (this.#open) this.#closedAt = performance.now();
    this.#open?.element.remove();
    this.#open = null;
  }

  /** Escape. False if this window doesn't close that way. */
  goBack() {
    if (!this.#open?.back) return false;
    this.#choose(this.#open.back);
    return true;
  }

  /** The arrows go from button to button, and Enter in a line of text is the first of them. */
  hear(event) {
    const { element, input } = this.#open ?? {};
    if (!element) return false;
    if (event.key === 'Enter' && input && event.composedPath()[0] === input) {
      element.querySelector('.buttons button').click();
      return true;
    }
    const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!by || (input && event.composedPath()[0] === input && event.key !== 'ArrowDown'))
      return false;
    const buttons = [...element.querySelectorAll('.buttons button:not(:disabled)')];
    const at = buttons.indexOf(this.#root.getRootNode().activeElement);
    buttons[(at + by + buttons.length) % buttons.length]?.focus();
    return true;
  }

  #choose(does, value) {
    this.close();
    does?.(value);
  }

  #portrait(face) {
    const [wide, high] = FACE.map((side) => side * (this.#look === 'new' ? FINER : 1));
    const canvas = make('canvas', { width: wide, height: high, className: 'face' });
    canvas.setAttribute('aria-hidden', 'true');
    const from = ORDER.indexOf(face) * wide;
    canvas
      .getContext('2d')
      .drawImage(this.#sheets[this.#look], from, 0, wide, high, 0, 0, wide, high);
    this.#face = { canvas, face };
    return canvas;
  }
}
