// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { tunes } from '../../content/tunes.js';
import { chordOf, melodyOf, pitchOf } from './chords.js';
import { effects } from './effects.js';

const AHEAD = 0.25; // seconds of music that are ready before they're wanted
const EVERY = 60; // milliseconds between looks

const VOICES = {
  flute: { wave: 'triangle', loud: 0.16, attack: 0.04, long: 0.95, shake: 5 },
  bell: { wave: 'triangle', loud: 0.15, attack: 0.004, long: 1.6, fades: true },
  organ: { wave: 'square', loud: 0.05, attack: 0.03, long: 1 },
  reed: { wave: 'sawtooth', loud: 0.05, attack: 0.03, long: 0.9, shake: 6 },
  brass: { wave: 'sawtooth', loud: 0.06, attack: 0.02, long: 0.7 },
};

/**
 * What the band does in each step of a bar: B and b are the two bass notes, c is the chord, and the rest is drums:
 * k for a kick, s for a brush, h for a tick.
 */
const STYLES = {
  bossa: ['Bkc', 'h', 'hc', 'bkh', 'Bks', 'hc', 'h', 'bhc'],
  waltz: ['B', '', 'ch', '', 'ch', ''],
  boat: ['B', '', 'c', 'b', '', 'c'],
  tango: ['Bkc', '', '', 'Bc', 'bkc', '', 'bcs', 's'],
  march: ['Bk', '', 'cs', '', 'bk', 's', 'cs', 's'],
  slow: ['Bc', '', '', '', 'c', '', '', ''],
  drone: ['Bc', '', '', '', '', '', '', ''],
  arpeggio: ['B0', '1', '2', '1', 'b0', '1', '2', '1'],
};

/** The music and the noises. Until `wake`, which needs a key press or a tap, it's silent. */
export class Sound {
  #audio = null;
  #out = null;
  #music = null;
  #tune = null;
  #name = null;
  #step = 0;
  #at = 0;
  #timer = 0;
  #isOn = true;
  #isPaused = true;

