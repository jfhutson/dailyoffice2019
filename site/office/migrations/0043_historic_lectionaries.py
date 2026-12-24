import uuid

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("3e8c1d7a-5b2f-4c9e-8a14-1928a1945e05")

# New choices of the Morning and Evening Prayer Lectionary settings (office/historic_lectionaries.py).
OFFICE_SETTINGS = ("morning_prayer_lectionary", "evening_prayer_lectionary")
OFFICE_OPTIONS = [
    (
        "Reformed Episcopal Church (2005)",
        "rec-2005",
        "The psalms and lessons for the Christian Year of the Reformed Episcopal Church’s Book of Common Prayer (2005), each day of the church year",
    ),
    (
        "1928 Prayer Book (TEC), 1945 Lectionary",
        "1945",
        "The psalms and lessons for the Christian Year authorized in 1943 for the 1928 Book of Common Prayer (TEC) and printed in it from 1945",
    ),
    (
        "1928 Prayer Book (TEC), Original Table",
        "1928",
        "The original Table of Lessons of the 1928 Book of Common Prayer (TEC), used until 1944, with its Proper Psalms and Psalms for the Sundays, and the 30-day Psalter on other days",
    ),
]

NAME = "historic_lectionary_psalms"
TITLE = "Psalms with the Older Lectionaries"
DESCRIPTION = "The psalms at an office that uses the Reformed Episcopal or a 1928 Prayer Book lectionary."
OPTIONS = [
    (
        "Lectionary Psalms",
        "table",
        "The psalms the lectionary appoints for the day (with the original 1928 table, the 30-day Psalter where it appoints none)",
    ),
    ("Psalter Cycle", "cycle", "The psalms of the 60- or 30-day Psalter Cycle above"),
]
# Shown right below this setting.
AFTER = "lectionary_1979_psalms"
LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    Setting = apps.get_model("office", "Setting")
    Option = apps.get_model("office", "SettingOption")
    settings = Setting.objects.using(database)
    options = Option.objects.using(database)

    for setting in settings.filter(name__in=OFFICE_SETTINGS):
        existing = options.filter(setting=setting)
        last = existing.aggregate(value=Max("order"))["value"]
        order = 0 if last is None else last + 1
        for option_name, value, option_description in OFFICE_OPTIONS:
            if existing.filter(value=value).exists():
                continue
            taken = set(existing.values_list("abbreviation", flat=True))
            options.create(
                uuid=owned_id(f"option:{setting.pk}:{value}"),
                setting=setting,
                order=order,
                name=option_name,
                description=option_description,
                value=value,
                abbreviation=next(letter for letter in LETTERS if letter not in taken),
            )
            order += 1

    if settings.filter(name=NAME).exists():
        return
    after = settings.filter(name=AFTER, site=1, setting_type=1).first()
    if after is not None:
        order = after.order + 1
        settings.filter(site=after.site, setting_type=after.setting_type, order__gte=order).update(
            order=F("order") + 1
        )
    else:
        last_order = settings.filter(site=1, setting_type=1).aggregate(value=Max("order"))["value"]
        order = 0 if last_order is None else last_order + 1
    last_string = settings.aggregate(value=Max("setting_string_order"))["value"]
    setting = settings.create(
        uuid=owned_id("setting:" + NAME),
        name=NAME,
        title=TITLE,
        description=DESCRIPTION,
        site=1,
        setting_type=1,
        order=order,
        # Appended, so share links made before keep their meaning.
        setting_string_order=0 if last_string is None else last_string + 1,
    )
    for index, (option_name, value, option_description) in enumerate(OPTIONS):
        options.create(
            uuid=owned_id(f"option:{NAME}:{value}"),
            setting=setting,
            order=index,
            name=option_name,
            description=option_description,
            value=value,
            abbreviation=LETTERS[index],
        )


def backward(apps, schema_editor):
    # Keep the settings and options: saved preferences and share links may use
    # them, and the previous application version ignores them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0042_midday_lectionary_aelfric")]
    operations = [migrations.RunPython(forward, backward)]
