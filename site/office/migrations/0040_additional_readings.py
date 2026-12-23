import uuid

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("b3a1f0c6-6d0e-4b53-9a53-0f3c1d7e8a30")

SETTINGS = [
    {
        "name": "patristic_readings",
        "title": "Readings from the Church Fathers",
        "description": (
            "Follow a Gospel lesson at Morning or Evening Prayer with a short comment on it by one of the Church "
            "Fathers, from the Catena Aurea of St. Thomas Aquinas ("
            '<a href="https://ccel.org/ccel/aquinas/catena1" '
            'target="_blank" rel="noopener noreferrer">Matthew</a>, '
            '<a href="https://ccel.org/ccel/aquinas/catena2" '
            'target="_blank" rel="noopener noreferrer">Mark</a>, '
            '<a href="https://isidore.co/aquinas/english/CALuke.htm" '
            'target="_blank" rel="noopener noreferrer">Luke</a>, '
            '<a href="https://isidore.co/aquinas/english/CAJohn.htm" '
            'target="_blank" rel="noopener noreferrer">John</a>). '
            "The comments are in English."
        ),
        "options": [
            ("Off", "off", "Only the appointed lessons"),
            ("On", "on", "A comment by a Church Father after a lesson from a Gospel"),
        ],
    },
    {
        "name": "rule_of_benedict",
        "title": "Rule of St. Benedict",
        "description": (
            "Read the day's portion of the Rule of St. Benedict at the end of one of the offices. The whole Rule is "
            "read three times a year, by the traditional monastic calendar. The text is in English, in "
            '<a href="https://www.gutenberg.org/ebooks/50040" '
            'target="_blank" rel="noopener noreferrer">Leonard J. Doyle’s translation</a>.'
        ),
        "options": [
            ("Off", "off", "The Rule is not read"),
            (
                "Morning Prayer",
                "morning_prayer",
                "The day's portion at the end of Morning Prayer, nearest its traditional place, after Prime",
            ),
            ("Midday Prayer", "midday_prayer", "The day's portion at the end of Midday Prayer"),
            ("Evening Prayer", "evening_prayer", "The day's portion at the end of Evening Prayer"),
            ("Compline", "compline", "The day's portion at the end of Compline"),
        ],
    },
]
# Shown right below this setting.
AFTER = "reading_headings"


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    Setting = apps.get_model("office", "Setting")
    Option = apps.get_model("office", "SettingOption")
    settings = Setting.objects.using(database)
    options = Option.objects.using(database)

    previous = AFTER
    for spec in SETTINGS:
        name = spec["name"]
        if settings.filter(name=name).exists():
            continue
        after = settings.filter(name=previous, site=1).first()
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
            title=spec["title"],
            description=spec["description"],
            site=site,
            setting_type=setting_type,
            order=order,
            # Appended, so share links made before keep their meaning.
            setting_string_order=0 if last_string is None else last_string + 1,
        )
        for index, (option_name, value, option_description) in enumerate(spec["options"]):
            options.create(
                uuid=owned_id(f"option:{name}:{value}"),
                setting=setting,
                order=index,
                name=option_name,
                description=option_description,
                value=value,
                abbreviation="ABCDEFGHIJKLMNOPQRSTUVWXYZ"[index],
            )
        previous = name


def backward(apps, schema_editor):
    # Keep the settings: saved preferences and share links may use them, and the
    # previous application version ignores them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]
    operations = [migrations.RunPython(forward, backward)]
