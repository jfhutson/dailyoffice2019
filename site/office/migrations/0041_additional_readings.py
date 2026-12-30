import uuid
from itertools import combinations

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("b3a1f0c6-6d0e-4b53-9a53-0f3c1d7e8a30")

NAME = "additional_readings"
LINK = '<a href="{}" target="_blank" rel="noopener noreferrer">{}</a>'
DESCRIPTION = "Add readings from outside Scripture to the offices. Choose any of them. They are in English."
# Each source: its value, its name, the name in a list of several, and its description.
SOURCES = [
    (
        "homilies",
        "Homilies on the Gospel",
        "Homilies",
        "After a Gospel lesson at any office, a homily by one of the Church Fathers: the one that was read with it at "
        "Matins, from the "
        + LINK.format("https://archive.org/details/romanbreviaryref01cathuoft", "Roman Breviary")
        + ", or else an excerpt from St. John Chrysostom on Matthew, St. Cyril of Alexandria on Luke or St. Augustine on "
        "John. After a lesson from Mark, it is often a homily on the same story in another Gospel",
    ),
    (
        "sermons",
        "Sermons for the Day",
        "Sermons",
        "After the lessons of an office, the sermon or other writing of one of the Church Fathers that was read at Matins "
        "on the Sunday, holy day or commemoration kept, from the "
        + LINK.format("https://archive.org/details/romanbreviaryref01cathuoft", "Roman Breviary")
        + ", where there is one",
    ),
    (
        "keble",
        "Poem from the <em>Christian Year</em>",
        "Poem from the <em>Christian Year</em>",
        "On Sundays and holy days, John Keble’s poem for the day kept, at the end of an office, from "
        + LINK.format("https://www.gutenberg.org/ebooks/4272", "The Christian Year"),
    ),
    (
        "rule",
        "Rule of St. Benedict",
        "Rule of St. Benedict",
        "The day’s portion at the end of an office. The whole Rule is read three times a year, in "
        + LINK.format("https://www.gutenberg.org/ebooks/50040", "Leonard J. Doyle’s translation"),
    ),
    (
        "lives",
        "Lives of the Saints",
        "Lives of the Saints",
        "At the end of an office, the life of the saint kept that was read at Matins, from the "
        + LINK.format("https://archive.org/details/romanbreviaryref01cathuoft", "Roman Breviary")
        + ", where there is one. Many include legends",
    ),
]
# A setting holds one value, so there is an option for every choice of sources. The app shows a checkbox for each
# source (MULTI_CHOICE_SETTINGS in app/src/helpers/settingsUiMetadata.js).
OPTIONS = [("Off", "off", "Only the appointed lessons")] + [
    (
        chosen[0][1] if len(chosen) == 1 else ", ".join(source[2] for source in chosen),
        "-".join(source[0] for source in chosen),
        chosen[0][3] if len(chosen) == 1 else "",
    )
    # Those with the last source come last, so the letters of the others stay as they were before it was added.
    for chosen in sorted(
        (chosen for count in range(1, len(SOURCES) + 1) for chosen in combinations(SOURCES, count)),
        key=lambda chosen: SOURCES[-1] in chosen,
    )
]
# A share link has one letter for each setting. The hymns that can be added to this one (branch hymns-with-readings)
# have the letters a to p.
LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZqrstuvwxyz"
MORNING = ("Morning Prayer", "morning_prayer", "")
MIDDAY = ("Midday Prayer", "midday_prayer", "")
EVENING = ("Evening Prayer", "evening_prayer", "")
COMPLINE = ("Compline", "compline", "")
# The app shows each of these inside Additional Readings once its source is chosen (NESTED_SETTINGS in
# app/src/helpers/settingsUiMetadata.js).
SETTINGS = [
    (NAME, "Additional Readings", DESCRIPTION, OPTIONS),
    (
        "matins_sermons_office",
        "Office for the sermon for the day",
        "",
        [MORNING, MIDDAY, EVENING, COMPLINE],
    ),
    (
        "christian_year_office",
        "Office for the poem from the <em>Christian Year</em>",
        "",
        [MORNING, MIDDAY, EVENING, COMPLINE],
    ),
    (
        "rule_of_benedict_office",
        "Office for the Rule of St. Benedict",
        "",
        [
            ("Morning Prayer", "morning_prayer", "Nearest its traditional place, after Prime"),
            MIDDAY,
            EVENING,
            COMPLINE,
        ],
    ),
    (
        "saints_lives_office",
        "Office for the lives of the saints",
        "",
        [MORNING, MIDDAY, EVENING, COMPLINE],
    ),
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
        settings.filter(site=site, setting_type=setting_type, order__gte=order).update(
            order=F("order") + len(SETTINGS)
        )
    else:
        site, setting_type = 1, 2
        last_order = settings.filter(site=site, setting_type=setting_type).aggregate(value=Max("order"))["value"]
        order = 0 if last_order is None else last_order + 1
    last_string = settings.aggregate(value=Max("setting_string_order"))["value"]
    next_string = 0 if last_string is None else last_string + 1
    for position, (name, title, description, choices) in enumerate(SETTINGS):
        setting = settings.create(
            uuid=owned_id("setting:" + name),
            name=name,
            title=title,
            description=description,
            site=site,
            setting_type=setting_type,
            order=order + position,
            # Appended, so share links made before keep their meaning.
            setting_string_order=next_string + position,
        )
        for index, (option_name, value, option_description) in enumerate(choices):
            options.create(
                uuid=owned_id(f"option:{name}:{value}"),
                setting=setting,
                order=index,
                name=option_name,
                description=option_description,
                value=value,
                abbreviation=LETTERS[index],
            )


def backward(apps, schema_editor):
    # Keep the settings: saved preferences and share links may use them, and
    # the previous application version ignores them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0040_daily_examen")]
    operations = [migrations.RunPython(forward, backward)]
