"""
The parts of the office for which the Saint Aelfric Customary is a choice, each under a setting of its own.
"""

import uuid

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("9a3c5e21-7b4d-4c8f-b6e2-1f0d3a7c9e54")
LINK = (
    '<a href="https://saint-aelfric-customary.org/{}/" target="_blank" rel="noopener noreferrer">'
    "Saint Aelfric Customary</a>"
)
# Name, title, description, the default choice (name, value, description), and the Customary's: the page that directs
# it, and what it does.
SETTINGS = [
    (
        "office_opening_sentence",
        "Opening Sentence at Morning & Evening Prayer",
        "Choose the sentence of Scripture that begins Morning and Evening Prayer.",
        ("Prayer Book", "prayer_book", "By the season, and by the day of the week outside the seasons"),
        "table-of-contents",
        "the season’s sentence on Sundays and holy days, and one by the day of the week on other days",
    ),
    (
        "morning_prayer_creed",
        "Creed at Morning Prayer",
        "Choose the creed said after the lessons at Morning Prayer.",
        ("Apostles’ Creed", "apostles", "Every day"),
        "customary-morning-prayer",
        "the Athanasian Creed in place of the Apostles’ Creed on thirteen feasts, among them Christmas Day, Easter Day and Trinity Sunday",
    ),
    (
        "prayer_for_mission",
        "Prayer for Mission",
        "Choose which of the three Prayers for Mission is said at Morning and Evening Prayer.",
        ("Rotating", "rotating", "Each in turn, a different one every day"),
        "table-of-contents",
        "each on its own days of the week",
    ),
    (
        "occasional_prayers",
        "Occasional Prayers",
        "Add some of the Prayer Book’s Occasional Prayers after the collects at Morning and Evening Prayer.",
        ("Off", "off", "No added prayers"),
        "table-of-contents",
        "a few at each office, going through them all in two weeks; none at Morning Prayer on Wednesday and Friday, the days of the Great Litany",
    ),
    (
        "midday_collect",
        "Midday Prayer Collects",
        "Choose the collects said at Midday Prayer.",
        ("Two collects", "prayer_book", "The first and one of the others in turn, with their own on some feasts"),
        "customary-midday-prayer",
        "one collect, by the day of the week",
    ),
    (
        "compline_psalms",
        "Compline Psalms",
        "Choose the psalms said at Compline.",
        ("All four", "all", "Psalms 4, 31:1-6, 91 and 134 every night"),
        "customary-compline",
        "all four on Sunday, and two of them on each other night",
    ),
    (
        "compline_reading",
        "Compline Reading",
        "Choose the short reading at Compline.",
        ("Prayer Book", "prayer_book", "The four readings printed in Compline, by the day of the week"),
        "customary-compline",
        "a reading for each weekday, and on Sunday one for the season",
    ),
    (
        "compline_prayers",
        "Compline Collects",
        "Choose the collects said at Compline.",
        ("Three collects", "prayer_book", "Three each night, by the day of the week"),
        "customary-compline",
        "two each night: the collect of the day, and one of the two prayers that follow the collects",
    ),
]
CHOICE = "aelfric"
# The settings that held these together while the Customary was being written.
REPLACED = ["saint_aelfric_customary", "aelfric_occasional_prayers"]
# Shown right below this setting.
AFTER = "collects"


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    settings = apps.get_model("office", "Setting").objects.using(database)
    options = apps.get_model("office", "SettingOption").objects.using(database)

    settings.filter(name__in=REPLACED).delete()
    new = [row for row in SETTINGS if not settings.filter(name=row[0]).exists()]
    after = settings.filter(name=AFTER, site=1).first()
    if after is not None:
        site, setting_type, order = after.site, after.setting_type, after.order + 1
        settings.filter(site=site, setting_type=setting_type, order__gte=order).update(order=F("order") + len(new))
    else:
        site, setting_type = 1, 2
        last_order = settings.filter(site=site, setting_type=setting_type).aggregate(value=Max("order"))["value"]
        order = 0 if last_order is None else last_order + 1
    last_string = settings.aggregate(value=Max("setting_string_order"))["value"]
    # Appended, so share links made before keep their meaning.
    string_order = 0 if last_string is None else last_string + 1
    for position, (name, title, description, default, page, customary) in enumerate(new):
        setting = settings.create(
            uuid=owned_id("setting:" + name),
            name=name,
            title=title,
            description=description,
            site=site,
            setting_type=setting_type,
            order=order + position,
            setting_string_order=string_order + position,
        )
        choices = [default, ("Saint Aelfric Customary", CHOICE, f"From the {LINK.format(page)}: {customary}")]
        for index, (option_name, value, option_description) in enumerate(choices):
            options.create(
                uuid=owned_id(f"option:{name}:{value}"),
                setting=setting,
                order=index,
                name=option_name,
                description=option_description,
                value=value,
                abbreviation="AB"[index],
            )


def backward(apps, schema_editor):
    # Keep the settings: saved preferences and share links may use them, and the
    # previous application version ignores them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0040_saint_aelfric_customary")]
    operations = [migrations.RunPython(forward, backward)]
