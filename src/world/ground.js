// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { HEIGHT, WIDTH } from '../picture/pen.js';

const CELL = 4;
const [ACROSS, DOWN] = [WIDTH / CELL, HEIGHT / CELL];
const AROUND = [-1, 0, 1].flatMap((x) => [-1, 0, 1].map((y) => [x, y])).filter(([x, y]) => x || y);

/** Whether `x`, `y` is inside a shape: a box is [x, y, wide, high], and anything longer goes around the outside. */
export function isInside(shape, x, y) {
  if (shape.length === 4) {
    const [left, top, wide, high] = shape;
    return x >= left && x < left + wide && y >= top && y < top + high;
  }
  let isIn = false;
  for (let at = 0, last = shape.length - 2; at < shape.length; last = at, at += 2) {
    const [ax, ay, bx, by] = [shape[at], shape[at + 1], shape[last], shape[last + 1]];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) isIn = !isIn;
  }
  return isIn;
}

/**
 * Where somebody can walk. `floor` is the shapes that can be stood on, and `blocks` those in them that can't. A way is
 * looked for on a grid of small squares, so `dangers` are left out of it: she only falls if you steer her there yourself.
 */
export class Ground {
  constructor({ floor, blocks = [], dangers = [] }) {
    this.floor = floor;
    this.blocks = blocks;
    this.dangers = dangers;
    this.free = Array.from({ length: ACROSS * DOWN }, (_, at) => {
      const [x, y] = middleOf(at);
      return this.canStand(x, y) && !this.dangerAt(x, y);
    });
  }

  canStand(x, y) {
    return (
      this.floor.some((one) => isInside(one, x, y)) &&
      !this.blocks.some((one) => isInside(one, x, y))
    );
  }

  dangerAt(x, y) {
    return this.dangers.find(({ area }) => isInside(area, x, y));
  }

  /** Points to walk through, one after another, ending as near to `to` as can be reached. */
  way(from, to) {
    const start = this.#nearest(from);
    if (start < 0) return [];
    const cost = new Float32Array(ACROSS * DOWN).fill(Infinity);
    const cameFrom = new Int32Array(ACROSS * DOWN).fill(-1);
    const open = [start];
    cost[start] = 0;
    // Everywhere that can be reached, by how far it is. The room is small, so nothing cleverer is needed.
    while (open.length) {
      let best = 0;
      for (let at = 1; at < open.length; at++) if (cost[open[at]] < cost[open[best]]) best = at;
      const [here] = open.splice(best, 1);
      const [column, row] = [here % ACROSS, Math.floor(here / ACROSS)];
      for (const [x, y] of AROUND) {
        const next = (row + y) * ACROSS + column + x;
        if (column + x < 0 || column + x >= ACROSS || row + y < 0 || row + y >= DOWN) continue;
        if (!this.free[next]) continue;
        // Not between two corners that touch.
        if (x && y && !(this.free[here + x] && this.free[here + y * ACROSS])) continue;
        const total = cost[here] + Math.hypot(x, y);
        if (total >= cost[next]) continue;
        if (cost[next] === Infinity) open.push(next);
        cost[next] = total;
        cameFrom[next] = here;
      }
    }
    let end = start;
    let least = Infinity;
    for (let at = 0; at < cost.length; at++) {
      if (cost[at] === Infinity) continue;
      const [x, y] = middleOf(at);
      const far = Math.hypot(x - to[0], y - to[1]);
      if (far < least) [least, end] = [far, at];
    }
    const points = [];
    for (let at = end; at !== start && at >= 0; at = cameFrom[at]) points.unshift(middleOf(at));
    if (least < CELL && this.canStand(...to) && !this.dangerAt(...to)) points.push(to);
    return this.#straighten([from, ...points]).slice(1);
  }

  /** The nearest place to stand, for whoever isn't in one. */
  nearest(x, y) {
    const at = this.#nearest([x, y]);
    return at < 0 ? null : middleOf(at);
  }

  #nearest([x, y]) {
    let [best, least] = [-1, Infinity];
    for (let at = 0; at < this.free.length; at++) {
      if (!this.free[at]) continue;
      const [cx, cy] = middleOf(at);
      const far = Math.hypot(cx - x, cy - y);
      if (far < least) [least, best] = [far, at];
    }
    return best;
  }

  /** Leaves out every point that can be walked past in a straight line. */
  #straighten(points) {
    const kept = [points[0]];
    for (let at = 0; at < points.length - 1;) {
      let next = points.length - 1;
      while (next > at + 1 && !this.#isClear(points[at], points[next])) next--;
      kept.push(points[next]);
      at = next;
    }
    return kept;
  }

  #isClear([x, y], [toX, toY]) {
    const steps = Math.ceil(Math.hypot(toX - x, toY - y) / 2);
    for (let step = 1; step < steps; step++) {
      const [px, py] = [x + ((toX - x) * step) / steps, y + ((toY - y) * step) / steps];
      if (!this.canStand(px, py) || this.dangerAt(px, py)) return false;
    }
    return true;
  }
}

function middleOf(at) {
  return [(at % ACROSS) * CELL + CELL / 2, Math.floor(at / ACROSS) * CELL + CELL / 2];
}
