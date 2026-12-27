#!/usr/bin/env python3
# Copyright 2027 Sunday Protocol Games
# SPDX-License-Identifier: Apache-2.0
"""Makes content/fonts/midway.woff2 out of the capitals in src/picture/letters.js and the small letters in
art/letters.txt.

The words in the windows have to stay words, to be read out, selected and made larger, so they need a font. Run this
only when a letter changes; the game doesn't need it. It needs fontTools and brotli:

    python3 tools/font.py
"""
import re
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

ROOT = Path(__file__).resolve().parent.parent
BLOCK = 100  # units to a block. A letter is five wide and seven tall, on a line of ten


def read_letters():
    source = (ROOT / "src/picture/letters.js").read_text()
    table = source[source.index("const LETTERS") : source.index("};")]
    found = re.findall(r"""(?:'((?:\\.|[^'\\]))'|"(.)"|\b(\w)): '([0-9A-F]{14})'""", table)
    letters = {(a or b or c)[-1]: rows + "0000" for a, b, c, rows in found}
    for line in (ROOT / "art/letters.txt").read_text().splitlines()[1:]:
        letter, rows = line.split()
        letters[letter] = rows
    return letters


def draw(rows):
    pen = TTGlyphPen(None)
    wide = 0
    on = [(x, y) for y in range(9) for x in range(5) if int(rows[y * 2 : y * 2 + 2], 16) & (16 >> x)]
    left = min((x for x, _ in on), default=0)
    for y in range(9):
        row = sorted(x - left for x, at in on if at == y)
        while row:
            start = end = row.pop(0)
            while row and row[0] == end + 1:
                end = row.pop(0)
            wide = max(wide, end + 1)
            corners = ((start, 7 - y), (end + 1, 7 - y), (end + 1, 6 - y), (start, 6 - y))
            pen.moveTo(tuple(at * BLOCK for at in corners[0]))
            for corner in corners[1:]:
                pen.lineTo(tuple(at * BLOCK for at in corner))
            pen.closePath()
    return pen.glyph(), wide


def main():
    empty = TTGlyphPen(None).glyph()
    glyphs = {".notdef": draw("1F11111111111F0000")[0], "space": empty}
    widths, names = {".notdef": (600, 0), "space": (400, 0)}, {32: "space", 160: "space"}
    for letter, rows in read_letters().items():
        name = f"uni{ord(letter):04X}"
        glyphs[name], wide = draw(rows)
        widths[name] = ((wide + 1) * BLOCK, 0)
        names[ord(letter)] = name
    font = FontBuilder(1000, isTTF=True)
    font.setupGlyphOrder(list(glyphs))
    font.setupCharacterMap(names)
    font.setupGlyf(glyphs)
    font.setupHorizontalMetrics(widths)
    font.setupHorizontalHeader(ascent=800, descent=-200)
    font.setupOS2(sTypoAscender=800, sTypoDescender=-200, usWinAscent=800, usWinDescent=200)
    font.setupNameTable({"familyName": "Midway", "styleName": "Regular", "copyright": "Copyright 2027 Sunday Protocol Games"})
    font.setupPost()
    font.font.flavor = "woff2"
    out = ROOT / "content/fonts/midway.woff2"
    out.parent.mkdir(exist_ok=True)
    font.save(out)
    print(f"{out.relative_to(ROOT)}: {len(glyphs)} letters, {out.stat().st_size} bytes")


main()
