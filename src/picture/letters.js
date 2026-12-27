// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// The alphabet: seven rows to a letter, five blocks to a row. Each pair of digits is one row, in
// hexadecimal, so 0E is 01110, which is a gap, three blocks and a gap.

export const LETTER_WIDTH = 6; // with the gap after it
export const LINE_HEIGHT = 10;

// prettier-ignore
const LETTERS = {
  A: '0E11111F111111', B: '1E11111E11111E', C: '0E11101010110E', D: '1E11111111111E',
  E: '1F10101E10101F', F: '1F10101E101010', G: '0E11101711110F', H: '1111111F111111',
  I: '0E04040404040E', J: '0702020202120C', K: '11121418141211', L: '1010101010101F',
  M: '111B1515111111', N: '11191513111111', O: '0E11111111110E', P: '1E11111E101010',
  Q: '0E11111115120D', R: '1E11111E141211', S: '0F10100E01011E', T: '1F040404040404',
  U: '1111111111110E', V: '11111111110A04', W: '11111115151B11', X: '11110A040A1111',
  Y: '11110A04040404', Z: '1F01020408101F',
  0: '0E11131519110E', 1: '040C040404040E', 2: '0E11010608101F', 3: '1F02040201110E',
  4: '02060A121F0202', 5: '1F101E0101110E', 6: '0608101E11110E', 7: '1F010204080808',
  8: '0E11110E11110E', 9: '0E11110F01020C',
  À: '04020E111F1111',
  '.': '00000000000C0C', ',': '000000000C0408', ':': '000C0C000C0C00', '?': '0E110102040004',
  "'": '04040800000000', '"': '0A0A0A00000000', '!': '04040404040004', '-': '0000001F000000',
  '$': '040F140E051E04', '%': '18190204081303', '*': '00150E1F0E1500', '+': '0004041F040400',
  '/': '01010204081010', '\\': '10100804020101', '(': '02040808080402', ')': '08040202020408', '>': '08040201020408',
  '<': '02040810080402', '&': '0C12140815120D', '=': '00001F001F0000', '#': '0A0A1F0A1F0A0A',
};

/** Calls `block(column, row)` for every block of `text`, where a column is one block wide. */
export function eachBlock(text, block) {
  for (const [place, character] of [...text].entries()) {
    const rows = LETTERS[character];
    if (!rows) continue;
    for (let row = 0; row < 7; row++) {
      const bits = parseInt(rows.slice(row * 2, row * 2 + 2), 16);
      for (let column = 0; column < 5; column++) {
        if (bits & (16 >> column)) block(place * LETTER_WIDTH + column, row);
      }
    }
  }
}

export function hasLetter(character) {
  return character === ' ' || character in LETTERS;
}

/** Breaks `text` into lines of at most `most` letters, between words. */
export function wrap(text, most) {
  return text.split('\n').flatMap((paragraph) => {
    const lines = [''];
    for (const word of paragraph.split(' ')) {
      const longer = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
      if (longer.length <= most) lines[lines.length - 1] = longer;
      else lines.push(word);
    }
    return lines;
  });
}

/** What's written for the log, as it looks on the glass, where there are only capitals. */
export function onGlass(text) {
  return text?.toUpperCase().replaceAll('’', "'").replaceAll(/[“”]/g, '"');
}
