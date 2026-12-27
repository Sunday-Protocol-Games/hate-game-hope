// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import * as lower from './lower.js';
import * as middle from './middle.js';
import * as upper from './upper.js';

/** For each scene: its `rules`, what happens as she comes in (`enter`), and which `exits` may be stopped, and by what. */
export const places = { ...upper, ...middle, ...lower };
