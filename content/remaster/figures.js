// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

import { bea } from '../art/bea.js';
import * as crowd from '../art/crowd.js';
import { CART } from '../scenes/carts.js';
import { furies } from '../scenes/dis.js';
import { geryon } from '../scenes/elevator.js';
import { attendant } from '../scenes/exit.js';
import { staff } from '../scenes/office.js';
import { BOXES } from './boxes.js';

// Who's who on the sheet of new figures. The game goes on speaking of the old drawings, and this is where to find each
// of them drawn again. Whoever isn't here is shown as they were.

const everybody = {
  charon: crowd.charon,
  minos: crowd.minos,
  farinata: crowd.farinata,
  minotaur: crowd.minotaur,
  swift: crowd.swift,
  faustus: crowd.faustus,
  mephisto: crowd.mephisto,
  candide: crowd.candide,
  angel: crowd.angel,
  author: crowd.author,
  dan: crowd.dan,
  virgil: crowd.virgil,
  cart: CART,
  geryon,
  attendant,
};
for (const [name, list] of Object.entries({
  poet: crowd.poets,
  lover: crowd.lovers,
  suit: crowd.suits,
  hoarder: crowd.hoarders,
  spender: crowd.spenders,
  driver: crowd.angry,
  fury: furies,
  staff,
}))
  for (const [at, drawings] of list.entries()) everybody[`${name}-${at}`] = drawings;

/** From an old drawing to { box, sinks }: where it is on the sheet, and whether its top half is a breath lower. */
export const figures = new Map();
for (const [name, drawings] of Object.entries(everybody))
  for (const [at, drawing] of drawings.entries())
    if (BOXES[name]) figures.set(drawing, { box: BOXES[name], sinks: at === 1 });
// Bea stands, steps, stands, and steps with the other foot.
for (const way of ['front', 'back', 'side'])
  for (const [at, drawing] of bea[way].entries()) {
    const box = BOXES[`bea-${way}-${[0, 1, 0, 2][at]}`];
    if (box) figures.set(drawing, { box, sinks: false });
  }
