import uuid

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("5b0f5a43-7c1e-4b55-9d0e-1979d0c1a179")
SETTING_DESCRIPTION = "The readings for Morning and Evening Prayer."
PSALTER_DESCRIPTION = (
    "During Morning and Evening Prayer, pray through all the Psalms either every <strong>60 days</strong> (fewer psalms per day) or once every <strong>30 days</strong> (more psalms per day).",
    "During Morning and Evening Prayer, pray through all the Psalms either every <strong>60 days</strong> (fewer psalms per day) or once every <strong>30 days</strong> (more psalms per day), or pray the psalms appointed for each day in the <strong>Daily Office Lectionary of the 1979 Book of Common Prayer</strong>.",
)
BCP_2019 = ", as appointed in the 2019 Book of Common Prayer"
PSALTER_OPTION = (
    "1979 Lectionary",
    "1979",
    "Pray the psalms appointed for the day in the Daily Office Lectionary of the 1979 Book of Common Prayer",
)


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    Setting = apps.get_model("office", "Setting")
    Option = apps.get_model("office", "SettingOption")
    settings = Setting.objects.using(database)
    options = Option.objects.using(database)

    if not settings.filter(name="daily_office_lectionary").exists():
        last = settings.aggregate(value=Max("setting_string_order"))["value"]
        # Shown directly below the Psalter Cycle: the settings after it move down one.
        psalter = settings.filter(name="psalter", site=1, setting_type=1).first()
        if psalter and psalter.order is not None:
            order = psalter.order + 1
            settings.filter(site=1, setting_type=1, order__gte=order).update(order=F("order") + 1)
        else:
            display = settings.filter(site=1, setting_type=1).aggregate(value=Max("order"))["value"]
            order = (display or 0) + 1
        setting = settings.create(
            uuid=owned_id("setting"),
            name="daily_office_lectionary",
            title="Daily Office Lectionary",
            description=SETTING_DESCRIPTION,
            site=1,
            setting_type=1,
            order=order,
            setting_string_order=0 if last is None else last + 1,
        )
        for order, (name, value, description, abbreviation) in enumerate(
            [
                (
                    "The Daily Office Lectionary of the 2019 Book of Common Prayer",
                    "2019",
                    "Covers the vast majority of the Bible in two years",
                    "A",
                ),
                (
                    "The two-year Daily Office Lectionary of the 1979 Book of Common Prayer",
                    "1979",
                    "Follows the weeks of the church year, with Midday readings that complete the Bible",
                    "B",
                ),
            ]
        ):
            options.create(
                uuid=owned_id("option:" + value),
                setting=setting,
                order=order,
                name=name,
                description=description,
                value=value,
                abbreviation=abbreviation,
            )

    # The Psalter Cycle's description covers the 1979 choice too.
    settings.filter(name="psalter", site=1, description=PSALTER_DESCRIPTION[0]).update(
        description=PSALTER_DESCRIPTION[1]
    )

    # Say which book the 60- and 30-day cycles come from, beside the 1979 choice.
    for value, days in (("60", 60), ("30", 30)):
        options.filter(
            setting__name="psalter",
            setting__site=1,
            value=value,
            description=f"Pray through the psalms once every {days} days",
        ).update(description=f"Pray through the psalms once every {days} days{BCP_2019}")

    # An empty database (tests, a fresh install) has no psalter setting yet;
    # import_settings creates the option with the rest.
    for psalter in settings.filter(name="psalter", site=1):
        existing = list(options.filter(setting=psalter))
        if any(option.value == "1979" for option in existing):
            continue
        used = {option.abbreviation for option in existing}
        abbreviation = next(letter for letter in "ABCDEFGHIJKLMNOPQRSTUVWXYZ" if letter not in used)
        name, value, description = PSALTER_OPTION
        options.create(
            uuid=owned_id("psalter-option:" + str(psalter.pk)),
            setting=psalter,
            order=max([option.order or 0 for option in existing] or [0]) + 1,
            name=name,
            description=description,
            value=value,
            abbreviation=abbreviation,
        )


def backward(apps, schema_editor):
    # Keep the setting and option: saved preferences and share links may use
    # them, and the previous application version ignores them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]
    operations = [migrations.RunPython(forward, backward)]
