// Copyright 2027 Sunday Protocol Games

// The new paintings of every place, and the state of the game that each one shows. The first is how a place usually is; the
// others are for what changes. tools/states.js paints the old picture of each, for the painter to work from, and
// src/picture/remaster.js puts them together. A new one goes at the end of its place's list.
export const paintings = {
  title: [
    {
      file: 'title-0.webp',
      state: {},
    },
  ],
  street: [
    {
      file: 'street-0.webp',
      state: {},
    },
    {
      file: 'street-1.webp',
      state: {
        has: ['umbrella'],
      },
    },
    {
      file: 'street-2.webp',
      state: {
        flags: {
          ticket: true,
        },
        has: ['umbrella'],
      },
    },
  ],
  gate: [
    {
      file: 'gate-0.webp',
      state: {},
    },
  ],
  woods: [
    {
      file: 'woods-0.webp',
      state: {},
    },
    {
      file: 'woods-1.webp',
      state: {
        flags: {
          virgil: true,
        },
      },
    },
  ],
  booth: [
    {
      file: 'booth-0.webp',
      state: {},
    },
    {
      file: 'booth-1.webp',
      state: {
        has: ['thermos'],
      },
    },
  ],
  limbo: [
    {
      file: 'limbo-0.webp',
      state: {},
    },
    {
      file: 'limbo-1.webp',
      state: {
        has: ['obol'],
      },
    },
  ],
  river: [
    {
      file: 'river-0.webp',
      state: {},
    },
  ],
  minos: [
    {
      file: 'minos-0.webp',
      state: {},
    },
    {
      file: 'minos-1.webp',
      state: {
        flags: {
          unwound: true,
        },
      },
    },
  ],
  wind: [
    {
      file: 'wind-0.webp',
      state: {},
    },
    {
      file: 'wind-1.webp',
      state: {
        flags: {
          fan: true,
        },
      },
    },
  ],
  dog: [
    {
      file: 'dog-0.webp',
      state: {},
    },
    {
      file: 'dog-1.webp',
      state: {
        flags: {
          'fed lasagna': true,
        },
      },
    },
    {
      file: 'dog-2.webp',
      state: {
        flags: {
          'fed lasagna': true,
          'fed bread': true,
        },
      },
    },
    {
      file: 'dog-3.webp',
      state: {
        flags: {
          'fed lasagna': true,
          'fed bread': true,
          'good boy': true,
        },
      },
    },
  ],
  committee: [
    {
      file: 'committee-0.webp',
      state: {},
    },
    {
      file: 'committee-1.webp',
      state: {
        flags: {
          adjourned: true,
        },
      },
    },
  ],
  carts: [
    {
      file: 'carts-0.webp',
      state: {},
    },
    {
      file: 'carts-1.webp',
      state: {
        flags: {
          quarter: true,
        },
      },
    },
  ],
  lilliput: [
    {
      file: 'lilliput-0.webp',
      state: {},
    },
  ],
  jam: [
    {
      file: 'jam-0.webp',
      state: {},
    },
    {
      file: 'jam-1.webp',
      state: {
        flags: {
          jam: true,
        },
      },
    },
  ],
  dis: [
    {
      file: 'dis-0.webp',
      state: {},
    },
    {
      file: 'dis-1.webp',
      state: {
        flags: {
          dis: true,
        },
      },
    },
  ],
  tombs: [
    {
      file: 'tombs-0.webp',
      state: {},
    },
  ],
  trees: [
    {
      file: 'trees-0.webp',
      state: {},
    },
    {
      file: 'trees-1.webp',
      state: {
        has: ['freshener'],
      },
    },
  ],
  maze: [
    {
      file: 'maze-0.webp',
      state: {},
    },
    {
      file: 'maze-1.webp',
      state: {
        flags: {
          parked: true,
        },
      },
    },
  ],
  elevator: [
    {
      file: 'elevator-0.webp',
      state: {},
    },
  ],
  office: [
    {
      file: 'office-0.webp',
      state: {},
    },
    {
      file: 'office-1.webp',
      state: {
        flags: {
          hung: true,
        },
      },
    },
  ],
  ditch: [
    {
      file: 'ditch-0.webp',
      state: {},
    },
    {
      file: 'ditch-1.webp',
      state: {
        flags: {
          cabinet: true,
        },
      },
    },
  ],
  faustus: [
    {
      file: 'faustus-0.webp',
      state: {},
    },
    {
      file: 'faustus-1.webp',
      state: {
        flags: {
          faustus: true,
        },
      },
    },
  ],
  garden: [
    {
      file: 'garden-0.webp',
      state: {},
    },
    {
      file: 'garden-1.webp',
      state: {
        has: ['seedling'],
      },
    },
  ],
  ice: [
    {
      file: 'ice-0.webp',
      state: {},
    },
  ],
  bottom: [
    {
      file: 'bottom-0.webp',
      state: {},
    },
    {
      file: 'bottom-1.webp',
      state: {
        flags: {
          still: true,
        },
      },
    },
  ],
  car: [
    {
      file: 'car-0.webp',
      state: {},
    },
    {
      file: 'car-1.webp',
      state: {
        flags: {
          sitting: true,
        },
      },
    },
    {
      file: 'car-2.webp',
      state: {
        flags: {
          sitting: true,
          poured: true,
        },
      },
    },
    {
      file: 'car-3.webp',
      state: {
        flags: {
          sitting: true,
          poured: true,
          told: true,
        },
      },
    },
  ],
  exit: [
    {
      file: 'exit-0.webp',
      state: {},
    },
    {
      file: 'exit-1.webp',
      state: {
        flags: {
          out: true,
        },
      },
    },
  ],
  stars: [
    {
      file: 'stars-0.webp',
      state: {
        has: ['seedling'],
      },
    },
  ],
};
