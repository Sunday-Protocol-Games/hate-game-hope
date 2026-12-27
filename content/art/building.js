// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

// What a parking structure is made of. Each of these draws with the pen that it's given.

/** A low ceiling with beams and lamps, a back wall, and a floor. `wall` is where the wall meets the floor. */
export function hall(
  pen,
  { wall = 92, lamps = [60, 160, 260], tint = 'kkd', floor = 'dl', back = 'dk' } = {},
) {
  pen.near(0).fade(tint, 0, 0, 320, 30);
  for (let beam = 0; beam < 6; beam++) {
    const y = 3 + beam * 5;
    pen.ink('k').rect(0, y, 320, 1 + Math.floor(beam / 3));
  }
  pen.ink(back, 7).rect(0, 30, 320, wall - 30);
  pen.ink('k').rect(0, 30, 320, 2).ink('d').rect(0, 32, 320, 1);
  pen
    .ink('d')
    .rect(0, wall - 5, 320, 4)
    .ink('k')
    .rect(0, wall - 1, 320, 1);
  pen.fade(floor, 0, wall, 320, 176 - wall);
  for (const x of lamps) {
    pen
      .ink('k')
      .rect(x - 21, 13, 42, 6)
      .ink('W')
      .rect(x - 19, 15, 38, 2)
      .ink('Y')
      .rect(x - 19, 17, 38, 1);
    pen.ink('ld', 6).oval(x, wall + 20, 40, 6);
  }
}

/** Painted lines, for cars that stand with their noses to the wall. */
export function spaces(pen, y, high, xs, lean = 0.35, color = 'W') {
  pen.ink(color);
  for (const x of xs) pen.wide(2, x, y, Math.round(x + (x - 160) * lean), y + high);
}

/** A column that somebody can walk behind. `y` is where it stands. */
export function column(
  pen,
  x,
  y,
  { top = 20, wide = 22, band = 'Y', words = '', letters = 'k' } = {},
) {
  pen
    .near(y)
    .ink('k')
    .rect(x - wide / 2 - 1, top, wide + 2, y - top);
  pen.fade('ldd', x - wide / 2, top, wide, y - top - 1, true);
  pen.ink('l').rect(x - wide / 2 + 1, top, 2, y - top - 2);
  pen
    .ink(band)
    .rect(x - wide / 2, y - 44, wide, 16)
    .ink('k')
    .rect(x - wide / 2, y - 45, wide, 1)
    .rect(x - wide / 2, y - 28, wide, 1);
  if (words) pen.ink(letters).textMiddle(words, x, y - 39);
  // Black and yellow at the foot, with the paint of other people's cars on it.
  for (let part = 0; part < 5; part++)
    pen.ink(part % 2 ? 'k' : 'Y').rect(x - wide / 2, y - 12 + part * 2, wide, 2);
  pen
    .ink('r')
    .rect(x - wide / 2 + 3, y - 15, 5, 1)
    .ink('b')
    .rect(x - wide / 2 + 9, y - 19, 7, 1);
  pen
    .near(0)
    .ink('k')
    .rect(x - wide / 2 - 3, y - 1, wide + 6, 2);
}

/** A car from the side, 62 by 25. `y` is the road under it. */
export function car(pen, x, y, [paint, shade], { left = false, lit = false, near = y } = {}) {
  const at = (from, wide) => (left ? x + 62 - from - wide : x + from);
  const box = (from, down, wide, high) => pen.rect(at(from, wide), y - 25 + down, wide, high);
  const flip = (...points) =>
    pen.poly(
      ...points.map((point, each) =>
        each % 2 ? y - 25 + point : left ? x + 62 - point : x + point,
      ),
    );
  pen
    .near(0)
    .ink('k')
    .rect(x + 2, y - 3, 58, 4);
  pen.near(near).ink('k');
  flip(12, 11, 20, 0, 41, 0, 50, 11);
  pen.ink(paint);
  flip(14, 11, 21, 2, 40, 2, 48, 11);
  pen.ink(lit ? 'Y' : 'c');
  flip(17, 10, 22, 3, 29, 3, 29, 10);
  flip(32, 10, 32, 3, 39, 3, 45, 10);
  pen.ink('k');
  box(0, 10, 62, 12);
  pen.ink(paint);
  box(1, 11, 60, 6);
  pen.ink(shade);
  box(1, 17, 60, 4);
  pen.ink('k');
  box(30, 11, 1, 9);
  pen.ink('W');
  box(33, 13, 4, 1);
  pen.ink('Y');
  box(58, 13, 3, 3);
  pen.ink('R');
  box(1, 13, 2, 3);
  pen.ink('l');
  box(0, 19, 4, 2);
  box(58, 19, 4, 2);
  for (const wheel of [13, 47]) {
    const middle = left ? x + 62 - wheel : x + wheel;
    pen
      .ink('k')
      .oval(middle, y - 4, 6, 5)
      .ink('l')
      .oval(middle, y - 4, 2, 2);
  }
  pen.near(0);
}

