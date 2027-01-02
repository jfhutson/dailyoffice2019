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
starts, from the left, and "top" where a psalm's does, from above. In "steps", [y, x] says
that from y down the text stays clear of only x of the width. All are in percent of the
picture's size.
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
LONG_ROOM = 400  # and if the text doesn't come in as far as the margin, where it would be one more edge
STEP = 12  # percent of the width that a step has to give
FOOT = 0.7  # how far down a strip's foot is, as a part of the height
TOP = 8  # percent of the height that has to stand above the letter
HANG = 10  # percent of the width that has to stand before the letter

# Where the letter starts, by eye: the A of the confession, which is also Taw's, has
# a tail as tall as its field, and the Q of Psalm 42 a rider with his own ground.
EDGES = {"confession": 32.7, "taw": 32.6, "42": 37.0}


def painted(path):
    """The picture's painted parts in white, on black."""
    return Image.open(path).convert("RGBA").getchannel("A").point(lambda value: 255 if value > 96 else 0)


def rows(alpha):
    """How far each row of pixels reaches, in percent of the width."""
    width, height = alpha.size
    boxes = (alpha.crop((0, y, width, y + 1)).getbbox() for y in range(height))
    return [100 * box[2] / width if box else 0 for box in boxes]


def letter_rows(reach):
    """The rows of the letter without its stem: the most that reach far, one after another."""
    best, start = (0, 0), None
    for y, right in enumerate([*reach, 0]):
        if right >= 70:
            start = y if start is None else start
        elif start is not None:
            best, start = max(best, (start, y), key=lambda run: run[1] - run[0]), None
    return best


def edge(path):
    """Where the letter itself starts, or None if nothing much stands before it."""
    if path.stem in EDGES:
        return EDGES[path.stem]
    alpha = painted(path)
    width, height = alpha.size

    def start(top, bottom):
        columns = [alpha.crop((x, top, x + 1, bottom)).histogram()[255] for x in range(width)]
        return next(x for x, count in enumerate(columns) if count >= max(columns) / 2)

    # A tail may be longer than the letter is tall, and then be the fullest itself.
    found = round(100 * max(start(0, height), start(*letter_rows(rows(alpha)))) / width, 1)
    return found if found >= HANG else None


def steps(path):
    """Where the text comes in or goes out beside the picture, which it does only once: it
    would look ragged if it followed every curl of a stem."""
    reach = rows(painted(path))
    height = len(reach)
    first, last = letter_rows(reach)
    above, below = max(reach[:first], default=100), max(reach[last:], default=100)
    found = []
    if first > FOOT * height and above <= 100 - STEP:
        # The strip of an I, with something wider at its foot
        found = [(0, above), (first, 100)]
    elif below <= 100 - STEP and height - last >= (ROOM if below < (edge(path) or 0) + STEP else LONG_ROOM):
        found = [(last, below)]
    return [[round(100 * y / height, 1), round(right, 1)] for y, right in found]


def top(path):
    """How far down a picture its letter starts, under a stem or flourish; None if it starts there.
    The stem of an L is the letter."""
    reach = rows(painted(path))
    found = round(100 * letter_rows(reach)[0] / len(reach), 1)
    return found if found >= TOP else None


def shape(path, letters):
    """What there is to say about a picture; often nothing. Prayers and lessons have their "top"
    in their own data."""
    low = letters.get(path.stem, {"letter": "I"})["letter"] not in "IJL"
    found = {"edge": edge(path), "top": low and top(path), "steps": steps(path)}
    return {key: value for key, value in found.items() if value}


if __name__ == "__main__":
    pictures, output = Path(sys.argv[1]), Path(sys.argv[2])
    psalms = json.loads((output.parent / "psalmInitials.json").read_text("utf-8"))
    lines = []
    for folder in ("lessons", "prayers", "psalms"):
        shapes = {path.stem: shape(path, psalms if folder == "psalms" else {}) for path in sorted((pictures / folder).glob("*.webp"))}
        entries = [f'    "{name}": {json.dumps(found)}' for name, found in shapes.items() if found]
        lines.append(f'  "{folder}": {{\n' + ",\n".join(entries) + "\n  }")
    output.write_text("{\n" + ",\n".join(lines) + "\n}\n", "utf-8")
