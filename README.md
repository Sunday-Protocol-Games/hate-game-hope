# Abandon Hope, All Ye Who Park Here

**A Humans & Tax Evasion Adventure**

<p align="center"><img src="art/cover.jpg" alt="The box. Under a gold title on a curling red parking ticket, an oil painting in deadly earnest: Bea, in a green raincoat that streams out behind her, rides sidesaddle on a silver sedan that’s rearing up on its back wheels, with a traffic cone on its hood like a unicorn’s horn. She looks back, mildly put out, at two winged demons in parking attendants’ uniforms, one of whom is holding out a ticket. A parking structure stands on a crag like a castle. A purple sash in the corner says: The Only 9-Level Animated Parking Series, by David Singer, Over $14.00 Owed." width="520"></p>

It's your twenty-fifth anniversary. At seven o'clock, over the coffee, your husband went to get the car, and said that he'd only be a minute. It's ten o'clock now. It's raining. The restaurant has closed.

The car is in Midway Parking, which has nine levels, all of them down.

You're Bea Algieri. You do other people's taxes, and in twenty-six years nobody has got a page two past you. **Go and get him.**

*For mature audiences, 18 and up.\**
<sub>\*There is nothing in here that would harm a 13-year-old. They just have not suffered enough to enjoy it.</sub>

## What it is

It's a picture adventure of the kind that came on seven floppy disks, if you were lucky, and six of them if you weren't. You walk around in it, you type what you'd like to do, and you die, mostly by being curious.

| | |
|---|---|
| ![A dog the size of a van, with three heads, in front of a door](docs/pictures/dog.png) | **He has three heads.** You've got half a lasagna and four breadsticks. That's two things |
| ![A very tall demon at a desk, with his tail in a knot](docs/pictures/minos.png) | **The Judge of the Dead** wraps his tail once for every level that you're to go down. He had a pope in this morning, and he hasn't been able to get up since |
| ![A parking ticket with David's face on it, and a remark](docs/pictures/death.png) | **You can die in fifteen ways.** Nothing's ever lost by it, and the designer comes out each time to say something that doesn't help |

- 27 places, nine stamps, 179 points, and one very small cow
- **Two versions in one.** It starts in the new one, repainted and with an orchestra. The button that says *1990* goes back to sixteen colors (we checked) and to a band that's one small chip doing its best. It doesn't miss a beat
- **Copy protection,** as in 1990: before you go in, you look up a word in the manual. There's also a button that says *I have the cracked version*, with the compliments of Ditch Seven, who are very proud of having cracked a free game
- Music: an eight-hundred-year-old tune about the end of the world, as a bossa nova
- **No typing needed.** Click where you'd like to be, and she walks there. Click or tap a thing, and it says what can be done with it. It works on a phone, with a keyboard alone, and with a screen reader
- You can't get stuck. The game says so, and it's been tested
- It's free. There's nothing to buy in it, no account and no advertising, and nothing about you leaves your browser. The parking is another matter

![The title: ABANDON HOPE, ALL YE WHO PARK HERE, over a parking structure at night, with nine levels under it](docs/pictures/title.png)

*What was on the box, and what was in it. It was always like that.*

![The title that the pirates put in front: DITCH SEVEN, in letters of fire, a snake in a burglar's mask, and a line of boasting that waves](docs/pictures/ditch.png)

## Then, and now

| 1990 | The new version |
|---|---|
| ![The Judge of the Dead in sixteen colors](docs/pictures/minos-1990.png) | ![The same room, repainted, with firelight on the bricks](docs/pictures/minos-new.png) |
| ![Two people in a car, made of very large squares](docs/pictures/car-1990.png) | ![The same two people, and you can see what they're thinking](docs/pictures/car-new.png) |

The new pictures know nothing about the game. The old one is still being drawn underneath, where nobody sees it, and it's the old one that knows what's in front of what. So it is with most remasters, and with a good many people.

## The handbook

![Four pages of the handbook: the yellow cover, with a parking structure that goes down like a drill and a blue 9 that somebody has circled; a restaurant table by candlelight, with one chair empty; a dog with three heads and what each of them would like; and the monthly permits, on red, so that nobody can copy them](docs/pictures/manual.jpg)

There's a [handbook](manual/hope-manual.pdf), *So You Have Parked*, as there used to be one in the box. Dan left it under his napkin, and Bea has been through it with a red pen while she waited, so the game begins where page 23 ends. You'll want page 18 at the gate. There's a [booklet](manual/hope-manual-booklet.pdf) too, to print, fold and staple. Its words and numbers are read from the game's own files when it's made, so they can't be wrong.

## Play it

```
npm run dev
```

Then open <http://localhost:4500/>. You need [Node](https://nodejs.org/) 22 or newer, and nothing else: there are no packages to install.

Stuck? Type `HINT`. It's free, and a dead Roman is glad to be asked. There's a [complete walkthrough](docs/WALKTHROUGH.txt), written as they were in the 1990s, by somebody who took it very seriously.

## Read it

This is a real game in plain JavaScript, small enough to read in an evening, and it's here so that you can. Each of these is one short file:

| If you've ever wondered… | Read |
|---|---|
| how a game understands what you type | [`src/engine/parser.js`](src/engine/parser.js) |
| how somebody finds the way around a table | [`src/world/ground.js`](src/world/ground.js) |
| how somebody walks *behind* a column in a flat picture | [`src/picture/index.js`](src/picture/index.js) |
| how sixteen colors can look like forty | [`src/picture/pen.js`](src/picture/pen.js) |
| how a remaster is laid over a game that doesn't know it has one | [`src/picture/remaster.js`](src/picture/remaster.js) |
| how to change orchestras in the middle of a bar | [`src/sound/orchestra.js`](src/sound/orchestra.js), [`art/score.toml`](art/score.toml) |
| how a browser plays a tango out of nothing | [`src/sound/index.js`](src/sound/index.js) |
| how pirates made their letters wave | [`src/picture/intro.js`](src/picture/intro.js) |
| how you test a story | [`test/way.test.js`](test/way.test.js) |

![A garden under one lamp, on a ledge in the dark](docs/pictures/garden.png)

[**How it works**](docs/HOW-IT-WORKS.md) goes through all of it, in the order that we'd have liked to be told. Then change something. Every place is one file in [`content/scenes/`](content/scenes/), and the tests will tell you if you've left a door that opens into traffic. We had.

## Who did it

Designed by David Singer, for Sunday Protocol Games. Published by **Malebolge Interactive Entertainment**, developed by **Good With Computers**, and funded by **Infernal Obligations Unlimited**. Those three don't exist, and we've told them so. AI tools were used in making it.

With thanks to Dante Alighieri, who parked here first.

## License

The code is under the [Apache License 2.0](LICENSE-APACHE-2.0.txt): take it, learn from it, build something. The story, the characters, the pictures, the music and the names are ours, and aren't licensed. [LICENSE.md](LICENSE.md) says which is which.

Copyright 2027 Sunday Protocol Games.
