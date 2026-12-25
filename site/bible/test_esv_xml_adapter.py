"""The verses the ESV adapter reads for a citation."""

import re

from django.test import SimpleTestCase

from bible.esv_xml_adapter import ESV_CANON, ESVXMLAdapter


def verses(passage):
    """The verse numbers shown in the passage, without their letters ("24a")."""
    return [int(number) for number in re.findall(r'<sup class="verse-num">(\d+)', ESVXMLAdapter(passage).get_html())]


class VersesReadTests(SimpleTestCase):
    def test_no_chapter_is_longer_than_the_canon_has_it(self):
        """Otherwise the end of a whole chapter would be left out."""
        files, checked = ESVXMLAdapter.BOOK_NAME_MAP, 0
        for name, _, _, lengths, _ in ESV_CANON.books.values():
            if name not in files:
                self.assertEqual(name, "Additions to Esther")
                continue
            xml = (ESVXMLAdapter.ESV_DIR / files[name]).read_text(encoding="utf-8")
            chapter = 0
            for new_chapter, attributes in re.findall(r'<chapter num="(\d+)"|<verse ([^>]*)>', xml):
                if new_chapter:
                    chapter = int(new_chapter)
                    continue
                number = re.search(r'altnum="(\d+)' if name == "II Esdras" else r'\bnum="(\d+)', attributes)
                if number:
                    self.assertLessEqual(int(number[1]), lengths[chapter - 1], f"{name} {chapter}")
                    checked += 1
        self.assertGreater(checked, 30000)

    def test_a_whole_chapter_is_read_to_its_end(self):
        for passage, last in (
            ("III John 1-15", 15),
            ("Judith 8", 36),
            ("Judith 15", 14),
            ("Sirach 1", 30),
            ("Sirach 10", 31),
            ("Sirach 17", 32),
            ("Sirach 34", 31),
            ("Wisdom 8", 21),
            ("Genesis 1", 31),
        ):
            with self.subTest(passage):
                read = verses(passage)
                self.assertEqual((read[0], read[-1]), (1, last))

    def test_a_passage_near_the_end_of_a_long_chapter(self):
        """It used to be read as the whole book, or left out of a list of verses."""
        self.assertEqual(verses("Sirach 24:30-34"), [30, 31, 32, 33, 34])
        self.assertEqual(verses("Sirach 34:1-2, 26-27"), [1, 2, 26, 27])

    def test_ii_esdras_7(self):
        """Its verses 106 to 140 are also numbered 36 to 70."""
        self.assertEqual(verses("II Esdras 7:34-37"), [34, 35, 36, 37])
        self.assertEqual(verses("II Esdras 7:104-107"), [104, 105, 106, 107])
        self.assertEqual(verses("II Esdras 7"), list(range(1, 141)))
