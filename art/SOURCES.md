# Where the pictures come from

| What | How it was made |
|---|---|
| Every scene, every small figure and the title **of the 1990 version** | Written as code in `content/scenes/` and `content/art/`, 2026-12-26, with an AI model's help. Nothing in them was traced or copied |
| `art/cover.jpg` | The painting, the lettering and the signature (which was invented, and isn’t David Singer’s own) were made with OpenAI's image tool, through the Codex CLI, 2026-12-27, from our own words and our own portrait of Bea. It was put together as a page in the browser. The subtitle is set in Shrikhand, by Jonny Pinhorn (SIL Open Font License), and its parking sign is drawn in the page. Every hand was looked at |
| `art/portraits/*.jpg` (18) | Made with OpenAI's image tool, through the Codex CLI, 2026-12-26, from the words in `art/portraits.toml`, with the publisher's own drawings of the Author as the model for the style. None is of a real, living person. Each was looked at: no hands are showing |
| The six faces of David Singer in `content/art/faces.png` | The publisher's own drawings of the Author (`sp-books-hate-characters-author`, `sheets/expressions.png`). No photograph was used |
| `content/art/faces.png` | The above, turned into the game's sixteen colors by `tools/faces.py` |
| `art/remaster/*.webp`, the places | The new version. Made with OpenAI's image tool, through the Codex CLI (gpt-6.1-terra), 2026-12-27, each from our own old picture of the same place (`art/remaster/old/`, by `tools/states.js`), which was attached. AI-made. `tools/remaster.py` lays them over the old ones and makes `content/remaster/*.webp`. Dan and Bea in the car were enlarged: two hands on the wheel, five digits each, and no others to be seen |
| `art/remaster/figures-*.webp` | The same tool and day, from our own old figures, with our own portraits as the models for the faces; `tools/figures.py` cuts them out. AI-made. Everybody was enlarged, one at a time: two arms, two legs and two hands each, no finger too many, and every shoe on its own leg. Two things were wrong and are put right by the tool: Bea's handbag changed hands when she walked away, and one of a dead man's hands was alive |
| `content/remaster/faces.webp` | The portraits and the six faces above, by `tools/faces.py` |
| `content/fonts/midway.woff2` | Drawn for these games, square by square: `src/picture/letters.js` and `art/letters.txt`, by `tools/font.py` |

The texts that are quoted (Dante, Swift, Marlowe, Voltaire) are all in the public domain, and the English is our own, except for the lines of Swift and Marlowe, which are theirs.
## The orchestra

The tunes are the game's own (`content/tunes.js`), and so is who plays what (`art/score.toml`). `tools/orchestra.py` has them played with fluidsynth (LGPL; only its sound comes along, none of its code) on the **Fluid (R3) General MIDI SoundFont** by Frank Wen, copyright 2000-2002, 2008, released under the MIT license (Debian's package `fluid-soundfont-gm` 3.1-5.3, taken on December 27, 2026). The recordings in `content/music/` are ours; the credit to Frank Wen stays with them, in `NOTICE`.

The melody of the *Dies irae* is from the thirteenth century. The other tune was written for this game.

## The handbook

`manual/` is made in a repository of its own, where each picture has its prompt, its date and what was looked at. Its pictures were made with OpenAI's image tool, through the Codex CLI, on December 27, 2026.
