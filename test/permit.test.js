// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ditch } from '../content/ditch.js';
import { ANIMALS, attendant, permits } from '../content/permits.js';
import { answer, askFor, question } from '../src/machine/permit.js';
import { hasLetter } from '../src/picture/letters.js';

test('the table has a word for each level and animal, and never the same one twice', () => {
  assert.equal(permits.length, 9);
  for (const row of permits) assert.equal(row.length, ANIMALS.length);
  const words = permits.flat();
  assert.equal(new Set(words).size, words.length);
  for (const word of words) assert.match(word, /^[a-z]+$/);
});

test('every word in the table opens the gate, however it’s written, and only its own', () => {
  for (const [level, row] of permits.entries())
    for (const [animal, word] of row.entries()) {
      const asked = { level, animal };
      for (const said of [word, word.toUpperCase(), ` ${word}. `, `It’s ${word}!`])
        assert.ok(answer(asked, said).isRight, said);
      for (const other of permits.flat())
        if (other !== word) assert.ok(!answer(asked, other).isRight, `${other} for ${word}`);
    }
});

test('he can ask for all of them, and never for the same one twice running', () => {
  const seen = new Set();
  let last = null;
  for (let at = 0; at < 3000; at++) {
    const asked = askFor(last);
    assert.notDeepEqual(asked, last);
    seen.add(question(asked));
    last = asked;
  }
  assert.equal(seen.size, 27);
  for (const one of seen) assert.doesNotMatch(one, /[{}]|undefined/);
});

test('he has something to say to everything, and in the end mentions the button', () => {
  const asked = { level: 0, animal: 2 };
  assert.equal(answer(asked, '').says, attendant.nothing);
  assert.equal(answer(asked, 'Please').says, attendant.please);
  assert.match(answer(asked, 'pickle').says, /Level Nine, the Lion/);
  assert.match(answer(asked, 'xyzzy', 99).says, /button/);
});

test('the pirates only use letters that their screen has', () => {
  for (const letter of [ditch.name, ...ditch.boast, ditch.scroll].join(''))
    assert.ok(hasLetter(letter), `“${letter}”`);
});
