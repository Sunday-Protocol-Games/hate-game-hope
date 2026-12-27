// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/**
 * A rule pairs a pattern with a response. The pattern is one or more verbs, and then the nouns:
 *
 *   'look/open window'      either verb, with the window
 *   'give lasagna+dog'      both of those nouns, in any order
 *   'give lasagna/bread+dog'  one of the first two, and the dog
 *   'shout *'               with anything, or nothing
 *   'sit'                   the verb by itself
 *
 * `response` is what to say, or a function that decides. The rule is skipped while `when(game, command)` is false. She
 * walks to the first thing that's named before anything happens, unless `from: 'here'` says that she needn't.
 */
export function rule(pattern, response, { when = () => true, from } = {}) {
  const [verbs, nouns] = pattern.split(' ');
  return {
    verbs: verbs.split('/'),
    nouns: nouns?.split('+').map((some) => some.split('/')) ?? [],
    response,
    when,
    from,
  };
}

function fits({ nouns }, command) {
  // `rest` still holds the words that nobody knows. "Sit" must not answer "sit on Gerald".
  if (nouns.length === 0) return command.rest === '';
  return nouns.every(
    (some) => some.includes('*') || some.some((noun) => command.nouns.includes(noun)),
  );
}

/** The first rule that fits wins, so particular rules have to come before general ones. */
export function findRule(rules, game, command) {
  return rules.find(
    (one) =>
      (one.verbs.includes(command.verb) || one.verbs.includes('*')) &&
      fits(one, command) &&
      one.when(game, command),
  );
}
