// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { ANIMALS, attendant, permits } from '../../content/permits.js';

// Copy protection, as it was in 1990: before a new game, somebody asks for a word that's only printed in the manual. It
// protects nothing. The game is free, and there's a button right beside it for whoever hasn't got the manual.

const NUMBERS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
const any = (list, random) => list[Math.floor(random() * list.length)];

/** Puts a level and an animal into a sentence. */
const fill = (text, { level, animal }) =>
  text
    .replace('{level}', NUMBERS[level])
    .replace('{animal}', ANIMALS[animal])
    .replace('{word}', permits[level][animal]);

/** One of the words, and never the same one twice running. */
export function askFor(last = null, random = Math.random) {
  const all = permits.flatMap((row, level) => row.map((_, animal) => ({ level, animal })));
  return any(
    all.filter((one) => one.level !== last?.level || one.animal !== last?.animal),
    random,
  );
}

export const question = (asked) => fill(attendant.asks, asked);

/** What he says to that, and whether it was right. `tries` is how often it's been wrong before. */
export function answer(asked, said, tries = 0, random = Math.random) {
  const words = said.toLowerCase().match(/[a-z]+/g) ?? [];
  if (words.includes(permits[asked.level][asked.animal]))
    return { isRight: true, says: fill(any(attendant.right, random), asked) };
  const isRight = false;
  if (!words.length) return { isRight, says: attendant.nothing };
  if (words.includes('please')) return { isRight, says: attendant.please };
  for (const [level, row] of permits.entries()) {
    const animal = row.findIndex((word) => words.includes(word));
    if (animal >= 0) return { isRight, says: fill(attendant.elsewhere, { level, animal }) };
  }
  return { isRight, says: attendant.wrong[Math.min(tries, attendant.wrong.length - 1)] };
}
