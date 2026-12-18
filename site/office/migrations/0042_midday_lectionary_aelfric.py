import uuid

from django.db import migrations

NAMESPACE = uuid.UUID("7d2a51c4-3f0e-4b8e-9c61-0a4e1f5c2d42")

SETTING = "midday_prayer_lectionary"
CUSTOMARY = (
    '<a href="https://saint-aelfric-customary.org/customary-midday-prayer/" target="_blank" '
    'rel="noopener noreferrer">Saint Aelfric Customary</a>'
)
WEEK = (
    "John 12:31-32 on Saturday and Sunday, 2 Corinthians 5:17-18 from Monday to Wednesday, "
    "and Malachi 1:11 on Thursday and Friday"
)
# (value, name, description, order, abbreviation)
NEW_OPTIONS = [
    (
        "aelfric-week",
        "Saint Aelfric Customary, by the Week",
        "The three short passages printed in Midday Prayer in the 2019 Book of Common Prayer, divided across the "
        "week as the " + CUSTOMARY + " directs: " + WEEK,
        1,
        "C",
    ),
    (
        "aelfric-supplement",
        "Saint Aelfric Customary Supplemental Lectionary",
        "The Supplemental Lectionary of the "
        + CUSTOMARY
        + ": a reading for each date, with lessons for the chief holy days, from the books and chapters that the "
        "Daily Office Lectionary of the 2019 Book of Common Prayer leaves out, among them much of the Apocrypha. "
        "Days without one take the three short passages divided across the week as the Customary directs.",
        2,
        "D",
    ),
]
SUPPLEMENT_1979 = "1979-supplement"
SUPPLEMENT_1979_DESCRIPTION = (
    "Readings, Monday to Saturday, of every part of the Bible and the Apocrypha that the 1979 Daily Office "
    "Lectionary leaves out, so that, read beside it at Morning and Evening Prayer, you read the entire Bible in two "
    'years (<a href="/midday-supplement-1979">see the readings</a>). Sundays, and the few days without a '
    "supplementary reading, take the three short passages divided across the week as the " + CUSTOMARY + " directs."
)


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    Setting = apps.get_model("office", "Setting")
    Option = apps.get_model("office", "SettingOption")
    for setting in Setting.objects.using(database).filter(name=SETTING):
        options = Option.objects.using(database).filter(setting=setting)
        options.filter(value=SUPPLEMENT_1979).update(order=3, description=SUPPLEMENT_1979_DESCRIPTION)
        for value, name, description, order, abbreviation in NEW_OPTIONS:
            if options.filter(value=value).exists():
                continue
            taken = set(options.values_list("abbreviation", flat=True))
            if abbreviation in taken:
                abbreviation = next(letter for letter in "ABCDEFGHIJKLMNOPQRSTUVWXYZ" if letter not in taken)
            Option.objects.using(database).create(
                uuid=owned_id(f"option:{setting.pk}:{value}"),
                setting=setting,
                order=order,
                name=name,
                description=description,
                value=value,
                abbreviation=abbreviation,
            )


def backward(apps, schema_editor):
    # Keep the options: saved preferences and share links may use them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0041_midday_prayer_psalms")]
    operations = [migrations.RunPython(forward, backward)]
