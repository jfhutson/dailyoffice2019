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
wide. All are in percent of the picture's size. It is said to widen again only below a
long stem, at its foot, or below a flourish that rises above the letter.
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
LONG_ROOM = 160  # and between wider parts, where the text comes in and goes out again
STEP = 12  # percent of the width that a step has to give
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
    """How far the picture reaches, from each height where that changes."""
    reach = rows(painted(path))
    # [first row, row after the last, reach], top to bottom
    parts = [[y, min(y + 8, len(reach)), max(reach[y : y + 8])] for y in range(0, len(reach), 8)]

    def cost(at):
        """What it costs the text if a part is as wide as the one after it."""
        one, two = parts[at], parts[at + 1]
        return abs(one[2] - two[2]) * (one[1] - one[0] if one[2] < two[2] else two[1] - two[0])

    def needless(at):
        one, two = parts[at], parts[at + 1]
        narrow = one if one[2] < two[2] else two
        last = narrow is two and at + 2 == len(parts)
        room = ROOM if last or (narrow is two and parts[at + 2][2] < two[2]) else LONG_ROOM
        return abs(one[2] - two[2]) < STEP or narrow[1] - narrow[0] < room

    while found := [at for at in range(len(parts) - 1) if needless(at)]:
        at = min(found, key=cost)
        one, two = parts[at], parts.pop(at + 1)
        parts[at] = [one[0], two[1], max(one[2], two[2])]
    return [[round(100 * y / len(reach), 1), round(right, 1)] for y, _, right in parts if y or right < 100 - STEP]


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
