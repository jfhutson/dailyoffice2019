import uuid

from django.db import migrations

# The setting keeps its two choices, for saved preferences and share links:
# "abbreviated" is both offices.
NAMESPACE = uuid.UUID("d6f88073-8784-459c-8f46-986bf4fb0da0")
NAME = "reading_length"
DESCRIPTION = (
    "Read the lessons in full, or in the suggested abbreviations, where there are any, at Morning Prayer, "
    "Evening Prayer, or both."
)
ABBREVIATED = "Suggested abbreviations, when available, at Morning and Evening Prayer."
OPTIONS = [
    (
        "Abbreviated at Morning Prayer",
        "morning_prayer",
        "Suggested abbreviations, when available, at Morning Prayer alone.",
    ),
    (
        "Abbreviated at Evening Prayer",
        "evening_prayer",
        "Suggested abbreviations, when available, at Evening Prayer alone.",
    ),
]
LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    settings = apps.get_model("office", "Setting").objects.using(database)
    options = apps.get_model("office", "SettingOption").objects.using(database)

    setting = settings.filter(name=NAME).first()
    if setting is None:
        return
    settings.filter(pk=setting.pk).update(description=DESCRIPTION)
    existing = options.filter(setting=setting)
    existing.filter(value="abbreviated").update(description=ABBREVIATED)
    for name, value, description in OPTIONS:
        if existing.filter(value=value).exists():
            continue
        used = set(existing.values_list("abbreviation", flat=True))
        options.create(
            uuid=uuid.uuid5(NAMESPACE, value),
            setting=setting,
            order=max(existing.values_list("order", flat=True), default=-1) + 1,
            name=name,
            description=description,
            value=value,
            abbreviation=next(letter for letter in LETTERS if letter not in used),
        )


def backward(apps, schema_editor):
    # Keep the choices: saved preferences and share links may use them, and
    # the previous application version reads them as the full lessons.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0040_daily_examen")]
    operations = [migrations.RunPython(forward, backward)]
