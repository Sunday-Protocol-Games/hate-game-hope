#!/usr/bin/env python3
# Copyright 2027 Sunday Protocol Games
# SPDX-License-Identifier: Apache-2.0
"""Cuts everybody out of the sheets in art/remaster/ and puts them on one: python3 -I tools/figures.py

Writes content/remaster/figures.webp, and boxes.js, which says where on it each of them is."""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
FROM, TO = ROOT / "art/remaster", ROOT / "content/remaster"
# Who is on each sheet, from left to right, and how high each stands on the finished one, in dots.
SHEETS = {
    "poets": [("poet-0", 52), ("poet-1", 52), ("poet-2", 52), ("poet-3", 57)],
    "gods": [("charon", 72), ("minos", 76), ("farinata", 70), ("minotaur", 74)],
    "hotel": [("lover-0", 53), ("lover-1", 53), ("geryon", 74), ("attendant", 70)],
    "suits": [("suit-0", 52), ("suit-1", 52), ("suit-2", 52), ("suit-3", 52), ("swift", 55)],
    "carts": [("hoarder-0", 70), ("hoarder-1", 70), ("spender-0", 68), ("spender-1", 70), ("cart", 38)],
    "angry": [("driver-0", 70), ("driver-1", 68), ("fury-0", 58), ("fury-1", 58), ("fury-2", 58)],
    "late": [("angel", 84), ("faustus", 71), ("mephisto", 80), ("candide", 71)],
    "staff": [("staff-0", 52), ("staff-1", 52), ("staff-2", 52), ("author", 53)],
    "dan": [("dan", 71), ("virgil", 71)],
}
WALK = [f"bea-{way}-{n}" for way in ("front", "back", "side") for n in range(3)]
TALL = 69  # Bea


def ungreen(picture):
    rgb = np.asarray(picture.convert("RGB")).astype(float)
    r, g, b = (rgb[..., i] for i in range(3))
    excess = g - np.maximum(r, b)
    alpha = 1 - np.clip((excess - 60) / 90, 0, 1)
    near = ndimage.binary_dilation(alpha < 0.98, iterations=3)
    rgb[..., 1] = np.where(near, np.minimum(g, np.maximum(r, b)), g)
    return np.dstack([rgb * alpha[..., None], alpha * 255])  # what's seen through counts for less when it's made small


def blobs(dots, count):
    """The `count` largest things on the sheet, each with what belongs to it."""
    solid = ndimage.binary_closing(dots[..., 3] > 128, iterations=4)
    labels, many = ndimage.label(solid, np.ones((3, 3)))
    sizes = ndimage.sum(solid, labels, range(1, many + 1))
    keep = np.argsort(sizes)[::-1][:count] + 1
    return [ndimage.find_objects(labels == one)[0] + (labels == one,) for one in keep]


def small(dots, spot, high=None, by=None):
    down, across, mask = spot
    part = dots[down, across] * mask[down, across][..., None]
    by = by or high / part.shape[0]
    size = (max(1, round(part.shape[1] * by)), max(1, round(part.shape[0] * by)))
    bands = [np.asarray(Image.fromarray(part[..., i].astype(np.float32)).resize(size, Image.BOX)) for i in range(4)]
    out = np.dstack(bands)
    alpha = out[..., 3:] / 255
    color = np.where(alpha > 0.02, out[..., :3] / np.maximum(alpha, 0.02), 0)
    return Image.fromarray(np.dstack([np.clip(color, 0, 255), (alpha[..., 0] > 0.45) * 255]).astype(np.uint8))


people = {}
for sheet, who in SHEETS.items():
    file = FROM / f"figures-{sheet}.webp"
    if not file.exists():
        print("MISSING", sheet)
        continue
    dots = ungreen(Image.open(file))
    for (name, high), spot in zip(who, sorted(blobs(dots, len(who)), key=lambda one: one[1].start)):
        people[name] = small(dots, spot, high)
        if name == "hoarder-1":  # he's dead, and the painter had left one of his hands alive
            hand = people[name].crop((0, 0, 7, 40))
            gray = hand.convert("LA").convert("RGBA")
            gray.putalpha(hand.getchannel("A"))
            people[name].paste(gray, (0, 0))
if (FROM / "figures-bea.webp").exists():
    dots = ungreen(Image.open(FROM / "figures-bea.webp"))
    third = dots.shape[0] / 3
    spots = sorted(blobs(dots, 9), key=lambda one: (int((one[0].start + one[0].stop) / 2 / third), one[1].start))
    by = TALL / np.mean([one[0].stop - one[0].start for one in spots])
    for name, spot in zip(WALK, spots):
        figure = small(dots, spot, by=by)
        # In a stride the head stays over the middle, so that she doesn't wobble when she walks.
        alpha = np.asarray(figure)[..., 3]
        head = np.where(alpha[: TALL // 5].any(0))[0]
        middle = (head.min() + head.max() + 1) / 2
        half = int(np.ceil(max(middle, figure.width - middle)))
        even = Image.new("RGBA", (half * 2, figure.height))
        even.paste(figure, (round(half - middle), 0))
        if name in ("bea-back-1", "bea-back-2"):
            even = even.transpose(Image.Transpose.FLIP_LEFT_RIGHT)  # the painter had put the handbag in her other hand
        people[name] = even

x = y = row = 0
boxes = {}
sheet = Image.new("RGBA", (512, 1024))
for name, figure in sorted(people.items(), key=lambda one: -one[1].height):
    if x + figure.width + 1 > sheet.width:
        x, y, row = 0, y + row + 1, 0
    sheet.paste(figure, (x, y))
    boxes[name] = [x, y, figure.width, figure.height]
    x, row = x + figure.width + 1, max(row, figure.height)
sheet = sheet.crop((0, 0, sheet.width, y + row))
sheet.save(TO / "figures.webp", lossless=True, exact=True, method=6)
lines = "\n".join(f"  '{name}': {json.dumps(box)}," for name, box in sorted(boxes.items()))
(TO / "boxes.js").write_text(
    "// Copyright 2027 Sunday Protocol Games\n\n// Made by tools/figures.py: where everybody is in figures.webp, as [left, top, wide, high].\n"
    "// prettier-ignore\nexport const BOXES = {\n" + lines + "\n};\n")
print(len(boxes), "figures", sheet.size, (TO / "figures.webp").stat().st_size // 1024, "KB")
