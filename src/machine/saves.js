// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

const KEY = 'abandon-hope';
const KEEP = 'keep'; // written as she goes, without being asked
export const SLOTS = ['1', '2', '3', '4', '5', '6'];

/** Saved games, in this browser and nowhere else. If it won't keep anything, the game still works. */
export class Saves {
  #all;

  constructor(storage = globalThis.localStorage) {
    this.storage = storage;
    try {
      this.#all = JSON.parse(storage.getItem(KEY)) ?? {};
    } catch {
      this.#all = {};
    }
  }

  get kept() {
    return this.#all[KEEP] ?? null;
  }

  get isEmpty() {
    return SLOTS.every((slot) => !this.#all[slot]);
  }

  read(slot) {
    return this.#all[slot] ?? null;
  }

  /** False if the browser wouldn't have it. */
  write(slot, name, state) {
    this.#all[slot] = { name, state };
    try {
      this.storage.setItem(KEY, JSON.stringify(this.#all));
      return true;
    } catch {
      return false;
    }
  }

  keep(state) {
    return this.write(KEEP, '', state);
  }
}
