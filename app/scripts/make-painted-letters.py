r"""Build the painted alphabet: the letters that open every text without a picture of its own.

They come from an alphabet book of the sixteenth century, perhaps made in Paris as a model for
illuminators: Walters Art Museum, Baltimore, W.200. It has the alphabet twice, a letter to a
page: blue and rose letters on gold, among flowers ("flowers"), and gold letters on blue, red
and green ("gold"). The book is out of copyright; the museum's page for its scans says CC BY-SA
3.0, so keep the credit to the museum:
https://www.thedigitalwalters.org/Data/WaltersManuscripts/html/W200/description.html

The scribe used I for J and U for V, as was usual, and the book has no W. Its place is taken by
the round M turned upside down, which is the shape that W has in such alphabets.

painted-letters.json, beside this file, gives each letter's page (the number of its scan) and the
box of its frame: left, top, right, bottom, in pixels of the page's 1800-pixel-high scan. The
frame's corners have tendrils, so a margin around it is kept, without the parchment.

Usage (needs pip install pillow), with the scans of pages 18 to 63 in a folder of their own:
    curl -o "scans/#1.jpg" "https://www.thedigitalwalters.org/Data/WaltersManuscripts/W200/data/\
W.200/sap/W200_[000018-000063]_sap.jpg"
    python scripts/make-painted-letters.py scans public/painted/letters

Writes flowers/A.webp and gold/A.webp to Z, for the Latin titles, the settings and the e-books,
and flowers.webp and gold.webp, each with the 26 letters in one row, for the initials that
book.css draws.
"""

import json
import string
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

MARGIN = 50  # pixels of the scan around the frame, for the tendrils
SIZE = 320  # pixels; the height of a letter in its own file
IN_ROW = {"flowers": 264, "gold": 176}  # and in the row: three times the size on the page
QUALITY = 80
PARCHMENT = (235, 232, 215)
# The letters that the book doesn't have: the one in their place, and whether it is turned
STAND_INS = {"J": ("I", False), "V": ("U", False), "W": ("M", True)}


def bare_parchment(picture):
    """White where the picture is light and pale, as parchment is, even in shadow."""
    red, green, blue = picture.split()
    lightest = ImageChops.lighter(ImageChops.lighter(red, green), blue)
    darkest = ImageChops.darker(ImageChops.darker(red, green), blue)
    pale = ImageChops.subtract(lightest, darkest).point(lambda value: 255 if value < 62 else 0)
    light = picture.convert("L").point(lambda value: 255 if value > 145 else 0)
    return ImageChops.multiply(pale, light).filter(ImageFilter.MedianFilter(3))


def cut(scans, entry):
    """The letter with its frame, on a clear ground."""
    scan = Image.open(scans / f"{entry['page']:06d}.jpg").convert("RGB")
    left, top, right, bottom = entry["box"]
    # As the frames are not quite square, take a square around each one's middle.
    half = max(right - left, bottom - top) // 2 + MARGIN
    x, y = (left + right) // 2, (top + bottom) // 2
    wide = Image.new("RGB", (scan.width + 400, scan.height), PARCHMENT)
    wide.paste(scan, (200, 0))
    letter = wide.crop((x + 200 - half, y - half, x + 200 + half, y + half)).resize((half, half), Image.LANCZOS)
    # What the parchment joins to the edge is outside; what is left around the middle is the letter.
    outside = Image.new("L", (half + 2, half + 2), 255)
    outside.paste(bare_parchment(letter), (1, 1))
    draw = ImageDraw.Draw(outside)
    draw.rectangle((0, 0, 3, half + 2), fill=255)
    draw.rectangle((half - 3, 0, half + 2, half + 2), fill=255)
    ImageDraw.floodfill(outside, (0, 0), 128)
    inside = outside.point(lambda value: 0 if value == 128 else 255).filter(ImageFilter.MinFilter(3))
    ImageDraw.floodfill(inside, (half // 2, half // 2), 100)
    clear = inside.point(lambda value: 255 if value == 100 else 0).filter(ImageFilter.GaussianBlur(0.8))
    letter.putalpha(clear.crop((1, 1, half + 1, half + 1)))
    return letter


if __name__ == "__main__":
    scans, folder = Path(sys.argv[1]), Path(sys.argv[2])
    entries = json.loads(Path(__file__).with_name("painted-letters.json").read_text("utf-8"))
    for style, letters in entries.items():
        (folder / style).mkdir(parents=True, exist_ok=True)
        with ProcessPoolExecutor(3) as pool:
            pictures = dict(zip(letters, pool.map(cut, [scans] * len(letters), letters.values())))
        for letter, (other, turned) in STAND_INS.items():
            pictures[letter] = pictures[other].rotate(180) if turned else pictures[other]
        size = IN_ROW[style]
        row = Image.new("RGBA", (26 * size, size))
        for index, letter in enumerate(string.ascii_uppercase):
            picture = pictures[letter]
            picture.resize((SIZE, SIZE), Image.LANCZOS).save(
                folder / style / f"{letter}.webp", "WEBP", quality=QUALITY, method=6
            )
            row.paste(picture.resize((size, size), Image.LANCZOS), (index * size, 0))
        row.save(folder / f"{style}.webp", "WEBP", quality=QUALITY, method=6)
        print(style, row.size, (folder / f"{style}.webp").stat().st_size)
