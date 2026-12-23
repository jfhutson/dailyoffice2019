import uuid

from django.db import migrations
from django.db.models import Max

NAMESPACE = uuid.UUID("9a3c5e21-7b4d-4c8f-b6e2-1f0d3a7c9e54")
LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

LINK = (
    '<a href="https://saint-aelfric-customary.org/table-of-contents/" target="_blank" '
    'rel="noopener noreferrer">Saint Aelfric Customary</a>'
)
# A choice for the Customary under settings that already cover a part of the office.
CHOICE = "aelfric"
CHOICES = {
    "canticle_rotation": (
        "Saint Aelfric Customary",
        "The Seasonal Rotation as the "
        + LINK
        + " keeps it: the Te Deum on Sundays, feasts, Christmastide and Maundy Thursday, and the Nunc dimittis at "
        "Evening Prayer except on weekdays of Advent, Lent, Epiphany and after Trinity",
    ),
    "morning_prayer_invitatory": (
        "Saint Aelfric Customary",
        "As the "
        + LINK
        + " directs: the Venite, with its last verses in Advent and Lent, on Ember Days and on Fridays, the Jubilate "
        "when Psalm 95 is appointed, the Pascha nostrum in Easter Week, the Canticle of the Martyred on the holy days "
        "of martyrs, and an antiphon only on Sundays and holy days",
    ),
    "great_litany_ending": (
        "Saint Aelfric Customary",
        "As the "
        + LINK
        + " directs: the Supplication on Fridays, and on other days but Wednesday in Advent, Lent, and on Ember and "
        "Rogation Days",
    ),
}


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def add_choices(settings, options):
    for name, (option_name, option_description) in CHOICES.items():
        setting = settings.filter(name=name, site=1).first()
        if setting is None or options.filter(setting=setting, value=CHOICE).exists():
            continue
        existing = options.filter(setting=setting)
        last_order = existing.aggregate(value=Max("order"))["value"]
        used = set(existing.values_list("abbreviation", flat=True))
        options.create(
            uuid=owned_id(f"option:{name}:{CHOICE}"),
            setting=setting,
            # Last, so share links made before keep their meaning.
            order=0 if last_order is None else last_order + 1,
            name=option_name,
            description=option_description,
            value=CHOICE,
            abbreviation=next(letter for letter in LETTERS if letter not in used),
        )


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    settings = apps.get_model("office", "Setting").objects.using(database)
    options = apps.get_model("office", "SettingOption").objects.using(database)
    add_choices(settings, options)


def backward(apps, schema_editor):
    # Keep the settings: saved preferences and share links may use them, and the
    # previous application version ignores them.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]
    operations = [migrations.RunPython(forward, backward)]
