#!/usr/bin/env python3
# Copyright 2027 Sunday Protocol Games
# SPDX-License-Identifier: Apache-2.0
"""Asks for the portraits in art/portraits.toml that aren't there yet: python3 -I tools/portraits.py <style sheet> [id ...]

Only the makers need this. It uses OpenAI's image tool, through the Codex CLI. The game uses what tools/face.py makes of them."""
import re, subprocess, sys, tempfile, tomllib
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent / "art"
BOOK = tomllib.loads((HERE / "portraits.toml").read_text())


def make(face):
    to = HERE / "portraits" / f"{face['id']}.jpg"
    if to.exists() and face["id"] not in sys.argv[2:]:
        return
    prompt = f"Use the built-in image generation tool to make ONE image, 1024x1024. {BOOK['style']} Subject: {face['ask']}"
    ask = ["codex", "exec", "-C", tempfile.mkdtemp(), "--skip-git-repo-check", "-s", "workspace-write", "--ephemeral", "-m", "gpt-6.1-terra",
           "-c", 'model_reasoning_effort="low"', "-i", sys.argv[1], "--", prompt]
    done = subprocess.run(ask, stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=600)
    log = done.stdout + done.stderr
    session = re.search(r"session id: (\S+)", log)
    made = sorted((Path.home() / ".codex/generated_images" / session[1]).glob("*.png")) if session else []
    if not made:
        print(face["id"], "no picture:", log[-300:], flush=True)
        return
    subprocess.run(["convert", str(made[-1]), "-resize", "640x640", "-quality", "92", str(to)], check=True)
    print(face["id"], "made", flush=True)


with ThreadPoolExecutor(4) as pool:
    list(pool.map(make, BOOK["face"]))
