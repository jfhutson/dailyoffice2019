import uuid

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("5d0b7c8e-3f6a-4e21-9c4d-8a2e61b0f7d3")

SOURCE_LINK = (
    '<a href="https://anglicancompass.com/a-daily-examen/" target="_blank" '
    'rel="noopener noreferrer">Anglican Compass</a>'
)
CONFESSION_OPTIONS = [
    ("Include", "on", "The examen, then the Confession of Sin"),
    ("Leave out", "off", "The examen in place of the Confession of Sin"),
]
SETTINGS = [
    {
        "name": "daily_examen",
        "title": "Daily Examen",
        "description": (
            "Add a daily examen to Evening Prayer, Compline, or both, before the Confession of Sin or in its place: "
            "a review of the day in thanksgiving, repentance and resolve, compiled by Fr. Ben Jefferies for the "
            "St. Bernard Breviary and published by " + SOURCE_LINK + "."
        ),
        "options": [
            ("Off", "off", "No examen, as in the Prayer Book"),
            ("Evening Prayer", "evening_prayer", "The examen at Evening Prayer"),
            ("Compline", "compline", "The examen at Compline"),
            ("Evening Prayer and Compline", "both", "The examen at both Evening Prayer and Compline"),
        ],
    },
    # The app shows these two inside Daily Examen, each under its office.
    {
        "name": "evening_prayer_examen_confession",
        "title": "Confession after the examen at Evening Prayer",
        "description": "",
        "options": CONFESSION_OPTIONS,
    },
    {
        "name": "compline_examen_confession",
        "title": "Confession after the examen at Compline",
        "description": "",
        "options": CONFESSION_OPTIONS,
    },
]
# Each is shown right below the one before; the first, below this setting.
AFTER = "absolution"


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def add_setting(settings, options, definition, after_name):
    name = definition["name"]
    if settings.filter(name=name).exists():
        return
    after = settings.filter(name=after_name, site=1).first()
    if after is not None:
        site, setting_type, order = after.site, after.setting_type, after.order + 1
        settings.filter(site=site, setting_type=setting_type, order__gte=order).update(order=F("order") + 1)
    else:
        site, setting_type = 1, 2
        last_order = settings.filter(site=site, setting_type=setting_type).aggregate(value=Max("order"))["value"]
        order = 0 if last_order is None else last_order + 1
    last_string = settings.aggregate(value=Max("setting_string_order"))["value"]
    setting = settings.create(
        uuid=owned_id("setting:" + name),
        name=name,
        title=definition["title"],
        description=definition["description"],
        site=site,
        setting_type=setting_type,
        order=order,
        # Appended, so share links made before keep their meaning.
        setting_string_order=0 if last_string is None else last_string + 1,
    )
    for index, (option_name, value, option_description) in enumerate(definition["options"]):
        options.create(
            uuid=owned_id(f"option:{name}:{value}"),
            setting=setting,
            order=index,
            name=option_name,
            description=option_description,
            value=value,
            abbreviation="ABCDEFGHIJKLMNOPQRSTUVWXYZ"[index],
        )


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    settings = apps.get_model("office", "Setting").objects.using(database)
    options = apps.get_model("office", "SettingOption").objects.using(database)
    after = AFTER
    for definition in SETTINGS:
        add_setting(settings, options, definition, after)
        after = definition["name"]


def backward(apps, schema_editor):
    # Keep the settings: saved preferences and share links may use them, and the
    # previous application version ignores them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]
    operations = [migrations.RunPython(forward, backward)]
