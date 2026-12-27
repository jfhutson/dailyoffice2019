import uuid

from django.db import migrations
from django.db.models import Max

NAMESPACE = uuid.UUID("5b0f5a43-7c1e-4b55-9d0e-1979d0c1a179")

OFFICE_OPTIONS = [
    (
        "2019 Lectionary",
        "2019",
        "The psalms and readings of the 2019 Book of Common Prayer, by the Psalter Cycle and Reading Cycle above",
    ),
    (
        "1979 Lectionary, Two Readings",
        "1979-2",
        "The two-year Daily Office Lectionary of the 1979 Book of Common Prayer (TEC), with two of the day’s three readings, as its rubric directs when both Morning and Evening Prayer are said",
    ),
    (
        "1979 Lectionary, Three Readings",
        "1979-3",
        "The two-year Daily Office Lectionary of the 1979 Book of Common Prayer (TEC), with all three of the day’s readings, for when only one of Morning and Evening Prayer is said",
    ),
]

# (name, title, description, options as (name, value, description))
SETTINGS = [
    (
        "alternative_lectionaries",
        "Alternative Lectionaries",
        "Use the lectionary of the 2019 Book of Common Prayer at every office, or choose another lectionary for Morning, Midday and Evening Prayer, each on its own, such as the two-year Daily Office Lectionary of the 1979 Book of Common Prayer (TEC).",
        [
            (
                "Off",
                "off",
                "The psalms and readings of the 2019 Book of Common Prayer at every office, as set above",
            ),
            ("On", "on", "Choose the lectionary for each office below"),
        ],
    ),
    (
        "morning_prayer_lectionary",
        "Morning Prayer Lectionary",
        "The psalms and readings at Morning Prayer.",
        OFFICE_OPTIONS,
    ),
    (
        "midday_prayer_lectionary",
        "Midday Prayer Lectionary",
        "The reading at Midday Prayer.",
        [
            (
                "2019 Prayer Book",
                "2019",
                "One of the short passages of Scripture printed in Midday Prayer in the 2019 Book of Common Prayer",
            ),
            (
                "Midday Supplement to the 1979 Lectionary",
                "1979-supplement",
                "Readings, Monday to Saturday, of every part of the Bible and the Apocrypha that the 1979 Daily Office Lectionary leaves out, so that, read beside it at Morning and Evening Prayer, you read the entire Bible in two years. Sundays, and the few days without a supplementary reading, keep the usual passage.",
            ),
        ],
    ),
    (
        "evening_prayer_lectionary",
        "Evening Prayer Lectionary",
        "The psalms and readings at Evening Prayer.",
        OFFICE_OPTIONS,
    ),
    (
        "lectionary_1979_psalms",
        "Psalms with the 1979 Lectionary",
        "The psalms at an office that uses the 1979 lectionary.",
        [
            ("1979 Psalms", "1979", "The psalms the 1979 lectionary appoints for the day"),
            ("Psalter Cycle", "cycle", "The psalms of the 60- or 30-day Psalter Cycle above"),
        ],
    ),
]

# An earlier version of this migration put the 1979 lectionary in the Psalter
# Cycle and in a "Daily Office Lectionary" setting.
EARLIER_PSALTER_DESCRIPTION = (
    "During Morning and Evening Prayer, pray through all the Psalms either every <strong>60 days</strong> (fewer psalms per day) or once every <strong>30 days</strong> (more psalms per day).",
    "During Morning and Evening Prayer, pray through all the Psalms either every <strong>60 days</strong> (fewer psalms per day) or once every <strong>30 days</strong> (more psalms per day), or pray the psalms appointed for each day in the <strong>Daily Office Lectionary of the 1979 Book of Common Prayer</strong>.",
)
BCP_2019 = ", as appointed in the 2019 Book of Common Prayer"


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def undo_earlier_version(settings, options):
    settings.filter(uuid=owned_id("setting"), name="daily_office_lectionary").delete()
    for psalter in settings.filter(name="psalter", site=1):
        options.filter(setting=psalter, uuid=owned_id("psalter-option:" + str(psalter.pk))).delete()
    settings.filter(name="psalter", site=1, description=EARLIER_PSALTER_DESCRIPTION[1]).update(
        description=EARLIER_PSALTER_DESCRIPTION[0]
    )
    for days in (60, 30):
        plain = f"Pray through the psalms once every {days} days"
        options.filter(setting__name="psalter", setting__site=1, value=str(days), description=plain + BCP_2019).update(
            description=plain
        )


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    Setting = apps.get_model("office", "Setting")
    Option = apps.get_model("office", "SettingOption")
    settings = Setting.objects.using(database)
    options = Option.objects.using(database)

    undo_earlier_version(settings, options)

    for name, title, description, choices in SETTINGS:
        if settings.filter(name=name).exists():
            continue
        # After the other Daily Office settings, so after Apocrypha Readings among the readings.
        last_order = settings.filter(site=1, setting_type=1).aggregate(value=Max("order"))["value"]
        last_string = settings.aggregate(value=Max("setting_string_order"))["value"]
        setting = settings.create(
            uuid=owned_id("setting:" + name),
            name=name,
            title=title,
            description=description,
            site=1,
            setting_type=1,
            order=0 if last_order is None else last_order + 1,
            setting_string_order=0 if last_string is None else last_string + 1,
        )
        for order, (option_name, value, option_description) in enumerate(choices):
            options.create(
                uuid=owned_id(f"option:{name}:{value}"),
                setting=setting,
                order=order,
                name=option_name,
                description=option_description,
                value=value,
                abbreviation="ABCDEFGHIJKLMNOPQRSTUVWXYZ"[order],
            )


def backward(apps, schema_editor):
    # Keep the settings: saved preferences and share links may use them, and
    # the previous application version ignores them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]
    operations = [migrations.RunPython(forward, backward)]
