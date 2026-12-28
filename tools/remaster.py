#!/usr/bin/env python3
# Copyright 2027 Sunday Protocol Games
# SPDX-License-Identifier: Apache-2.0
"""Makes the pictures of the remaster out of the paintings in art/remaster/: python3 -I tools/remaster.py [scene ...]

A painting comes back a little larger than the game needs, and never quite where it should be. So each is laid over the
old picture that it was made from (art/remaster/old/, by tools/states.js), moved until the edges agree, and only then
made small. In a place with several paintings, the second and the rest are used only where
the old pictures differ: everything else is the first one's, so that nothing jumps when a gate opens. (See WHOLE.)"""
import os
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

os.environ["OPENBLAS_NUM_THREADS"] = "1"  # there's one process for each place already

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
FROM, TO = ROOT / "art/remaster", ROOT / "content/remaster"
WIDE, HIGH = 640, 352


def edges(picture):
    if isinstance(picture, Image.Image):
        picture = np.asarray(picture.convert("L")).astype(float)
    grey = ndimage.gaussian_filter(picture, 1.1)
    found = np.hypot(ndimage.sobel(grey, 0), ndimage.sobel(grey, 1))
    return np.minimum(found, np.percentile(found, 97) + 1)


def fit(painting, old):
    """The part of the painting that is the picture: (left, top, right, bottom)."""
    wide, high = painting.size
    tall = wide * HIGH / WIDE
    want = edges(old.resize((320, 176), Image.BOX))
    unit = wide / 640

    def agrees(box):
        have = edges(painting.resize((320, 176), Image.BOX, box))
        return (have * want).sum() / np.sqrt((have ** 2).sum() * (want ** 2).sum())

    # It came with black bars over and under it, or without, or with a little of them. So first, every top with every bottom.
    middle = max(0, (high - tall) / 2)
    tall = min(tall, high)
    tries = [(0, middle + a * unit, wide, middle + tall + b * unit) for a in range(-24, 46, 3) for b in range(-46, 25, 3)]
    best, box = max((agrees(one), one) for one in tries if one[1] >= 0 and one[3] <= high)
    for step in (4, 2, 1, 0.5):  # each side is moved a little, as long as it helps
        better = True
        while better:
            better = False
            for side in range(4):
                for by in (-step, step):
                    to = list(box)
                    to[side] += by * unit
                    if to[0] < 0 or to[1] < 0 or to[2] > wide or to[3] > high:
                        continue
                    good = agrees(tuple(to))
                    if good > best + 1e-5:
                        best, box, better = good, tuple(to), True
    return box, best


KNOTS = np.linspace(0, 1, 10)
# These are painted all over again when they change, and are used as they are.
WHOLE = {"bottom-1", "dog-3", "office-1", "jam-1", "car-1", "car-2", "car-3"}


def straighten(painting, box, old):
    """Some came back squeezed more in one place than in another. Moves ten lines up or down until they agree as well."""
    left, top, right, bottom = (round(v) for v in box)
    want = edges(old.resize((320, 176), Image.BOX))
    unit = (bottom - top) / 176
    # With what's above and below the box, as far as the painting goes, because a line may move out there.
    first, last = -int(top / unit), 176 + int((painting.height - bottom) / unit)
    strip = painting.crop((left, round(top + first * unit), right, round(top + last * unit)))
    small = np.asarray(strip.convert("L").resize((320, last - first), Image.BOX)).astype(float)
    rows = np.arange(176)

    def agrees(by):
        at = np.clip(rows + np.interp(rows / 175, KNOTS, by) - first, 0, last - first - 1)
        low = np.floor(at).astype(int)
        part = (at - low)[:, None]
        have = edges(small[low] * (1 - part) + small[np.minimum(low + 1, last - first - 1)] * part)
        off = max(0, first - by[0]) + max(0, by[-1] - (last - 176))  # nothing's painted out there
        return (have * want).sum() / np.sqrt((have ** 2).sum() * (want ** 2).sum()) - 0.00025 * (np.diff(by) ** 2).sum() - 0.004 * off

    by = np.zeros(len(KNOTS))
    best = agrees(by)
    for step in (8, 4, 2, 1, 0.5, 4, 1, 0.5):
        for one in range(len(KNOTS)):
            for other in range(one, len(KNOTS)):  # one line, or several beside each other
                for way in (-step, step):
                    to = by.copy()
                    to[one : other + 1] += way
                    if (good := agrees(to)) > best + 1e-4:
                        best, by = good, to
    dots = np.asarray(strip).astype(float)
    high = bottom - top
    at = np.arange(high) + np.interp(np.arange(high) / (high - 1), KNOTS, by) * unit - first * unit
    at = np.clip(at, 0, len(dots) - 1)
    low = np.floor(at).astype(int)
    part = (at - low)[:, None, None]
    out = dots[low] * (1 - part) + dots[np.minimum(low + 1, len(dots) - 1)] * part
    return Image.fromarray(out.astype(np.uint8)), best, np.abs(by).max()


def place(name):
    count = len(list((FROM / "old").glob(f"{name}-*.png")))
    olds = [Image.open(FROM / f"old/{name}-{n}.png").convert("RGB") for n in range(count)]
    said, first = [], None
    for n, old in enumerate(olds):
        file = FROM / f"{name}-{n}.webp"
        if not file.exists():
            said.append(f"{name}-{n} MISSING")
            continue
        painting = Image.open(file).convert("RGB")
        box, _ = fit(painting, old)
        painting, good, bent = straighten(painting, box, old)
        small = np.asarray(painting.resize((WIDE, HIGH), Image.BOX)).astype(float)
        if n and f"{name}-{n}" not in WHOLE:
            differs = np.any(np.asarray(old) != np.asarray(olds[0]), axis=2).repeat(2, 0).repeat(2, 1)
            near = ndimage.binary_dilation(differs, iterations=9)
            # What the painter changed with it, a little way around: a shadow, or a shine.
            also = near & (ndimage.uniform_filter(np.abs(small - first).max(2), 5) > 40)
            mask = ndimage.binary_dilation(ndimage.binary_closing(differs, iterations=3) | also, iterations=3)
            soft = ndimage.uniform_filter(mask.astype(float), 3)[..., None]
            small = first * (1 - soft) + small * soft
        elif not n:
            first = small
        out = Image.fromarray(small.astype(np.uint8))
        out.save(TO / f"{name}-{n}.webp", quality=82, method=6, use_sharp_yuv=True)
        said.append(f"{name}-{n} {good:.2f} {[round(v) for v in box]} bent {bent:.1f} {(TO / f'{name}-{n}.webp').stat().st_size // 1024} KB")
    return said


if __name__ == "__main__":
    names = sys.argv[1:] or sorted({f.stem.rsplit("-", 1)[0] for f in (FROM / "old").glob("*.png")})
    with ProcessPoolExecutor(8) as pool:
        for said in pool.map(place, names):
            print("\n".join(said))
