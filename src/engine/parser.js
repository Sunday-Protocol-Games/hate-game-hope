// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/** "Open the box" and "open box" are the same command, so these are dropped. */
const FILLER_WORDS = /\b(the|a|an|my|your|his|her|some|please|that|this|those|these|just|then)\b/g;

export function normalize(line) {
  return line
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(FILLER_WORDS, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Works out which verb a line uses, and which things it names, in the order that they're named. There's no grammar:
 * a player should never lose to word order.
 *
 * `verbs` and `nouns` are lists of [id, pattern]. The first verb that fits wins, so their order matters.
 */
export function parse(line, { verbs, nouns }) {
  const text = normalize(line);
  const [verb, pattern] = verbs.find(([, one]) => one.test(text)) ?? [null, ''];
  // The verb is cut out before looking for nouns. Otherwise "ticket him" would also name a ticket.
  const rest = text.replace(pattern, ' ').replace(/\s+/g, ' ').trim();
  // "Down", by itself, is a verb and a place.
  const named = nouns
    .map(([noun, one]) => [noun, (rest || text).search(one)])
    .filter(([, at]) => at >= 0)
    .sort((one, other) => one[1] - other[1])
    .map(([noun]) => noun);
  return { line, text, verb, rest, nouns: [...new Set(named)] };
}
