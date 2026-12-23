"""
Where the Gloria Patri is said in the psalms of the Daily Office, by the
``gloria_patri`` setting: after the last psalm, or after each psalm and each
section of Psalm 119. The Prayer Book allows either (BCP 2019, p. 734).
Family Prayer has a single psalm, so the setting changes nothing there.
"""

SETTING = "gloria_patri"
EACH = "each"


def _line_type(line):
    return (line.get("line_type") or "").strip()


def after_each_psalm(lines, gloria):
    """The psalms' lines with ``gloria`` after each psalm and each section of Psalm 119.

    A psalm starts with a heading; a section of Psalm 119 is a subheading after its verses have begun."""
    result = []
    verses = False
    for line in lines:
        line_type = _line_type(line)
        if line_type == "heading" or (line_type == "subheading" and verses):
            if verses:
                result += [dict(each) for each in gloria]
            verses = False
        elif line_type in ("congregation", "leader"):
            verses = True
        result.append(line)
    return result + gloria


def with_gloria(settings, lines, gloria):
    """The psalms' lines with ``gloria`` where the reader's settings have it."""
    if settings.get(SETTING) == EACH:
        return after_each_psalm(lines, gloria)
    return lines + gloria
