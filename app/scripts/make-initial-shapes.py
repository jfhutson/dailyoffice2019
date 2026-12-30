"""Find where the text can come further left under the painted initials.

Some of the letters that make-prayer-initials.py and make-psalm-initials.py cut
have a tail or stem that drops below the rest, such as the A of the confession.
Beside the tail the text need not stay clear of the whole picture's width. This
finds, from the clear parts of each picture, how far it reaches there.

The output has the pictures that narrow so, by their folder and name, each with a
list of steps: [y, x] says that from y down the picture is only x wide, both in
percent of its size. A picture is never said to widen again further down, so the
text's left edge doesn't move back and forth. helpers/initialShapes.js reads it.

Usage (needs pip install pillow), after making the pictures:
    python scripts/make-initial-shapes.py public/painted src/data/initialShapes.json
"""

import json
import sys
from pathlib import Path

from PIL import Image

SQUARE = 320  # pixels; the height of a square letter, beside about five lines
ROOM = 48  # pixels of height that a step needs, or no line would fit there
STEP = 12  # percent of the width that a step has to give


def steps(path):
    """Where the picture gets narrower, going down."""
    alpha = Image.open(path).convert("RGBA").getchannel("A").point(lambda value: 255 if value > 96 else 0)
    width, height = alpha.size
    found = []
    reach = 0  # of this row and all below it
    rows = []
    for y in reversed(range(height)):
        box = alpha.crop((0, y, width, y + 1)).getbbox()
        reach = max(reach, box[2] if box else 0)
        rows.insert(0, 100 * reach / width)
    now, last = 100, 0
    for y, right in enumerate(rows):
        if now - right >= STEP and height - y >= ROOM and (not found or y - last >= ROOM):
            found.append([round(100 * y / height, 1), round(right, 1)])
            now, last = right, y
    return found


if __name__ == "__main__":
    pictures, output = Path(sys.argv[1]), Path(sys.argv[2])
    lines = []
    for folder in ("prayers", "psalms"):
        shapes = {path.stem: steps(path) for path in sorted((pictures / folder).glob("*.webp"))}
        entries = [f'    "{name}": {json.dumps(shape)}' for name, shape in shapes.items() if shape]
        lines.append(f'  "{folder}": {{\n' + ",\n".join(entries) + "\n  }")
    output.write_text("{\n" + ",\n".join(lines) + "\n}\n", "utf-8")
