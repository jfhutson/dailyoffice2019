"""Build the painted initials that open some of the lessons: the Gospels and the other readings.

Each is of the lesson's first letter, with a scene from it or one that suits it. Many were painted
for the same book: each of St. Paul's letters begins with his name, in Latin as in English. They
come from manuscripts of several museums:

- J. Paul Getty Museum: the Abbey Bible, Bologna, about 1250-1262, Ms. 107, the Bute Psalter, the
  Ruskin Hours, the Marquette Bible and others ("No Copyright" in its records):
  https://www.getty.edu/projects/open-content-program/
- Walters Art Museum, W.137, W.307, W.759, W.760 and W.761 (CC BY-SA 3.0, so each letter's
  description credits the museum):
  https://www.thedigitalwalters.org/
- Free Library of Philadelphia, Lewis E M 15:3 and 27:1 (Public Domain Mark 1.0):
  https://openn.library.upenn.edu/html/0023.html
- National Gallery of Art, Washington (CC0), and Art Institute of Chicago (public domain)

lesson-initials.json, beside this file, says where each one is: the Getty's number for an "image",
or the address of a "scan". "outline" is a list of x, y points around the letter in pixels of that
picture at its full size. The page outside it is left clear. "size" is how tall the letter is
beside a square one, 1 if it isn't given.

Usage (needs pip install pillow):
    python scripts/make-lesson-initials.py public/painted/lessons [name ...]

Files already in the output folder are kept.
"""

import importlib
import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

psalter = importlib.import_module("make-psalm-initials")

# The Walters turns away Python's own name.
AGENT = ("User-Agent", "picture-script/1.0")


def part(entry, left, top, right, bottom):
    """That part of the letter's scan."""
    if "image" in entry:
        return psalter.museum(entry, left, top, right, bottom)
    return psalter.download(entry["scan"]).crop((left, top, right, bottom))


def make(name, entry, folder):
    target = folder / f"{name}.webp"
    if target.exists():
        return
    picture = psalter.cut(entry, part)
    picture.save(target, "WEBP", quality=psalter.QUALITY, method=6)
    print(name, picture.size, target.stat().st_size, flush=True)


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    opener = urllib.request.build_opener()
    opener.addheaders = [AGENT]
    urllib.request.install_opener(opener)
    initials = json.loads(Path(__file__).with_name("lesson-initials.json").read_text("utf-8"))
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(lambda name: make(name, initials[name], folder), sys.argv[2:] or initials))
