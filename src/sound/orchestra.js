// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { LENGTHS } from '../../content/music/lengths.js';

const FOLDER = new URL('../../content/music/', import.meta.url);
const SMOOTH = 0.1; // seconds, for one band to give way to the other
const LATE = 0.03; // seconds. Less than this, nobody hears

/**
 * The band of the new version. Each tune is a recording (tools/orchestra.py), and goes round and round.
 *
 * A recording that starts again by itself leaves a small hole. So each of ours is longer than its tune, because the last
 * notes ring on, and another player starts the next round while they do. That takes several players, and a browser only
 * lets those play that were started by a click or a key; so all of them are, with a recording of nothing.
 */
export class Orchestra {
  #audio;
  #players;
  #now = null; // { name, player }
  #held = [];
  #timer = 0;

  constructor(audio, out) {
    this.#audio = audio;
    this.#players = Array.from({ length: 3 }, () => {
      const player = new Audio(new URL('nothing.mp3', FOLDER).href);
      const gain = new GainNode(audio);
      audio.createMediaElementSource(player).connect(gain).connect(out);
      player.play().catch(() => {});
      return { player, gain };
    });
  }

  /** How far into its recording the orchestra is, in seconds; or null, if it isn't playing. */
  get position() {
    return this.#now && this.#now.player.currentTime;
  }

  /**
   * Begins a tune, `from` so many seconds into it. Fetching takes a moment, and the music doesn't stand still for that: with
   * `isJoining`, it comes in where the tune has got to by then. Says if it's playing, or if it can't.
   */
  async play(name, from = 0, isJoining = false) {
    this.stop();
    const asked = performance.now();
    const { player, gain } = this.#next();
    const now = { name, player };
    this.#now = now;
    player.src = new URL(`${name}.mp3`, FOLDER).href;
    player.currentTime = from % LENGTHS[name];
    gain.gain.cancelScheduledValues(0);
    gain.gain.value = isJoining ? 0 : 1;
    try {
      await player.play();
    } catch {
      if (this.#now === now) this.#now = null;
      return false;
    }
    if (this.#now !== now) return false; // it was told to play something else in the meantime
    if (isJoining) {
      const wanted = () => (from + (performance.now() - asked) / 1000) % LENGTHS[name];
      if (Math.abs(player.currentTime - wanted()) > LATE) {
        player.currentTime = wanted() + LATE;
        await new Promise((done) => {
          player.addEventListener('seeked', done, { once: true });
          setTimeout(done, 400);
        });
      }
      gain.gain.setTargetAtTime(1, this.#audio.currentTime, SMOOTH / 2);
    }
    this.#follow();
    return this.#now === now;
  }

  stop() {
    clearTimeout(this.#timer);
    this.#now = null;
    this.#held = [];
    for (const { player, gain } of this.#players) {
      if (player.paused) continue;
      gain.gain.setTargetAtTime(0, this.#audio.currentTime, SMOOTH);
      const { src } = player;
      setTimeout(() => {
        // Unless it has been given something else to play by now.
        if (player !== this.#now?.player && player.src === src) player.pause();
      }, SMOOTH * 6000);
    }
  }

  hold() {
    clearTimeout(this.#timer);
    if (this.#held.length) return;
    this.#held = this.#players.filter(({ player }) => !player.paused && !player.ended);
    for (const { player } of this.#held) player.pause();
  }

  goOn() {
    for (const { player } of this.#held) player.play().catch(() => {});
    this.#held = [];
    if (this.#now) this.#follow();
  }

  /** The player who has been at it the longest is the one who's free. */
  #next() {
    const next = this.#players.shift();
    this.#players.push(next);
    return next;
  }

  /** Starts the next round when this one is over. A timer runs late by itself, so it looks at the player's own clock. */
  #follow() {
    clearTimeout(this.#timer);
    const { name, player } = this.#now;
    const left = LENGTHS[name] - player.currentTime;
    if (left > 0.3) {
      this.#timer = setTimeout(() => this.#follow(), Math.min(left - 0.2, 5) * 1000);
      return;
    }
    this.#timer = setTimeout(
      () => {
        const next = this.#next();
        next.gain.gain.cancelScheduledValues(0);
        next.gain.gain.value = 1;
        if (next.player.src !== player.src) next.player.src = player.src;
        next.player.currentTime = 0;
        next.player.play().catch(() => {});
        this.#now = { name, player: next.player };
        this.#follow();
      },
      Math.max(0, left) * 1000,
    );
  }
}
