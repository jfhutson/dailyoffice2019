"""Build the painted initials that open the Creed, the Lord's Prayer and other fixed prayers.

Each has a scene that suits its prayer. They come from the Lewis Psalter, whose letters open
the psalms (make-psalm-initials.py), and from French and Flemish manuscripts painted in much
the same style, none of which is in copyright:

- Lewis Psalter, Paris, about 1220-1245, Free Library of Philadelphia, Lewis E 185, and for the
  Collect for Peace a single letter, France, 1500-1525, Lewis E M 14:8 (Public Domain Mark 1.0):
  https://openn.library.upenn.edu/html/0023.html
- Ruskin Hours, about 1300, Bute Psalter, about 1285, and Marquette Bible, about 1270, J. Paul
  Getty Museum, Ms. Ludwig IX 3, Ms. 46 and Ms. Ludwig I 8 ("No Copyright" in its records):
  https://www.getty.edu/projects/open-content-program/

prayer-initials.json, beside this file, says where each one is: a "page" of the psalter, the
museum's number for an "image", or the "leaf" with the single letter. "outline" is a list of x, y
points around the letter in pixels of the full-size scan. The page outside it is left clear.
"size" is how tall the letter is beside a square one, 1 if it isn't given.

Usage (needs pip install pillow):
    python scripts/make-prayer-initials.py public/painted-prayers [name ...]

Files already in the output folder are kept.
"""

import importlib
import io
import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

psalter = importlib.import_module("make-psalm-initials")

IMAGES = "https://media.getty.edu/iiif/image/{image}/{left},{top},{width},{height}/max/0/default.jpg"
LEAVES = "https://openn.library.upenn.edu/Data/0023/{leaf}"


def download(url):
    with urllib.request.urlopen(url, timeout=90) as response:
        return Image.open(io.BytesIO(response.read())).convert("RGB")


def part(entry, left, top, right, bottom):
    """That part of the letter's scan."""
    if "page" in entry:
        url = psalter.SCANS.format(page=entry["page"])
        width, _, first = psalter.layout(url)
        rows = psalter.read(url, first + top * width * 3, (bottom - top) * width * 3)
        return Image.frombytes("RGB", (width, bottom - top), rows).crop((left, 0, right, bottom - top))
    if "image" in entry:
        size = {"left": left, "top": top, "width": right - left, "height": bottom - top}
        return download(IMAGES.format(image=entry["image"], **size))
    return download(LEAVES.format(leaf=entry["leaf"])).crop((left, top, right, bottom))


def make(name, entry, folder):
    target = folder / f"{name}.webp"
    if target.exists():
        return
    xs, ys = zip(*entry["outline"])
    left, top = min(xs), min(ys)
    picture = part(entry, left, top, max(xs) + 1, max(ys) + 1)
    picture = psalter.shape(picture, [(x - left, y - top) for x, y in entry["outline"]])
    height = round(psalter.HEIGHT * entry.get("size", 1))
    picture = picture.resize((round(picture.width * height / picture.height), height), Image.LANCZOS)
    picture.save(target, "WEBP", quality=psalter.QUALITY, method=6)
    print(name, picture.size, target.stat().st_size, flush=True)


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    initials = json.loads(Path(__file__).with_name("prayer-initials.json").read_text("utf-8"))
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(lambda name: make(name, initials[name], folder), sys.argv[2:] or initials))
