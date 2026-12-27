// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

/** Cerberus, painted, because he's too large for a sprite. `mood` is how the three heads feel, from left to right. */
export function dog(pen, x, y, moods, isDown) {
  pen
    .near(y)
    .ink('k')
    .oval(x, y - 22, 52, 23)
    .ink('kn', 6)
    .oval(x, y - 21, 50, 21)
    .ink('n')
    .specks(60, x - 44, y - 36, 88, 30, 3);
  // Paws, crossed, or not.
  for (const [at, wide] of [
    [-34, 13],
    [-12, 13],
    [12, 13],
    [34, 13],
  ])
    pen
      .ink('k')
      .oval(x + at, y - 2, wide, 6)
      .ink('n')
      .oval(x + at, y - 2, wide - 2, 4)
      .ink('k')
      .line(x + at - 4, y - 4, x + at - 4, y + 1)
      .line(x + at + 3, y - 4, x + at + 3, y + 1);
  pen
    .ink('k')
    .wide(5, x + 46, y - 28, x + 62, y - 42, x + 60, y - 54)
    .ink('n')
    .wide(3, x + 47, y - 27, x + 63, y - 41, x + 61, y - 53);
  for (const [at, mood] of moods.entries()) {
    const [hx, hy] = [x + (at - 1) * 38, y - 52 + (at === 1 ? -10 : 0) + (isDown ? 14 : 0)];
    pen
      .ink('k')
      .poly(hx - 14, hy, hx + 14, hy, hx + 18, y - 24, hx - 18, y - 24)
      .ink('kn', 7)
      .poly(hx - 12, hy, hx + 12, hy, hx + 16, y - 24, hx - 16, y - 24);
    pen
      .ink('r')
      .rect(hx - 13, hy + 12, 27, 5)
      .ink('Y')
      .rect(hx - 2, hy + 15, 5, 5);
    pen.ink('k').oval(hx, hy, 17, 14).ink('n').oval(hx, hy, 15, 12);
    // Ears.
    pen
      .ink('k')
      .poly(hx - 19, hy - 14, hx - 9, hy - 13, hx - 15, hy + 5, hx - 23, hy + 3)
      .poly(hx + 19, hy - 14, hx + 9, hy - 13, hx + 15, hy + 5, hx + 23, hy + 3);
    pen
      .ink('Y')
      .oval(hx, hy + 6, 9, 6)
      .ink('k')
      .oval(hx, hy + 3, 4, 2);
    if (mood === 'cross') {
      pen
        .ink('R')
        .rect(hx - 9, hy - 4, 5, 3)
        .rect(hx + 5, hy - 4, 5, 3)
        .ink('k')
        .line(hx - 11, hy - 8, hx - 4, hy - 5)
        .line(hx + 11, hy - 8, hx + 4, hy - 5);
      pen
        .ink('W')
        .rect(hx - 6, hy + 8, 13, 2)
        .ink('k')
        .rect(hx - 6, hy + 10, 13, 1);
    } else if (mood === 'fed') {
      pen
        .ink('k')
        .rect(hx - 9, hy - 3, 5, 1)
        .rect(hx + 5, hy - 3, 5, 1)
        .ink('r')
        .rect(hx - 4, hy + 8, 9, 2);
    } else {
      pen
        .ink('W')
        .oval(hx - 7, hy - 3, 3, 3)
        .oval(hx + 7, hy - 3, 3, 3)
        .ink('k')
        .rect(hx - 8, hy - 4, 3, 3)
        .rect(hx + 6, hy - 4, 3, 3);
      pen.ink('k').rect(hx - 5, hy + 8, 11, 1);
      if (mood === 'glad')
        pen
          .ink('R')
          .rect(hx - 2, hy + 9, 6, 7)
          .ink('r')
          .rect(hx + 1, hy + 9, 1, 6);
    }
  }
  pen.near(0);
}
