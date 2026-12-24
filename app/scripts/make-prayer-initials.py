"""Build the printed initials that open the Creed, the Lord's Prayer and other fixed prayers.

The initials are cut from the Book of Common Prayer that Owen Jones decorated
(London: John Murray, 1845), the Getty Research Institute's copy, which opens
each prayer with a letter in red and blue. It is out of copyright:
https://archive.org/details/bookofcommonpray00chur_1

prayer-initials.json, beside this file, says where each one is. "leaf" is the
page's number in the scan (n76 in its links), and "box" is top, left, bottom,
right in the scan's pixels. A letter that is joined to the page's border, or
has the text close beside it, has an "outline" instead, a list of x, y points
around it.

The paper is left clear, so that the page shows through as it does between
the inks of the book: on each theme the letter looks printed on that page.

Usage (needs pip install pillow):
    python scripts/make-prayer-initials.py public/prayer-initials [name ...]

Files already in the output folder are kept.
"""

import io
import json
import statistics
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

SCANS = "https://archive.org/download/bookofcommonpray00chur_1/page/n{leaf}.jpg"
SCALE = 0.65  # a letter six lines tall in the book is about 320 pixels tall
QUALITY = 75
ALPHA_QUALITY = 60
MARGIN = 80  # the paper around a letter, for finding the paper's color
# How far a pixel is from the paper's color, from 0 to 1: up to FAINT it is
# the paper's own grain, and from SOLID on it is ink all through.
FAINT = 0.08
SOLID = 0.55


def pixels(picture):
    return zip(*[iter(picture.tobytes())] * 3)


def paper_color(picture):
    """The usual color of the paper: every ink is dark in red, green or blue."""
    paper = [pixel for pixel in pixels(picture.reduce(8)) if min(pixel) > 150]
    return [statistics.median(channel) for channel in zip(*paper)]


def without_paper(picture, paper):
    """The inks alone: each pixel is as opaque as it is far from the paper."""
    red, green, blue = paper
    inks = bytearray()
    for r, g, b in pixels(picture):
        distance = max(1 - r / red, 1 - g / green, 1 - b / blue)
        opacity = min((distance - FAINT) / (SOLID - FAINT), 1)
        if opacity <= 0:
            inks += b"\0\0\0\0"
            continue
        for value, p in ((r, red), (g, green), (b, blue)):
            inks.append(min(max(round((value - (1 - opacity) * p) / opacity), 0), 255))
        inks.append(round(opacity * 255))
    return Image.frombytes("RGBA", picture.size, bytes(inks))


def make(name, entry, page, folder):
    target = folder / f"{name}.webp"
    outline = entry.get("outline")
    if outline:
        xs, ys = zip(*outline)
        top, left, bottom, right = min(ys), min(xs), max(ys) + 1, max(xs) + 1
    else:
        top, left, bottom, right = entry["box"]
    paper = paper_color(page.crop((left - MARGIN, top - MARGIN, right + MARGIN, bottom + MARGIN)))
    size = (round((right - left) * SCALE), round((bottom - top) * SCALE))
    picture = page.resize(size, Image.LANCZOS, (left, top, right, bottom))
    picture = without_paper(picture, paper)
    if outline:
        inside = Image.new("L", size, 0)
        ImageDraw.Draw(inside).polygon([((x - left) * SCALE, (y - top) * SCALE) for x, y in outline], fill=255)
        picture.putalpha(ImageChops.multiply(picture.getchannel("A"), inside))
    picture.save(target, "WEBP", quality=QUALITY, alpha_quality=ALPHA_QUALITY, method=6)
    print(name, size, target.stat().st_size, flush=True)


def make_leaf(leaf, entries, folder):
    entries = {name: entry for name, entry in entries.items() if not (folder / f"{name}.webp").exists()}
    if not entries:
        return
    with urllib.request.urlopen(SCANS.format(leaf=leaf), timeout=90) as response:
        page = Image.open(io.BytesIO(response.read())).convert("RGB")
    for name, entry in entries.items():
        make(name, entry, page, folder)


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    initials = json.loads(Path(__file__).with_name("prayer-initials.json").read_text("utf-8"))
    leaves = {}
    for name in sys.argv[2:] or initials:
        leaves.setdefault(initials[name]["leaf"], {})[name] = initials[name]
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(lambda leaf: make_leaf(leaf, leaves[leaf], folder), leaves))
