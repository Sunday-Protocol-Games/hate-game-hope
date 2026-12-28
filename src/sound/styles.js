// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/**
 * What the band does in each step of a bar: B and b are the two bass notes, c is the chord, and the rest is drums:
 * k for a kick, s for a brush, h for a tick.
 */
export const STYLES = {
  bossa: ['Bkc', 'h', 'hc', 'bkh', 'Bks', 'hc', 'h', 'bhc'],
  waltz: ['B', '', 'ch', '', 'ch', ''],
  boat: ['B', '', 'c', 'b', '', 'c'],
  tango: ['Bkc', '', '', 'Bc', 'bkc', '', 'bcs', 's'],
  march: ['Bk', '', 'cs', '', 'bk', 's', 'cs', 's'],
  slow: ['Bc', '', '', '', 'c', '', '', ''],
  drone: ['Bc', '', '', '', '', '', '', ''],
  arpeggio: ['B0', '1', '2', '1', 'b0', '1', '2', '1'],
};
