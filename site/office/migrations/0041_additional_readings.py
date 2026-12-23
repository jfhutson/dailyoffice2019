import uuid
from itertools import combinations

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("b3a1f0c6-6d0e-4b53-9a53-0f3c1d7e8a30")

NAME = "additional_readings"
LINK = '<a href="{}" target="_blank" rel="noopener noreferrer">{}</a>'
CATENA = ", ".join(
    LINK.format(url, book)
    for url, book in (
        ("https://ccel.org/ccel/aquinas/catena1", "Matthew"),
        ("https://ccel.org/ccel/aquinas/catena2", "Mark"),
        ("https://isidore.co/aquinas/english/CALuke.htm", "Luke"),
        ("https://isidore.co/aquinas/english/CAJohn.htm", "John"),
    )
)
DESCRIPTION = (
    "Add readings from outside Scripture to Morning and Evening Prayer. Choose any of them. They are in English."
)
# Each source: its value, its name, the name in a list of several, and its description.
SOURCES = [
    (
        "fathers",
        "Church Fathers on the Gospels",
        "Church Fathers",
        "After a Gospel lesson, a short comment on it by one of the Church Fathers, from the Catena Aurea of "
        f"St. Thomas Aquinas ({CATENA})",
    ),
    (
        "homilies",
        "Homilies from Matins",
        "Homilies",
        "After a Gospel lesson, the homily by one of the Church Fathers that was read with it at Matins, from the "
        + LINK.format("https://archive.org/details/romanbreviaryref01cathuoft", "Roman Breviary")
        + ", where there is one",
    ),
    (
        "keble",
        "The Christian Year",
        "Christian Year",
        "On Sundays and holy days, John Keble’s poem for the day at the end of Evening Prayer, from "
        + LINK.format("https://www.gutenberg.org/ebooks/4272", "The Christian Year"),
    ),
    (
        "rule",
        "Rule of St. Benedict",
        "Rule of St. Benedict",
        "The day’s portion at the end of Morning Prayer, nearest its traditional place, after Prime. The whole Rule is "
        "read three times a year, in "
        + LINK.format("https://www.gutenberg.org/ebooks/50040", "Leonard J. Doyle’s translation"),
    ),
]
# A setting holds one value, so there is an option for every choice of sources. The app shows a checkbox for each
# source (MULTI_CHOICE_SETTINGS in app/src/helpers/settingsUiMetadata.js).
OPTIONS = [("Off", "off", "Only the appointed lessons")] + [
    (
        chosen[0][1] if count == 1 else ", ".join(source[2] for source in chosen),
        "-".join(source[0] for source in chosen),
        chosen[0][3] if count == 1 else "",
    )
    for count in range(1, len(SOURCES) + 1)
    for chosen in combinations(SOURCES, count)
]
# Shown right below this setting.
AFTER = "reading_headings"


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    settings = apps.get_model("office", "Setting").objects.using(database)
    options = apps.get_model("office", "SettingOption").objects.using(database)

    if settings.filter(name=NAME).exists():
        return
    after = settings.filter(name=AFTER, site=1).first()
    if after is not None:
        site, setting_type, order = after.site, after.setting_type, after.order + 1
        settings.filter(site=site, setting_type=setting_type, order__gte=order).update(order=F("order") + 1)
    else:
        site, setting_type = 1, 2
        last_order = settings.filter(site=site, setting_type=setting_type).aggregate(value=Max("order"))["value"]
        order = 0 if last_order is None else last_order + 1
    last_string = settings.aggregate(value=Max("setting_string_order"))["value"]
    setting = settings.create(
        uuid=owned_id("setting:" + NAME),
        name=NAME,
        title="Additional Readings",
        description=DESCRIPTION,
        site=site,
        setting_type=setting_type,
        order=order,
        # Appended, so share links made before keep their meaning.
        setting_string_order=0 if last_string is None else last_string + 1,
    )
    for index, (name, value, description) in enumerate(OPTIONS):
        options.create(
            uuid=owned_id(f"option:{NAME}:{value}"),
            setting=setting,
            order=index,
            name=name,
            description=description,
            value=value,
            abbreviation="ABCDEFGHIJKLMNOPQRSTUVWXYZ"[index],
        )


def backward(apps, schema_editor):
    # Keep the setting: saved preferences and share links may use it, and the
    # previous application version ignores it.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0040_daily_examen")]
    operations = [migrations.RunPython(forward, backward)]
