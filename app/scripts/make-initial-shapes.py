"""Find where the text stands beside the painted initials, and under them.

Some of the letters that make-lesson-initials.py, make-prayer-initials.py and
make-psalm-initials.py cut have a tail or stem that drops below the rest, such as the A of the
confession.
Beside the tail the text need not stay clear of the whole picture's width. This
finds, from the clear parts of each picture, how far it reaches there.

Many letters also have a tail, a leaf or a beast to the left of the letter itself.
That hangs in the margin, so that the letter lines up with the text. This finds
where the letter starts: at the first column that is painted at least half as far
down as the fullest one. EDGES has those that this gets wrong.

The output has these pictures by their folder and name. "edge" is where the letter
starts, from the left. In "steps", [y, x] says that from y down the picture is only x
wide. All are in percent of the picture's size. A picture is never said to widen
again further down, so the text's left edge doesn't move back and forth.
helpers/initialShapes.js reads it.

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
HANG = 10  # percent of the width that has to stand before the letter

# Where the letter starts, by eye: the A of the confession, which is also Taw's, has
# a tail as tall as its field, and the Q of Psalm 42 a rider with his own ground.
EDGES = {"confession": 32.7, "taw": 32.6, "42": 37.0}


def painted(path):
    """The picture's painted parts in white, on black."""
    return Image.open(path).convert("RGBA").getchannel("A").point(lambda value: 255 if value > 96 else 0)


def edge(path):
    """Where the letter itself starts, or None if nothing much stands before it."""
    if path.stem in EDGES:
        return EDGES[path.stem]
    alpha = painted(path)
    width, height = alpha.size
    columns = [alpha.crop((x, 0, x + 1, height)).histogram()[255] for x in range(width)]
    first = next(x for x, count in enumerate(columns) if count >= max(columns) / 2)
    found = round(100 * first / width, 1)
    return found if found >= HANG else None


def steps(path):
    """Where the picture gets narrower, going down."""
    alpha = painted(path)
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


def shape(path):
    """What there is to say about a picture; often nothing."""
    found = {"edge": edge(path), "steps": steps(path)}
    return {key: value for key, value in found.items() if value}


if __name__ == "__main__":
    pictures, output = Path(sys.argv[1]), Path(sys.argv[2])
    lines = []
    for folder in ("lessons", "prayers", "psalms"):
        shapes = {path.stem: shape(path) for path in sorted((pictures / folder).glob("*.webp"))}
        entries = [f'    "{name}": {json.dumps(found)}' for name, found in shapes.items() if found]
        lines.append(f'  "{folder}": {{\n' + ",\n".join(entries) + "\n  }")
    output.write_text("{\n" + ",\n".join(lines) + "\n}\n", "utf-8")
