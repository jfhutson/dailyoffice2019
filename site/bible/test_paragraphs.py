from django.test import SimpleTestCase

from bible.paragraphs import add_paragraphs, esv_paragraph_starts, esv_paragraphs, start_chapter

# OremusBibleBrowser's HTML for II Esdras 2:48-3:13, shortened.
AV = (
    '<p><sup class="ww vnumVis">48&nbsp;</sup>Then the angel said unto me, Go thy way.'
    '<br/><span class="cc vnumVis">3</span>In the thirtieth year after the ruin of the city I was in Babylon: '
    "<sup>2&nbsp;</sup>For I saw the desolation of Sion. "
    "<sup>11&nbsp;</sup>Nevertheless one of them thou leftest, namely, Noah. "
    "<sup>12&nbsp;</sup>And it happened, that when they that dwelt upon the earth began to multiply. "
    "<sup>13&nbsp;</sup>Now when they lived so wickedly before thee.</p>"
)


class StartChapterTests(SimpleTestCase):
    def test_reads_the_first_chapter(self):
        self.assertEqual(start_chapter("II Esdras 2:48-3:36"), 2)
        self.assertEqual(start_chapter("Judith 14"), 14)
        self.assertEqual(start_chapter("2 Esdras 7:1-18"), 7)
        self.assertIsNone(start_chapter("Prologue"))


class ESVParagraphStartsTests(SimpleTestCase):
    def test_finds_the_verse_beginning_each_paragraph(self):
        html = (
            '<h3 class="passage-heading">Heading</h3>'
            '<p>\n<sup class="verse-num">48</sup> Then the angel said.</p>'
            '<p>\n<sup class="verse-num">1</sup> In the thirtieth year,\n<sup class="verse-num">2</sup> because.</p>'
            '<p>\n<sup class="verse-num">12</sup> When those who lived.</p>'
        )
        self.assertEqual(esv_paragraph_starts(html, 2), {(2, 48), (3, 1), (3, 12)})

    def test_counts_poetry_as_a_paragraph(self):
        html = (
            '<div class="block-indent"><div class="poetry">'
            '<sup class="verse-num">1</sup> <span class="line">All wisdom comes from the Lord</span><br/>'
            '<sup class="verse-num">2</sup> <span class="line">The sand of the sea</span><br/>'
            "</div></div>"
        )
        self.assertEqual(esv_paragraph_starts(html, 1), {(1, 1)})

    def test_leaves_out_a_paragraph_begun_within_a_verse(self):
        html = '<p><sup class="verse-num">4</sup> He said,</p><p>"Go now.<sup class="verse-num">5</sup> And.</p>'
        self.assertEqual(esv_paragraph_starts(html, 1), {(1, 4)})

    def test_reads_the_esv_files(self):
        from bible.esv_xml_adapter import ESVXMLAdapter

        html = ESVXMLAdapter("II Esdras 2:48-3:36").get_html()
        self.assertEqual(esv_paragraph_starts(html, 2), {(2, 48), (3, 1), (3, 12), (3, 20), (3, 28)})


class AddParagraphsTests(SimpleTestCase):
    def test_breaks_the_text_where_the_esv_does(self):
        html = add_paragraphs(AV, {(2, 48), (3, 1), (3, 12)}, [2])
        self.assertEqual(html.count("<p"), 3)
        self.assertIn('Go thy way.</p><p class="paragraph-break"><span class="cc vnumVis">3</span>', html)
        self.assertIn('Noah. </p><p class="paragraph-break"><sup>12&nbsp;</sup>', html)
        self.assertNotIn("<br/>", html)

    def test_follows_chapters_across_passages(self):
        two = (
            '<p><sup class="ww vnumVis">1&nbsp;</sup>One. <sup>2&nbsp;</sup>Two.</p> '
            '<p><sup class="ww vnumVis">18&nbsp;</sup>Eighteen. <sup>19&nbsp;</sup>Nineteen.</p>'
        )
        # 1:2 begins a paragraph; 5:19 would, but the second passage is chapter 1.
        html = add_paragraphs(two, {(1, 2), (5, 19)}, [1, 1])
        self.assertEqual(html.count('class="paragraph-break"'), 1)
        self.assertIn('One. </p><p class="paragraph-break"><sup>2&nbsp;</sup>', html)

    def test_does_not_break_before_a_passage(self):
        self.assertEqual(add_paragraphs(AV, {(2, 48)}, [2]), AV)

    def test_is_left_alone_the_second_time(self):
        once = esv_paragraphs(AV, ["II Esdras 2:48-3:13"])
        self.assertEqual(once.count('class="paragraph-break"'), 2)
        self.assertEqual(esv_paragraphs(once, ["II Esdras 2:48-3:13"]), once)

    def test_leaves_a_passage_the_esv_cannot_give(self):
        self.assertEqual(esv_paragraphs(AV, ["Prologue"]), AV)
