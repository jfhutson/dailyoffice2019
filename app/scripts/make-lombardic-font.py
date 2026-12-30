"""Build the drop-cap font: only Junicode's Lombardic capitals, and its cross.

Junicode (https://github.com/psb1558/Junicode-font) is by Peter S. Baker and
licensed under the SIL Open Font License 1.1; see
public/assets/fonts/Junicode-OFL.txt. The drop caps use its Semibold weight.

Usage (needs fontTools and brotli: pip install fonttools brotli):
    python3 scripts/make-lombardic-font.py Junicode-SemiBold.ttf \
        public/assets/fonts/JunicodeLombardic.woff2

A-Z and a-z both map to the Lombardic capitals (Junicode's ss11 alternates),
so the font works as an initial without OpenType features. It also keeps
Junicode's cross (U+2720, the sign of the cross), which the Kindle's own fonts
lack. A .woff and a .ttf copy are written beside the .woff2; the e-book embeds
the .ttf, the only one of the three that Kindle accepts. The .ttf also gets a
blank for U+00A0 (levelSpeaker in src/helpers/ebook.js). To add it to a .ttf that
has none, without Junicode at hand:
    python3 scripts/make-lombardic-font.py --blank \
        public/assets/fonts/JunicodeLombardic.ttf
"""
import string
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph


def add_blank(font):
    glyph = "uni00A0"
    order = font.getGlyphOrder() + [glyph]
    font.setGlyphOrder(order)
    font["glyf"].glyphs[glyph] = Glyph()
    font["glyf"].glyphOrder = order
    font["hmtx"][glyph] = (250, 0)
    for table in font["cmap"].tables:
        if table.isUnicode():
            table.cmap[0xA0] = glyph


if sys.argv[1] == "--blank":
    font = TTFont(sys.argv[2])
    if 0xA0 in font.getBestCmap():
        raise SystemExit("it has the blank already")
    add_blank(font)
    font.save(sys.argv[2])
    raise SystemExit(0)

source, output = sys.argv[1], sys.argv[2]
font = TTFont(source)
order = set(font.getGlyphOrder())
mapping = {}
for letter in string.ascii_uppercase:
    glyph = f"{letter}.lombardic"
    if glyph not in order:
        raise SystemExit(f"missing {glyph}")
    mapping[ord(letter)] = glyph
    mapping[ord(letter.lower())] = glyph
CROSS = 0x2720
cross = font.getBestCmap().get(CROSS)
if cross is None:
    raise SystemExit("missing U+2720")
mapping[CROSS] = cross
for table in font["cmap"].tables:
    if table.isUnicode():
        table.cmap = dict(mapping)

options = subset.Options()
options.flavor = "woff2"
options.layout_features = []
options.name_IDs = ["*"]
options.notdef_outline = True
options.glyph_names = False
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=list(mapping))
subsetter.subset(font)

family = "Junicode Lombardic"
name = font["name"]
for record in list(name.names):
    if record.nameID in (1, 16):
        record.string = family
    elif record.nameID in (4,):
        record.string = family
    elif record.nameID == 6:
        record.string = "JunicodeLombardic-Regular"
    elif record.nameID in (2, 17):
        record.string = "Regular"
name.names = [r for r in name.names if r.nameID not in (3,)]
font.flavor = "woff2"
font.save(output)
font.flavor = "woff"
font.save(output[: -len(".woff2")] + ".woff")
font.flavor = None
add_blank(font)
font.save(output[: -len(".woff2")] + ".ttf")
print(output)