  wake() {
    const AudioContext = globalThis.AudioContext ?? globalThis.webkitAudioContext;
    if (this.#audio || !AudioContext || !this.#isOn || this.#isPaused) return;
    this.#audio = new AudioContext();
    this.#out = this.#gain(0.8, this.#audio.destination);
    this.#music = this.#gain(0.8, this.#out);
    this.#at = this.#audio.currentTime + 0.1;
    this.#timer = setInterval(() => this.#playAhead(), EVERY);
  }

  setOn(on) {
    this.#isOn = on;
    this.#hush();
  }

  pause(on) {
    this.#isPaused = on;
    this.#hush();
  }

  stop() {
    clearInterval(this.#timer);
    void this.#audio?.close();
    this.#audio = null;
    this.#isPaused = true;
  }

  /** The same tune in the next room just goes on. */
  play(name) {
    if (name === this.#name) return;
    this.#name = name;
    this.#tune = name && {
      ...tunes[name],
      melody: melodyOf(tunes[name].lead),
      harmony: tunes[name].chords.map(chordOf),
    };
    this.#step = 0;
    if (!this.#audio) return;
    // The last tune's notes go out with the gain that they were playing through.
    const old = this.#music;
    old.gain.setTargetAtTime(0, this.#audio.currentTime, 0.12);
    setTimeout(() => old.disconnect(), 900);
    this.#music = this.#gain(0.8, this.#out);
    this.#at = this.#audio.currentTime + 0.25;
  }

  effect(id) {
    if (this.#audio && this.#isOn && !this.#isPaused)
      effects[id]?.(this, this.#audio.currentTime + 0.01);
  }

  /** One note, through the effects' way out unless it's part of the music. */
  note(
    pitch,
    time,
    long,
    { wave = 'square', loud = 0.1, attack = 0.005, to, shake, fades, out = this.#out } = {},
  ) {
    const audio = this.#audio;
    const oscillator = new OscillatorNode(audio, { type: wave, frequency: pitch });
    if (to) oscillator.frequency.exponentialRampToValueAtTime(to, time + long);
    if (shake && long > 0.3) {
      const wobble = new OscillatorNode(audio, { frequency: shake });
      const depth = new GainNode(audio, { gain: 7 });
      wobble.connect(depth).connect(oscillator.detune);
      wobble.start(time + 0.15);
      wobble.stop(time + long + 0.1);
    }
    const gain = new GainNode(audio, { gain: 0 });
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(loud, time + attack);
    if (fades) gain.gain.exponentialRampToValueAtTime(0.0005, time + long);
    else {
      gain.gain.setValueAtTime(loud, time + Math.max(attack, long - 0.04));
      gain.gain.linearRampToValueAtTime(0, time + long);
    }
    oscillator.connect(gain).connect(out);
    oscillator.start(time);
    oscillator.stop(time + long + 0.05);
  }

  noise(time, long, { loud = 0.1, pitch = 3000, out = this.#out } = {}) {
    const audio = this.#audio;
    const length = Math.ceil(audio.sampleRate * long);
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let at = 0; at < length; at++) data[at] = (Math.random() * 2 - 1) * (1 - at / length) ** 2;
    const source = new AudioBufferSourceNode(audio, { buffer });
    const filter = new BiquadFilterNode(audio, { type: 'bandpass', frequency: pitch, Q: 0.7 });
    source
      .connect(filter)
      .connect(new GainNode(audio, { gain: loud }))
      .connect(out);
    source.start(time);
  }

  #gain(value, to) {
    const gain = new GainNode(this.#audio, { gain: value });
    gain.connect(to);
    return gain;
  }

  #hush() {
    if (!this.#audio) return;
    if (this.#isOn && !this.#isPaused) void this.#audio.resume();
    else void this.#audio.suspend();
  }

  #playAhead() {
    const audio = this.#audio;
    if (!this.#tune || audio.state !== 'running') return;
    // After a long sleep, it goes on from now, and doesn't try to catch up.
    this.#at = Math.max(this.#at, audio.currentTime);
    while (this.#at < audio.currentTime + AHEAD) {
      this.#playStep(this.#step, this.#at);
      this.#at += 1 / this.#tune.speed;
      this.#step = (this.#step + 1) % this.#tune.melody.long;
    }
  }

  #playStep(step, time) {
    const { melody, harmony, style, voice, speed, bar = 8 } = this.#tune;
    const second = 1 / speed;
    const out = this.#music;
    const { long: part, ...sound } = VOICES[voice];
    const lead = melody.notes.find(({ at }) => at === step);
    if (lead) this.note(pitchOf(lead.note), time, lead.long * second * part, { ...sound, out });
    const { bass, notes } = harmony[Math.floor(step / bar) % harmony.length];
    for (const what of STYLES[style][step % bar]) {
      if (what === 'B' || what === 'b')
        this.note(bass[what === 'B' ? 0 : 1], time, second * 1.8, {
          wave: 'triangle',
          loud: 0.2,
          out,
        });
      else if (what === 'c')
        for (const pitch of notes)
          this.note(pitch, time, second * (style === 'slow' || style === 'drone' ? 4 : 1), {
            wave: 'triangle',
            loud: 0.04,
            attack: 0.02,
            fades: style === 'waltz',
            out,
          });
      else if (what >= '0' && what <= '2')
        this.note(notes[what] * 2, time, second * 2, {
          wave: 'triangle',
          loud: 0.06,
          fades: true,
          out,
        });
      else if (what === 'k') this.note(110, time, 0.12, { wave: 'sine', loud: 0.22, to: 45, out });
      else
        this.noise(time, what === 's' ? 0.12 : 0.04, {
          loud: what === 's' ? 0.12 : 0.07,
          pitch: what === 's' ? 1800 : 7000,
          out,
        });
    }
  }
}
