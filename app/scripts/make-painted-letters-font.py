"""Build the typeface that makes room for the painted alphabet's letters.

book.css draws a painted letter behind the text's own first letter. For that, the first letter's
box has to be a square as tall as a capital in every browser. So each letter of this font is a
solid square from the baseline to the cap height, which the CSS makes transparent. (An empty one
would not do: Chrome and Firefox measure the ink.) Quotation marks and brackets, which count as
part of the first letter, take no room.

Usage (needs pip install fonttools brotli):
    python scripts/make-painted-letters-font.py public/assets/fonts/PaintedLetters

Writes a .woff2 and a .woff.
"""

import string
import sys

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

UPM = 1000
MARKS = "\"'‘’“”‚„«»‹›()[]¿¡.,;:!?"

pen = TTGlyphPen(None)
pen.moveTo((0, 0))
for corner in ((0, UPM), (UPM, UPM), (UPM, 0)):
    pen.lineTo(corner)
pen.closePath()
square = pen.glyph()
glyphs = {".notdef": square, "letter": square, "mark": TTGlyphPen(None).glyph()}
font = FontBuilder(UPM, isTTF=True)
font.setupGlyphOrder(list(glyphs))
font.setupCharacterMap(
    {ord(letter): "letter" for letter in string.ascii_uppercase} | {ord(mark): "mark" for mark in MARKS}
)
font.setupGlyf(glyphs)
font.setupHorizontalMetrics({".notdef": (UPM, 0), "letter": (UPM, 0), "mark": (0, 0)})
font.setupHorizontalHeader(ascent=UPM, descent=0)
font.setupNameTable({"familyName": "Painted Letters", "styleName": "Regular", "psName": "PaintedLetters-Regular"})
font.setupOS2(
    sTypoAscender=UPM,
    sTypoDescender=0,
    sTypoLineGap=0,
    usWinAscent=UPM,
    usWinDescent=0,
    sCapHeight=UPM,
    sxHeight=UPM // 2,
    achVendID="NONE",
)
font.setupPost()
for flavor in ("woff2", "woff"):
    font.font.flavor = flavor
    font.save(f"{sys.argv[1]}.{flavor}")