/** The back of a car that's nosed in, 40 by 27. */
export function parked(pen, x, y, [paint, shade], plate = '') {
  pen
    .near(0)
    .ink('k')
    .rect(x + 1, y - 2, 38, 4);
  pen
    .near(y)
    .ink('k')
    .poly(5, 0, 5, 0)
    .poly(x + 4, y - 15, x + 9, y - 27, x + 31, y - 27, x + 36, y - 15);
  pen.ink(paint).poly(x + 6, y - 15, x + 10, y - 26, x + 30, y - 26, x + 34, y - 15);
  pen
    .ink('c')
    .poly(x + 9, y - 16, x + 12, y - 24, x + 28, y - 24, x + 31, y - 16)
    .ink('C')
    .line(x + 13, y - 18, x + 17, y - 23);
  pen
    .ink('k')
    .rect(x, y - 16, 40, 13)
    .ink(paint)
    .rect(x + 1, y - 15, 38, 6)
    .ink(shade)
    .rect(x + 1, y - 9, 38, 4);
  pen
    .ink('R')
    .rect(x + 2, y - 13, 6, 3)
    .rect(x + 32, y - 13, 6, 3)
    .ink('l')
    .rect(x, y - 5, 40, 2);
  pen.ink('W').rect(x + 12, y - 12, 16, 6);
  if (plate) pen.ink('k').rect(x + 14, y - 10, 12, 2);
  pen
    .ink('k')
    .rect(x + 3, y - 4, 7, 5)
    .rect(x + 30, y - 4, 7, 5)
    .near(0);
}

/** A sign, with a border, and words in the middle of it. */
export function sign(pen, x, y, wide, lines, { ground = 'b', letters = 'W', edge = letters } = {}) {
  const high = lines.length * 9 + 5;
  pen
    .ink('k')
    .rect(x - 1, y - 1, wide + 2, high + 2)
    .ink(ground)
    .rect(x, y, wide, high);
  pen
    .ink(edge)
    .rect(x + 1, y + 1, wide - 2, 1)
    .rect(x + 1, y + high - 2, wide - 2, 1);
  pen.ink(letters);
  for (const [at, words] of lines.entries()) pen.textMiddle(words, x + wide / 2, y + 4 + at * 9);
}

/** A door in the back wall. */
export function door(
  pen,
  x,
  y,
  { wide = 26, high = 50, paint = 'r', words = '', open = false } = {},
) {
  pen.ink('k').rect(x - 2, y - high - 2, wide + 4, high + 2);
  if (open) pen.fade('kd', x, y - high, wide, high);
  else {
    pen
      .ink(paint)
      .rect(x, y - high, wide, high)
      .ink('k')
      .rect(x + 5, y - high + 6, wide - 10, 13);
    pen
      .ink('ck', 8)
      .rect(x + 6, y - high + 7, wide - 12, 11)
      .ink('l')
      .rect(x + 3, y - high / 2 + 2, wide - 6, 2);
  }
  if (words) {
    pen
      .ink('g')
      .rect(x - 1, y - high - 14, wide + 2, 11)
      .ink('W')
      .textMiddle(words, x + wide / 2, y - high - 12);
  }
}

/** Stairs that go down into the dark, or up out of it. */
export function stairs(pen, x, y, wide, steps, { up = false } = {}) {
  for (let step = 0; step < steps; step++) {
    const top = up ? y - (step + 1) * 5 : y + step * 5;
    const inset = step * 2;
    pen.ink(up ? 'l' : step > steps / 2 ? 'dk' : 'd', 8).rect(x + inset, top, wide - inset * 2, 5);
    pen.ink(up ? 'W' : 'l').rect(x + inset, top, wide - inset * 2, 1);
  }
}

export function flame(pen, x, y, high = 18) {
  const half = Math.round(high * 0.35);
  pen
    .ink('r')
    .poly(
      x - half - 1,
      y,
      x - half,
      y - high * 0.5,
      x - 1,
      y - high,
      x + 1,
      y - high * 0.7,
      x + half,
      y - high * 0.8,
      x + half + 1,
      y,
    );
  pen
    .ink('R')
    .poly(
      x - half + 1,
      y,
      x - half + 2,
      y - high * 0.4,
      x,
      y - high * 0.75,
      x + half - 1,
      y - high * 0.45,
      x + half,
      y,
    );
  pen.ink('Y').poly(x - half / 2, y, x, y - high * 0.45, x + half / 2, y);
}

export function pipe(pen, x, y, long, color = 'r') {
  pen
    .ink('k')
    .rect(x, y - 1, long, 6)
    .ink(color)
    .rect(x, y, long, 4)
    .ink('W')
    .rect(x, y + 1, long, 1);
  for (let at = x + 20; at < x + long; at += 44)
    pen
      .ink('k')
      .rect(at, y - 2, 4, 8)
      .ink('l')
      .rect(at + 1, y - 1, 2, 6);
}
