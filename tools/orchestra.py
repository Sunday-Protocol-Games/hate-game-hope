#!/usr/bin/env python3
# Copyright 2027 Sunday Protocol Games
# SPDX-License-Identifier: Apache-2.0
"""Has the tunes of 1990 played by an orchestra, and writes content/music/<tune>.mp3 and content/music/lengths.js.

    sudo apt install fluidsynth fluid-soundfont-gm ffmpeg
    python3 -I tools/orchestra.py [tune ...]          (--fluidsynth and --font say where those two are, if elsewhere)

The orchestra is Fluid (R3) by Frank Wen, under the MIT license: thousands of single notes, played by people. This writes
down who plays which of them when, as a MIDI file, and fluidsynth looks up the notes and mixes them.

A tune's file is longer than the tune: the last notes ring on. The game starts the next round exactly when the tune is over,
while the end of the last one is still in the air, so there's no seam. LENGTHS says when that is.
"""

import argparse
import json
import random
import re
import struct
import subprocess
import tempfile
import tomllib
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "content/music"
TICKS = 960  # for one second
RING = 2.5  # seconds for the last notes to fade

# The numbers are General MIDI's, and where each sits, from left (0) to right (127).
PLAYERS = {
    "piano": (0, 60), "celesta": (8, 50), "glockenspiel": (9, 78), "musicbox": (10, 64), "vibraphone": (11, 80),
    "xylophone": (13, 84), "bell": (14, 40), "organ": (19, 64), "bandoneon": (23, 48), "guitar": (24, 84), "bass": (32, 60),
    "violin": (40, 44), "cello": (42, 82), "contrabass": (43, 88), "tremolo": (44, 54), "pizzicato": (45, 72),
    "harp": (46, 36), "timpani-low": (47, 66), "violins": (48, 40), "strings": (49, 60), "choir": (52, 64),
    "trumpet": (56, 82), "trombone": (57, 88), "tuba": (58, 76), "muted": (59, 78), "horns": (60, 38), "saxophone": (65, 50),
    "oboe": (68, 56), "englishhorn": (69, 58), "bassoon": (70, 74), "clarinet": (71, 52), "piccolo": (72, 46),
    "flute": (73, 48), "glass": (92, 64),
}  # fmt: skip
STRUCK = {"bassdrum": 36, "sidestick": 37, "snare": 38, "crash": 49, "ride": 51, "gong": 52, "tambourine": 54, "conga": 63,
          "shaker": 70, "triangle": 81}  # fmt: skip
STEPS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
KINDS = {"": (0, 4, 7), "m": (0, 3, 7), "7": (0, 4, 7, 10), "m7": (0, 3, 7, 10), "m9": (0, 3, 10, 14)}
LOWEST = {"tuba": 29, "contrabass": 28, "bassoon": 34, "cello": 36, "pizzicato": 36, "bass": 28}


def pitch(note):
    return STEPS[note[0]] + note.count("#") - note[1:].count("b") + 12 * (int(note[-1]) + 1)


def chord_of(name):
    """The bass's two notes, and those of the chord, as src/sound/chords.js has them."""
    root, kind = re.fullmatch(r"([A-G][#b]?)(.*)", name).groups()
    low = pitch(root + "2")
    middle = low + (12 if low - 36 > 6 else 24)
    return (low, low + 7), [middle + step for step in KINDS[kind]]


class Page:
    """The sheet music: everybody's notes, in ticks."""

    def __init__(self):
        self.parts = {}

    def note(self, who, at, long, key, loud):
        # Nobody is exactly in time, or exactly as loud as the last time.
        at = max(0, round((at + random.gauss(0, 0.006)) * TICKS))
        loud = max(1, min(127, round(loud + random.gauss(0, 3))))
        part = self.parts.setdefault("drums" if who in STRUCK else who, [])
        part += [(at, 1, 0x90, key, loud), (at + max(30, round(long * TICKS)), 0, 0x80, key, 0)]

    def write(self, path):
        channels = [n for n in range(16) if n != 9]
        kinds = len(self.parts) - ("drums" in self.parts)
        assert kinds <= 15, f"there's room for fifteen kinds of players, and drums, and not for {kinds}"
        tracks = [chunk(b"MTrk", b"\x00\xff\x51\x03" + (1_000_000).to_bytes(3, "big") + b"\x00\xff\x2f\x00")]
        for who, notes in self.parts.items():
            channel = 9 if who == "drums" else channels.pop(0)
            data = b"\x00" + bytes((0xB0 | channel, 91, 64))
            if who != "drums":
                program, place = PLAYERS[who]
                data += b"\x00" + bytes((0xB0 | channel, 10, place)) + b"\x00" + bytes((0xC0 | channel, program))
            last = 0
            for at, _, kind, key, loud in sorted(notes):
                data += number(at - last) + bytes((kind | channel, key, loud))
                last = at
            tracks.append(chunk(b"MTrk", data + b"\x00\xff\x2f\x00"))
        path.write_bytes(chunk(b"MThd", struct.pack(">HHH", 1, len(tracks), TICKS)) + b"".join(tracks))


def chunk(kind, data):
    return kind + struct.pack(">I", len(data)) + data


def number(n):
    out = [n & 127]
    while n := n >> 7:
        out.append(n & 127 | 128)
    return bytes(reversed(out))


def player(text):
    who, up, loud, *how = text.split()
    return who, int(up) * 12, int(loud), "short" in how


