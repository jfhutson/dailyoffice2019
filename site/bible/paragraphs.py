"""
Paragraphs for the King James Version text from Oremus (the "av" source).

Bible Gateway's KJV has no Apocrypha, so those readings come from Oremus, which sends one verse per line and no
paragraphs; OremusBibleBrowser joins the lines into a single paragraph. Here the text is broken into paragraphs
where the ESV, whose XML files cover every book, begins one.
"""

import re

from bs4 import BeautifulSoup, NavigableString

# Oremus marks the first verse of a chapter with the chapter number and every other verse with a <sup>; the first
# verse of a passage keeps its "ww vnumVis" class (OremusBibleBrowser._set_html drops the others).
AV_VERSE = re.compile(
    r'<span class="cc vnumVis">(?P<chapter>\d+)</span>'
    r'|<sup(?: class="[^"]*")?>(?P<verse>\d+)(?:&nbsp;|\xa0|\s)*</sup>'
)
AV_TOKEN = re.compile(r"<p\b[^>]*>|" + AV_VERSE.pattern)
LINE_BREAK_BEFORE = re.compile(r"<br\s*/?>\s*$")

# A paragraph begun here, which a later pass does not take for the start of a passage.
PARAGRAPH = '</p><p class="paragraph-break">'
PARAGRAPH_CLASS = "paragraph-break"


def start_chapter(passage):
    """The chapter a citation such as "II Esdras 2:48-3:36" or "Judith 14" begins with."""
    match = re.match(r"^.*?[A-Za-z]\s+(\d+)", passage.strip())
    return int(match.group(1)) if match else None


def esv_paragraph_starts(esv_html, first_chapter):
    """
    The verses, as (chapter, verse), that begin a paragraph or a passage of poetry in the ESV's HTML for a passage
    that begins in first_chapter. A paragraph that begins within a verse is left out.
    """
    soup = BeautifulSoup(esv_html, "html.parser")
    starts = set()
    seen_blocks = set()
    chapter = first_chapter
    last_verse = 0
    for sup in soup.find_all("sup", class_="verse-num"):
        number = re.match(r"\d+", sup.get_text().strip())
        if not number:
            continue
        verse = int(number.group())
        if verse <= last_verse:
            chapter += 1
        last_verse = verse
        block = _block(sup)
        if block is None or id(block) in seen_blocks:
            continue
        seen_blocks.add(id(block))
        if not _text_before(block, sup):
            starts.add((chapter, verse))
    return starts


def _block(tag):
    for parent in tag.parents:
        if parent.name == "p" or (parent.name == "div" and "poetry" in (parent.get("class") or [])):
            return parent
    return None


def _text_before(block, sup):
    for node in block.descendants:
        if node is sup:
            return False
        if isinstance(node, NavigableString) and node.strip():
            return True
    return False


def add_paragraphs(av_html, starts, chapters):
    """
    The Oremus text with a paragraph begun before each verse in starts. The text may join several passages, each
    in its own <p>, which begin in the given chapters, in order.
    """
    tokens = list(AV_TOKEN.finditer(av_html))

    # Each <p> that holds a verse, other than one begun here, starts a passage.
    passages = 0
    new_passage = False
    for token in tokens:
        if token.group().startswith("<p"):
            new_passage = PARAGRAPH_CLASS not in token.group()
        elif new_passage:
            passages += 1
            new_passage = False
    by_passage = passages == len(chapters)

    out = []
    position = 0
    passage = -1
    chapter = chapters[0] if chapters else None
    first = True
    new_passage = False
    for token in tokens:
        if token.group().startswith("<p"):
            new_passage = PARAGRAPH_CLASS not in token.group()
            continue
        if new_passage:
            passage += 1
            if by_passage:
                chapter = chapters[passage]
            first = True
            new_passage = False
        if token.group("chapter"):
            chapter = int(token.group("chapter"))
            verse = 1
        else:
            verse = int(token.group("verse"))
        if not first and chapter is not None and (chapter, verse) in starts:
            before = LINE_BREAK_BEFORE.sub("", av_html[position : token.start()])
            out.append(before + PARAGRAPH)
            position = token.start()
        first = False
    out.append(av_html[position:])
    return "".join(out)


def has_paragraphs(av_html):
    return PARAGRAPH_CLASS in av_html


def esv_paragraphs(av_html, passages):
    """
    The Oremus text for the given passages (the citations fetched one by one, as import_scripture does), broken
    into paragraphs where the ESV begins one. Text already broken, or a passage the ESV files cannot give, is
    returned as it was.
    """
    if not av_html or has_paragraphs(av_html):
        return av_html
    from bible.sources import PassageNotFoundException, get_esv_xml_adapter

    adapter = get_esv_xml_adapter()
    starts = set()
    chapters = []
    for passage in passages:
        chapter = start_chapter(passage)
        if chapter is None:
            return av_html
        chapters.append(chapter)
        try:
            starts |= esv_paragraph_starts(adapter(passage).get_html(), chapter)
        except (Exception, PassageNotFoundException):
            return av_html
    return add_paragraphs(av_html, starts, chapters)
