// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { Machine } from './machine/index.js';

const part = (id) => document.getElementById(id);

const machine = new Machine({
  screen: part('screen'),
  stick: part('stick'),
  knob: part('knob'),
  fire: part('fire'),
  second: part('second'),
  status: part('status'),
});
part('open-menu').addEventListener('click', () => machine.menu());
addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !event.repeat && machine.menu()) event.preventDefault();
});
document.addEventListener('visibilitychange', () => machine.pause(document.hidden));
await machine.power(true);
