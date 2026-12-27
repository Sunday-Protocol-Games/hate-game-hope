# Where the pictures come from

| What | How it was made |
|---|---|
| Every scene, every small figure, the title | Written as code in `content/scenes/` and `content/art/`, 2026-12-26, with an AI model's help. Nothing in them was traced or copied |
| `art/cover.jpg` | The painting, the lettering and the signature (which was invented, and isn’t David Singer’s own) were made with OpenAI's image tool, through the Codex CLI, 2026-12-27, from our own words and our own portrait of Bea. It was put together as a page in the browser. Every hand was looked at |
| `art/portraits/*.jpg` (18) | Made with OpenAI's image tool, through the Codex CLI, 2026-12-26, from the words in `art/portraits.toml`, with the publisher's own drawings of the Author as the model for the style. None is of a real, living person. Each was looked at: no hands are showing |
| The six faces of David Singer in `content/art/faces.png` | The publisher's own drawings of the Author (`sp-books-hate-characters-author`, `sheets/expressions.png`). No photograph was used |
| `content/art/faces.png` | The above, turned into the game's sixteen colors by `tools/faces.py` |
| `content/fonts/midway.woff2` | Drawn for these games, square by square: `src/picture/letters.js` and `art/letters.txt`, by `tools/font.py` |

The texts that are quoted (Dante, Swift, Marlowe, Voltaire) are all in the public domain, and the English is our own, except for the lines of Swift and Marlowe, which are theirs.
The melody of the *Dies irae* is from the thirteenth century. The other tune was written for this game.
