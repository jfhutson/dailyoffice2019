import uuid
from itertools import combinations

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("b3a1f0c6-6d0e-4b53-9a53-0f3c1d7e8a30")

NAME = "additional_readings"
HYMNS = "office_hymns"
LINK = '<a href="{}" target="_blank" rel="noopener noreferrer">{}</a>'
TITLE = "Additional Readings and Hymns"
DESCRIPTION = (
    "Add hymns, and readings from outside Scripture, to the offices. Choose any of them. They are in English."
)
HYMNS_NAME = "Office hymns"
HYMNS_DESCRIPTION = "A hymn at each office, where the Prayer Book allows one"
# The readings of 0041, with their names in a list of several.
READINGS = [
    ("homilies", "Homilies"),
    ("sermons", "Sermons"),
    ("keble", "Poem from the <em>Christian Year</em>"),
    ("rule", "Rule of St. Benedict"),
    ("lives", "Lives of the Saints"),
]
# Every choice of readings, with hymns; those with the last of the readings come last, as in 0041.
OPTIONS = [
    (
        ", ".join([name for _, name in chosen] + [HYMNS_NAME]),
        "-".join([value for value, _ in chosen] + ["hymns"]),
        "" if chosen else HYMNS_DESCRIPTION,
    )
    for chosen in sorted(
        (chosen for count in range(len(READINGS) + 1) for chosen in combinations(READINGS, count)),
        key=lambda chosen: READINGS[-1] in chosen,
    )
]
# 0041 gave the choices without hymns the other letters. These are all that a link can hold as they are.
LETTERS = "abcdefghijklmnopwxyz0123456789-_"
# The app shows this inside Additional Readings and Hymns once hymns are chosen (NESTED_SETTINGS in
# app/src/helpers/settingsUiMetadata.js).
HYMNS_CHOICES = [
    (
        "Sarum hymns",
        "sarum",
        "The old office hymns, which change with the hour, the day, the season and the feast, from "
        + LINK.format("https://archive.org/details/englishhymnal00unse", "The English Hymnal (1906)")
        + " and "
        + LINK.format("https://archive.org/details/TheHymner", "The Hymner (1905)"),
    ),
    (
        "Bishop Ken’s hymns",
        "ken",
        "His "
        + LINK.format("https://archive.org/details/amanualprayersf03kengoog", "three hymns")
        + " for morning, evening and midnight, the same every day. He wrote none for the middle of the day, which "
        "keeps its Sarum hymn",
    ),
]


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    settings = apps.get_model("office", "Setting").objects.using(database)
    options = apps.get_model("office", "SettingOption").objects.using(database)

    readings = settings.filter(name=NAME).first()
    if readings is None or settings.filter(name=HYMNS).exists():
        return
    settings.filter(pk=readings.pk).update(title=TITLE, description=DESCRIPTION)
    first = options.filter(setting=readings).count()
    for index, (name, value, description) in enumerate(OPTIONS):
        options.create(
            uuid=owned_id(f"option:{NAME}:{value}"),
            setting=readings,
            order=first + index,
            name=name,
            description=description,
            value=value,
            abbreviation=LETTERS[index],
        )

    # After the settings that 0041 put below it, one for the office of each reading.
    after = settings.filter(name="saints_lives_office").first() or readings
    settings.filter(site=after.site, setting_type=after.setting_type, order__gt=after.order).update(
        order=F("order") + 1
    )
    hymns = settings.create(
        uuid=owned_id("setting:" + HYMNS),
        name=HYMNS,
        title="Which hymns",
        description="",
        site=after.site,
        setting_type=after.setting_type,
        order=after.order + 1,
        # Appended, so share links made before keep their meaning.
        setting_string_order=settings.aggregate(value=Max("setting_string_order"))["value"] + 1,
    )
    for index, (name, value, description) in enumerate(HYMNS_CHOICES):
        options.create(
            uuid=owned_id(f"option:{HYMNS}:{value}"),
            setting=hymns,
            order=index,
            name=name,
            description=description,
            value=value,
            abbreviation="AB"[index],
        )


def backward(apps, schema_editor):
    # Keep the settings: saved preferences and share links may use them, and
    # the previous application version ignores them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0041_additional_readings")]
    operations = [migrations.RunPython(forward, backward)]
