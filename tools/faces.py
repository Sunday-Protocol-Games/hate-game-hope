#!/usr/bin/env python3
# Copyright 2027 Sunday Protocol Games
# SPDX-License-Identifier: Apache-2.0
"""Makes content/art/faces.png: every portrait, 88 by 104 squares each, in the game's sixteen colors. And
content/remaster/faces.webp: the same ones for the remaster, twice as fine, in 128 colors each.

The game doesn't need this. Run it when a portrait changes; it needs Pillow and numpy:

    python3 -I tools/faces.py <the Author's expressions.png>

A color that the sixteen don't have is mixed from two that they do, in the same pattern everywhere. Only some mixtures
are allowed (MIXES), because a face with green in it looks unwell even down here.
"""
import sys
from collections import deque
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent
WIDE, HIGH = 88, 104
COLORS = np.array([
    [0, 0, 0], [0, 0, 170], [0, 170, 0], [0, 170, 170], [170, 0, 0], [170, 0, 170], [170, 85, 0], [170, 170, 170],
    [85, 85, 85], [85, 85, 255], [85, 255, 85], [85, 255, 255], [255, 85, 85], [255, 85, 255], [255, 255, 85],
    [255, 255, 255]], float)
MIXES = [(0, 0), (0, 6), (6, 6), (6, 12), (12, 12), (12, 14), (14, 15), (15, 15), (4, 4), (4, 0), (8, 8), (8, 0),
         (8, 7), (7, 7), (7, 15), (6, 4), (4, 12), (6, 8), (9, 9), (1, 1), (6, 7), (12, 15)]
# What only some of them wear, or are.
ALSO = {
    "bea": [(2, 0), (2, 2), (2, 8)], "bea_soft": [(2, 0), (2, 2), (2, 8)], "virgil": [(2, 0), (2, 2), (2, 10)],
    "charon": [(14, 6), (14, 14), (1, 0)], "candide": [(2, 8), (2, 6), (14, 6)], "bottom": [(9, 7), (9, 15), (1, 8), (11, 15)],
    "mephisto": [(5, 8), (5, 7), (2, 0)], "minos": [(5, 0), (4, 5)], "geryon": [(2, 0), (2, 14), (14, 6)],
    "angel": [(14, 6), (12, 6)], "faustus": [], "minotaur": [(14, 6), (14, 15)], "francesca": [(1, 9), (1, 0), (4, 6)],
    "dan": [(1, 0), (1, 8), (9, 15)], "dan_smile": [(1, 0), (1, 8), (9, 15)],
}
DAVID = ["david_polite", "david_laughing", "david_idea", "david_worried", "david_asleep", "david_proud"]
CORNERS = [(105, 0), (585, 0), (1080, 0), (105, 512), (585, 512), (1080, 512)]
OTHERS = ["bea", "bea_soft", "dan", "dan_smile", "virgil", "charon", "minos", "francesca", "swift", "gulliver",
          "farinata", "minotaur", "faustus", "mephisto", "candide", "bottom", "angel", "geryon"]
ORDER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16


def paper(picture):
    """Where the white paper is, coming in from the edges. A white wig in the middle isn't paper."""
    high, wide, _ = picture.shape
    white = picture.min(2) > 232
    seen = np.zeros((high, wide), bool)
    ways = deque([(0, x) for x in range(wide)] + [(y, x) for y in range(int(high * .8)) for x in (0, wide - 1)])
    while ways:
        y, x = ways.popleft()
        if 0 <= y < high and 0 <= x < wide and not seen[y, x] and white[y, x]:
            seen[y, x] = True
            ways.extend([(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)])
    return seen


def squares(picture, also):
    picture = np.array(picture).astype(int)
    empty = paper(picture)
    figure = ImageEnhance.Contrast(Image.fromarray(np.where(empty[..., None], 0, picture).astype("uint8"))).enhance(1.15)
    nothing = np.array(Image.fromarray((empty * 255).astype("uint8")).resize((WIDE, HIGH), Image.BOX)) / 255
    small = np.array(figure.resize((WIDE, HIGH), Image.BOX)).astype(float)
    small = np.clip(small / np.maximum(1 - nothing, .35)[..., None], 0, 255)
    choices = []
    for one, other in MIXES + also:
        for part in ((0,) if one == other else (.25, .5, .75)):
            cost = 0 if one == other else 120 + ((COLORS[one] - COLORS[other]) ** 2).sum() / 150
            choices.append((one, other, part, COLORS[one] * (1 - part) + COLORS[other] * part, cost))
    out = np.zeros((HIGH, WIDE), "uint8")
    for y in range(HIGH):
        for x in range(WIDE):
            if nothing[y, x] > .55:
                out[y, x] = 9 if ORDER[y % 4, x % 4] < y / HIGH - .1 else 1
                continue
            far = [((small[y, x] - color) ** 2 * [.3, .59, .11]).sum() + cost for *_, color, cost in choices]
            one, other, part, *_ = choices[int(np.argmin(far))]
            out[y, x] = other if ORDER[y % 4, x % 4] < part else one
    return out


def finer(picture, _):
    """For the remaster: only smaller, and on a deep blue wall instead of white paper."""
    picture = np.array(picture)
    empty = paper(picture.astype(int))
    size = (WIDE * 2, HIGH * 2)
    seen = 1 - np.array(Image.fromarray((empty * 255).astype("uint8")).resize(size, Image.BOX)).astype(float)[..., None] / 255
    small = np.array(Image.fromarray(np.where(empty[..., None], 0, picture).astype("uint8")).resize(size, Image.BOX)).astype(float)
    small = small / np.maximum(seen, .3)
    down, across = np.mgrid[0 : HIGH * 2, 0 : WIDE * 2]
    light = np.clip(1.1 - np.hypot(across / WIDE - 1, down / HIGH - .9), 0, 1)[..., None]
    wall = np.array([14, 16, 44]) + light * np.array([44, 62, 112])
    seen = np.clip(seen * 1.6 - .5, 0, 1)
    out = Image.fromarray(np.clip(small * seen + wall * (1 - seen), 0, 255).astype("uint8"))
    out = ImageEnhance.Contrast(out).enhance(1.08)
    return np.array(out.quantize(128, dither=Image.Dither.NONE).convert("RGB"))


def main():
    sheet = Image.open(sys.argv[1]).convert("RGB")
    work = [(sheet.crop((x, y, x + 345, y + 408)), []) for x, y in CORNERS]
    for name in OTHERS:
        picture = Image.open(ROOT / f"art/portraits/{name}.jpg").convert("RGB")
        wide = round(picture.height * WIDE / HIGH)
        left = (picture.width - wide) // 2
        work.append((picture.crop((left, 0, left + wide, picture.height)), ALSO.get(name, [])))
    with ProcessPoolExecutor() as pool:
        faces = list(pool.map(squares, *zip(*work)))
        new = list(pool.map(finer, *zip(*work)))
    Image.fromarray(np.hstack(new)).save(ROOT / "content/remaster/faces.webp", quality=92, method=6)
    out = Image.fromarray(np.hstack(faces), "P")
    out.putpalette([int(value) for color in COLORS for value in color])
    out.save(ROOT / "content/art/faces.png", optimize=True)
    names = ", ".join(f"'{name}'" for name in DAVID + OTHERS)
    print(f"{len(faces)} faces: {names}")


if __name__ == "__main__":
    main()
