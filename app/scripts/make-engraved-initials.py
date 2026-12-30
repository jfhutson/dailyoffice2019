"""Build the black-and-white initials that open the psalms, canticles and prayers.

The initials are cut from the Illustrated Book of Common Prayer (New York: H. W.
Hewet, 1843), whose letters each hold a scene from the words that they open. Its
list of illustrations names the verse of each psalm's. It is out of copyright:
https://archive.org/details/illustratedbooko00prot

That book has no Magnificat. Its letter comes from the Prayer Book of King Edward
VII (London: Essex House Press, 1903), out of copyright too:
https://archive.org/details/prayerbookofedwa00chur

engraved-initials.json, beside this file, says where each one is. "leaf" is the
page's number in the scan (n462 in its links), and "box" is top, left, bottom,
right in the scan's pixels. A letter with the page's border or its text close by
has an "outline" too, a list of x, y points around it, and "fade" names the edges
where a border that runs on is let go softly. An "oval" letter, an O, keeps only what
is inside the oval that fills its box, without the leaves around it.

The letters are ink alone, in one color, on clear paper. The app draws that ink
light on its dark theme (.prayer-initial--engraved in src/styles/book.css).

Usage (needs pip install pillow):
    python scripts/make-engraved-initials.py public/engraved-initials [name ...]

Files already in the output folder are kept.
"""

import io
import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

BOOK = "illustratedbooko00prot"
SCANS = "https://archive.org/download/{book}/page/n{leaf}.jpg"
SCALE = 0.63  # a letter eight lines tall in the book is about 320 pixels tall
INK = (28, 26, 23)  # --ink in src/styles/tokens.css
LEVELS = 8  # shades from clear paper to full ink: few, for a small file
# How dark a pixel is, from the paper (0) to the letter's darkest lines (1): up to
# FAINT it is the paper's own grain, and from SOLID on it is ink all through.
FAINT = 0.12
SOLID = 0.9
FADE = 20  # pixels


def shade(histogram, share):
    """The gray that `share` of the pixels are darker than."""
    wanted = share * sum(histogram)
    for gray, count in enumerate(histogram):
        wanted -= count
        if wanted <= 0:
            return gray
    return 255


def ink(picture):
    """How much ink is on each pixel of a gray picture, from 0 to 255."""
    histogram = picture.histogram()
    paper, darkest = shade(histogram, 0.75), shade(histogram, 0.03)

    def level(gray):
        dark = (paper - gray) / (paper - darkest)
        dark = min(max((dark - FAINT) / (SOLID - FAINT), 0), 1)
        return round(round(dark * (LEVELS - 1)) * 255 / (LEVELS - 1))

    return picture.point([level(gray) for gray in range(256)])


def faded(size, edges):
    """White in the middle, and black toward the edges named."""
    width, height = size
    mask = Image.new("L", size, 255)
    draw = ImageDraw.Draw(mask)
    for step in range(FADE):
        light = round(255 * step / FADE)
        if "top" in edges:
            draw.line((0, step, width, step), fill=light)
        if "left" in edges:
            draw.line((step, 0, step, height), fill=light)
    return mask


def make(name, entry, page, folder):
    target = folder / f"{name}.webp"
    top, left, bottom, right = entry["box"]
    scale = entry.get("scale", SCALE)
    size = (round((right - left) * scale), round((bottom - top) * scale))
    letter = ink(page.resize(size, Image.LANCZOS, (left, top, right, bottom)))
    if "outline" in entry:
        inside = Image.new("L", size, 0)
        points = [((x - left) * scale, (y - top) * scale) for x, y in entry["outline"]]
        ImageDraw.Draw(inside).polygon(points, fill=255)
        letter = ImageChops.multiply(letter, inside)
    if entry.get("oval"):
        inside = Image.new("L", (size[0] * 4, size[1] * 4), 0)
        ImageDraw.Draw(inside).ellipse((0, 0, *inside.size), fill=255)
        letter = ImageChops.multiply(letter, inside.resize(size, Image.LANCZOS))
    if "fade" in entry:
        letter = ImageChops.multiply(letter, faded(size, entry["fade"]))
    picture = Image.new("RGB", size, INK)
    picture.putalpha(letter)
    picture.save(target, "WEBP", lossless=True, quality=75, method=4)
    print(name, size, target.stat().st_size, flush=True)


def make_leaf(book, leaf, entries, folder):
    entries = {name: entry for name, entry in entries.items() if not (folder / f"{name}.webp").exists()}
    if not entries:
        return
    with urllib.request.urlopen(SCANS.format(book=book, leaf=leaf), timeout=90) as response:
        page = Image.open(io.BytesIO(response.read())).convert("L")
    for name, entry in entries.items():
        make(name, entry, page, folder)


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    initials = json.loads(Path(__file__).with_name("engraved-initials.json").read_text("utf-8"))
    leaves = {}
    for name in sys.argv[2:] or initials:
        entry = initials[name]
        leaves.setdefault((entry.get("book", BOOK), entry["leaf"]), {})[name] = entry
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(lambda place: make_leaf(*place, leaves[place], folder), leaves))