def perform(tune, score):
    """The sheet music for all passes, and how many seconds it lasts."""
    page = Page()
    second, bar = 1 / tune["speed"], tune.get("bar", 8)
    steps = tune["melody"]["long"]
    harmony = [chord_of(name) for name in tune["chords"]]
    for turn, each in enumerate(score["pass"]):
        begin = turn * steps * second
        first, last = each.get("swell", (1, 1))

        def play(who, step, long, key, loud, short=False):
            louder = first + (last - first) * step / steps
            long = long * second * (0.55 if short else 0.97)
            page.note(who, begin + step * second, long, key, loud * louder + (5 if step % bar == 0 else 0))

        for note in tune["melody"]["notes"]:
            key = pitch(note["note"])
            for who, up, loud, short in map(player, each.get("lead", [])):
                play(who, note["at"], note["long"], key + up, loud, short)
            _, chord = harmony[note["at"] // bar % len(harmony)]
            below = max(k - 12 * n for k in chord for n in range(-3, 4) if k - 12 * n <= key - 3)
            for who, up, loud, short in map(player, each.get("under", [])):
                play(who, note["at"], note["long"], below + up, loud, short)

        for step in range(steps):
            (one, five), chord = harmony[step // bar % len(harmony)]
            at = step % bar
            left = min(bar - at, steps - step)
            pattern = tune["pattern"]
            for what in pattern[at]:
                if what in "Bb":
                    after = next((n for n in range(1, left) if set(pattern[at + n]) & set("Bb")), left)
                    for who, up, loud, short in map(player, each.get("bass", [])):
                        key = (one if what == "B" else five) + up
                        while key - 12 >= LOWEST.get(who, 40):
                            key -= 12
                        play(who, step, after, key, loud, short)
                if what in "c0":  # an arpeggio has no chord of its own, and begins on its first note
                    for who, up, loud, short in map(player, each.get("chords", [])):
                        for key in chord:
                            play(who, step, 1.6, key + up, loud, short)
            if at == 0:
                for who, up, loud, _ in map(player, each.get("pad", [])):
                    for key in chord[-3:]:
                        play(who, step, left, key + up, loud)
            for who, up, loud, _ in map(player, each.get("harp", [])):
                wave = [chord[0], chord[1], chord[2], chord[0] + 12, chord[1] + 12, chord[0] + 12, chord[2], chord[1]]
                play(who, step, 2.5, wave[at] + up, loud)
            for text in each.get("drums", []):
                who, loud, beats = text.split()
                assert len(beats) == bar, f"{text}: a bar has {bar} steps"
                if beats[at] != ".":
                    key = one + (0 if one >= 38 else 12) if who == "timpani-low" else one + 24 if who == "bell" else STRUCK[who]
                    play(who, step, 1 if who in STRUCK else left, key, int(loud) + (6 if beats[at] == "X" else 0))
    return page, len(score["pass"]) * steps * second


def record(name, page, seconds, told):
    with tempfile.TemporaryDirectory() as folder:
        midi, raw = Path(folder, "a.mid"), Path(folder, "a.wav")
        page.write(midi)
        play = [told.fluidsynth, "-ni", "-g", "0.5", "-r", "44100", "-o", "synth.reverb.room-size=0.65"]
        subprocess.run([*play, "-F", raw, told.font, midi], check=True, capture_output=True)
        heard = subprocess.run(["ffmpeg", "-i", raw, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True)
        level = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", heard.stderr)[-1])
        gain = -19 - level + (-3 if level < -30 else 0)  # what's quiet stays a little quieter
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", raw, "-t", str(seconds + RING)]
            + ["-af", f"volume={gain:.1f}dB,alimiter=limit=0.9:level=0,afade=t=out:st={seconds + RING - 0.8}:d=0.8"]
            + ["-map_metadata", "-1", "-b:a", "80k", OUT / f"{name}.mp3"],
            check=True,
        )
    size = (OUT / f"{name}.mp3").stat().st_size // 1024
    return f"{name}: {seconds:.1f} s, {len(page.parts)} kinds of players, it was {level} LUFS, {size} KB"


def main():
    ask = argparse.ArgumentParser()
    ask.add_argument("--fluidsynth", default="fluidsynth")
    ask.add_argument("--font", default="/usr/share/sounds/sf2/FluidR3_GM.sf2")
    ask.add_argument("names", nargs="*")
    told = ask.parse_args()
    script = """const [{ tunes }, { STYLES }, { melodyOf }] = await Promise.all(
        ['./content/tunes.js', './src/sound/styles.js', './src/sound/chords.js'].map((file) => import(file)));
        console.log(JSON.stringify(Object.fromEntries(Object.entries(tunes).filter(([, tune]) => !tune.isOnlyOld).map(([name, tune]) =>
        [name, { ...tune, melody: melodyOf(tune.lead), pattern: STYLES[tune.style] }]))));"""
    ran = subprocess.run(["node", "--input-type=module", "-e", script], cwd=ROOT, check=True, capture_output=True)
    tunes = json.loads(ran.stdout)
    scores = tomllib.loads((ROOT / "art/score.toml").read_text())
    assert tunes.keys() == scores.keys(), f"nobody plays {tunes.keys() ^ scores.keys()}"
    OUT.mkdir(exist_ok=True)
    lengths, work = {}, []
    for name, score in scores.items():
        random.seed(name)
        page, seconds = perform(tunes[name], score)
        lengths[name] = round(seconds, 4)
        if not told.names or name in told.names:
            work.append((name, page, seconds, told))
    with ThreadPoolExecutor(6) as pool:
        for said in pool.map(lambda one: record(*one), work):
            print(said)
    lines = "".join(f"  {name}: {long},\n" for name, long in lengths.items())
    (OUT / "lengths.js").write_text(
        "// Copyright 2027 Sunday Protocol Games\n\n// Written by tools/orchestra.py: after how many seconds each recording starts again.\n"
        f"export const LENGTHS = {{\n{lines}}};\n"
    )


if __name__ == "__main__":
    main()
