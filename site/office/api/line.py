"""Shared Line class and file_to_lines utility.

Extracted to break circular imports between office.api.views, office.api.views.index, and psalter.utils.
"""

import csv
import os
from distutils.util import strtobool
from itertools import groupby

from bs4 import BeautifulSoup

from office.api.translations import get_csv_suffix, is_chinese


class Line(dict):
    def __init__(
        self,
        content,
        line_type="congregation",
        indented=False,
        preface=None,
        extra_space_before=False,
        audio_heading_content=None,
        silence_before=None,
        silence_after=None,
        *args,
        **kwargs,
    ):
        # silence_before/silence_after are audio-only: extra seconds of silence
        # (decimals allowed) inserted around this item in the generated office
        # audio. They never affect the visual output.
        super().__init__(
            content=content,
            line_type=line_type,
            indented=indented,
            preface=preface,
            extra_space_before=extra_space_before,
            audio_heading_content=audio_heading_content,
            silence_before=silence_before,
            silence_after=silence_after,
            *args,
            **kwargs,
        )


def emphasis_segments(html, text):
    """Split a collect's plain text into [{"t": text, "em": bool}] from its HTML.

    Returns None when nothing is italic, or when the text is not the HTML's own
    words (a translation, say), so that the plain text is shown instead.
    """
    if not html or not text:
        return None
    characters = [
        (character, string.find_parent(["em", "i"]) is not None)
        for string in BeautifulSoup(html, "lxml").strings
        for character in string
    ]
    # The people's Amen is a line of its own (see Collect.text_no_tags).
    amen = " Amen."
    plain = "".join(character for character, _ in characters)
    while (index := plain.rfind(amen)) != -1:
        del characters[index : index + len(amen)]
        plain = plain[:index]
    plain = "".join(character for character, _ in characters)
    text = text.strip()
    start = plain.find(text)
    if start == -1:
        return None
    characters = characters[start : start + len(text)]
    if not any(em for _, em in characters):
        return None
    return [
        {"t": "".join(character for character, _ in group), "em": em}
        for em, group in groupby(characters, key=lambda item: item[1])
    ]


def collect_line(text, html=None):
    """The officiant's line of a collect.

    "content" stays plain because the audio is made from it and identified by
    it; "segments" carries the italics (names and pronouns to be supplied).
    """
    segments = emphasis_segments(html, text)
    return Line(text, "leader", **({"segments": segments} if segments else {}))


def file_to_lines(filename, language="english"):
    def process_row(row):
        result = {"content": row[0]}
        if len(row) > 1 and row[1]:
            result["line_type"] = row[1]
        result["indented"] = False
        if len(row) > 2:
            if row[2].lower() == "true":
                result["indented"] = "indent"
            else:
                result["indented"] = row[2]

        if len(row) > 3:
            if not row[3]:
                result["extra_space_before"] = False
            else:
                result["extra_space_before"] = bool(strtobool(row[3].lower()))
        # Optional audio-only silence padding (seconds, decimals allowed):
        # column 5 = silence_before, column 6 = silence_after.
        if len(row) > 4 and row[4].strip():
            try:
                result["silence_before"] = float(row[4])
            except ValueError:
                pass
        if len(row) > 5 and row[5].strip():
            try:
                result["silence_after"] = float(row[5])
            except ValueError:
                pass
        return result

    base_filename = filename.replace(".csv", "")
    suffix = get_csv_suffix(language)
    dir_path = os.path.join(os.path.dirname(os.path.realpath(__file__)), "texts")

    # Build list of filenames to try, in priority order
    candidates = []
    if suffix:
        candidates.append("{}{}.csv".format(base_filename, suffix))
        if is_chinese(language) and "_traditional" in base_filename:
            stripped = base_filename.replace("_traditional", "")
            candidates.append("{}{}.csv".format(stripped, suffix))
    candidates.append("{}.csv".format(base_filename))

    for try_filename in candidates:
        filepath = os.path.join(dir_path, try_filename)
        if os.path.exists(filepath):
            with open(filepath, encoding="utf-8") as csvfile:
                reader = csv.reader(
                    csvfile, quotechar='"', delimiter=",", quoting=csv.QUOTE_ALL, skipinitialspace=True
                )
                return [Line(**process_row(row)) for row in reader]
