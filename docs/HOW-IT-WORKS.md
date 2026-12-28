# How it works

*Abandon Hope, All Ye Who Park Here* is plain JavaScript. There's nothing to install and nothing to compile, so the file that you read is the file that runs. This page says what's where, and which file to open if you'd like to learn a particular thing.

## The shape of it

```
content/    everything that's written or drawn: change this, and it's a different game
  scenes/   one file for each place: its picture, its words, and what's in it
  art/      Bea, everybody else, columns, cars, a dog, and the portraits
src/
  engine/   understanding a typed line, and choosing the rule that answers it
  world/    the game itself, without a screen: walking, rules, points, dying
    places/ what can be done in each place
  picture/  sixteen colors, a pen, and a canvas; and the remaster, which lies on top
  sound/    the music and the noises, made on the spot
  window/   the windows with words in them
  machine/  joins all of that to a keyboard, a mouse, a thumb and a screen reader
test/       plays the whole game, and tries every verb on every thing
```

The important line goes between `src/world/` and everything after it. The world has never heard of a screen. A line goes in, and a list of events comes out:

```js
game.send('take umbrella');
game.takeEvents(); // [{ name: 'sound', id: 'take' }, { name: 'say', text: 'You pick up Dan’s umbrella …' }, …]
```

That's why the tests can play from the first scene to the last in a few hundredths of a second.

## If you'd like to learn…

### …how a typed line is understood

Read [`src/engine/parser.js`](../src/engine/parser.js), which is forty lines. It has no grammar. It throws away the small words, finds a verb, and then finds every thing that's named, in any order: so "give the coin to Charon" and "charon give coin" are the same. [`src/world/vocabulary.js`](../src/world/vocabulary.js) is the list of what a verb can sound like.

### …how a game decides what happens

Read [`src/engine/rules.js`](../src/engine/rules.js), and then a place, such as [`src/world/places/upper.js`](../src/world/places/upper.js). A rule is a pattern and a response: `rule('give/put obol', pay)`. The first one that fits wins. The rules of a place come before the rules of everywhere, and that's how one place can answer differently.

### …how to find a way around things

Read [`src/world/ground.js`](../src/world/ground.js). The floor is cut into squares, and the way is found by walking outward from Bea, always from the nearest square that hasn't been looked at yet, until there's nowhere new. It's called Dijkstra's algorithm. Then the corners are pulled straight, so that she doesn't walk like a chess piece. The dangers aren't on that map at all, so she never falls into a hole unless you steer her there yourself.

### …how a picture can paint itself

Read [`src/picture/pen.js`](../src/picture/pen.js), and then any scene. A scene doesn't draw anything: it asks a pen for strokes, and the pen remembers them. They can then be painted all at once, or a few at a time while you watch.

### …how sixteen colors look like more

It's in `pen.js` too. `ink('dl', 4)` is dark gray with four squares in every sixteen of light gray, always the same four, in an order (`TILE`) that keeps them from clumping. From a little way off, your eye mixes them.

### …how somebody walks behind a column

Every square of the picture has a second number, which nobody sees: how near it is. `near(142)` says that what's drawn next stands on the floor at row 142. When Bea's feet are above that row, she's farther away, so those squares stay in front of her. That's all of it: see `pose` in [`src/picture/index.js`](../src/picture/index.js).

### …how a game gets new graphics without being told

Press F8 in the game, and everything's as it was in 1990; press it again, and it isn't. Read [`src/picture/remaster.js`](../src/picture/remaster.js). Nothing in the story knows about it.

There's a painting of every place, twice as fine as the old picture. The old picture is still made, out of sight, because it has two things that the painting doesn't: the hidden numbers that say what's in front of what, and the truth about what has changed. A place can have several paintings (the gate shut, the gate open), and [`content/remaster/paintings.js`](../content/remaster/paintings.js) says which state of the game each of them shows. For every spot on the screen, the game looks for a painting whose *old* picture is the same there as the old picture of this moment. So a gate can be open and an umbrella gone, though nobody ever painted the two together. If there's no such painting, you see the old squares, and that's how you know that you've got one to paint: `test/remaster.test.js` walks through the whole game and looks for that.

To add one: put the state in `paintings.js`, run `node tools/states.js` for the old picture, paint over it, save it in `art/remaster/`, and run `python3 -I tools/remaster.py`.

### …how two bands can share a tune

The orchestra ([`src/sound/orchestra.js`](../src/sound/orchestra.js)) plays recordings that `tools/orchestra.py` made from the very notes that the old band plays, at the very same speed. So at any moment, "how far into the tune are we?" has one answer for both, and whoever takes over begins there. The old band goes on until the new one is really playing: fetching a recording takes a moment, and silence is the one thing that everybody would notice.

### …how a computer plays a tune

Read [`src/sound/chords.js`](../src/sound/chords.js) for what a note is, and [`content/tunes.js`](../content/tunes.js) for the notes. Nearly all of the music is one melody, the *Dies irae*, which is eight hundred years old. It's been made into a bossa nova, a waltz, a tango and a march. The other tune belongs to Bea and Dan.

### …how a game with pictures works for somebody who can't see them

Everything that happens is words first. The windows are ordinary elements, and what they say goes into a log that a screen reader reads out. Every place lists what's in it under "Do …", so nobody needs to know where in the picture a thing is. Whoever has asked their computer for less motion gets pictures that hold still.

### …how copy protection worked, and why it didn't

In 1990 a game would ask for a word that was only printed in its manual, because a disk was easy to copy and a book wasn't. Then somebody took the question out of the program, put a title of their own in front, and that was that. We've built both halves. [`src/machine/permit.js`](../src/machine/permit.js) asks the question, and has something to say to every answer. Look at `answer`: the words are lying there in [`content/permits.js`](../content/permits.js), where anybody can read them, and in a program on somebody else's computer they always are. The game is free, so it doesn't matter, and there's a button that skips the whole thing.

### …how the pirates' title moves

[`src/picture/intro.js`](../src/picture/intro.js) draws it again in every frame, from nothing but the time. The line of text is one sine wave: every letter asks how far across it is, and goes up or down by that much. The snake is the same wave, and so is most of what was on such screens. Only the letters that can be seen are drawn. Whoever has asked for less motion gets it standing still, and there's a button for everybody else.

### …how to test a story

[`test/way.test.js`](../test/way.test.js) plays the whole thing from the walkthrough. [`test/world.test.js`](../test/world.test.js) goes everywhere and tries every verb on everything. When it was first run, it found a door that opened into traffic.

## Changing it

- **Another answer:** find the place in `content/scenes/`, and the thing in its `things`.
- **Another puzzle:** add a rule to the place in `src/world/places/`.
- **Another place:** copy the smallest scene, `content/scenes/gate.js`, and add it to `content/scenes/index.js`. Give some other scene an exit to it.
- **To look at a picture without playing to it:** `node tools/look.js /tmp/pictures gate`.

Then run `npm test`.
