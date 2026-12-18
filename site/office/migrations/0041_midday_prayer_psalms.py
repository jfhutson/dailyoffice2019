import uuid

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("0c6f3e0a-2b7d-4f4e-8a51-5a1d0ae1f1c0")

NAME = "midday_prayer_psalms"
TITLE = "Midday Prayer Psalms"
DESCRIPTION = "The psalms at Midday Prayer."
AELFRIC_LINK = (
    '<a href="https://saint-aelfric-customary.org/customary-midday-prayer/" target="_blank" '
    'rel="noopener noreferrer">Saint Aelfric Customary</a>'
)
OPTIONS = [
    (
        "2019 Prayer Book",
        "2019",
        "The four psalms printed in Midday Prayer in the 2019 Book of Common Prayer (Psalms 119:105-112, 121, 124 and 126), every day",
    ),
    (
        "Saint Aelfric Customary",
        "aelfric",
        "A two-week cycle from the "
        + AELFRIC_LINK
        + ": in Advent, Lent and on Ember and Rogation Days, Psalm 119 by sections with Psalm 19, and Psalms 124 and 126 on Sundays; at Christmas, Easter and Whitsun and on Principal Feasts and Holy Days, the Psalms of Ascent (120 to 133); at other times, one psalm a day from Midday Prayer, or Psalm 67, 130 or 19",
    ),
]
# Shown right below this setting.
AFTER = "midday_prayer_lectionary"


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    Setting = apps.get_model("office", "Setting")
    Option = apps.get_model("office", "SettingOption")
    settings = Setting.objects.using(database)
    options = Option.objects.using(database)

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
            abbreviation="ABCDEFGHIJKLMNOPQRSTUVWXYZ"[index],
        )


def backward(apps, schema_editor):
    # Keep the setting: saved preferences and share links may use it, and the
    # previous application version ignores it.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0040_lectionary_1979")]
    operations = [migrations.RunPython(forward, backward)]
