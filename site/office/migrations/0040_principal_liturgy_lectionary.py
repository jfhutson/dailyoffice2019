from django.db import migrations

NAME = "lectionary"
DESCRIPTION = (
    "When Morning Prayer is the principal liturgy on a Sunday or Holy Day, the prayer book instructs you to replace "
    "the psalms and lessons of the Daily Office with those of the three-year cycle of Sunday and Holy Day readings. "
    "On which days do you want to do so? This is generally done only in churches and not when using the Daily Office "
    "as a personal devotion at home. Evening Prayer always keeps its own psalms and lessons."
)
# The abbreviations of the first and last are those they had, so share links made before keep their meaning.
OPTIONS = [
    ("Standard", "daily-office-readings", "A", "The psalms and lessons of the Daily Office every day"),
    (
        "Holy Days",
        "mass-readings-holy-days",
        "C",
        "The Eucharistic psalm and lessons on holy days and the days of lesser saints, but those of the Daily Office on every Sunday",
    ),
    (
        "Holy Days & Sundays",
        "mass-readings",
        "B",
        "The Eucharistic psalm and lessons on holy days, the days of lesser saints and Sundays",
    ),
]

PREVIOUS_DESCRIPTION = (
    "On Sundays and major holy days, do you want to use the standard Daily Office readings or substitute the 3-year "
    "Sunday/Holy Day cycle? When the Daily Office is used for the principal service of a church, the prayer book "
    "instructs you to replace the Daily Office readings with the three year cycle of Sunday and Holy Day readings.  "
    "This is generally done only in churches and not when using the Daily Office as a personal devotion at home."
)
PREVIOUS_OPTIONS = [
    ("Standard Daily Office", "daily-office-readings", "A", ""),
    ("Sundays & Holy Days", "mass-readings", "B", ""),
]


def describe(apps, description, options):
    for setting in apps.get_model("office", "Setting").objects.filter(name=NAME):
        setting.description = description
        setting.save()
        for order, (name, value, abbreviation, option_description) in enumerate(options):
            setting.settingoption_set.update_or_create(
                value=value,
                defaults={
                    "name": name,
                    "description": option_description,
                    "abbreviation": abbreviation,
                    "order": order,
                },
            )


def forward(apps, schema_editor):
    describe(apps, DESCRIPTION, OPTIONS)


def backward(apps, schema_editor):
    SettingOption = apps.get_model("office", "SettingOption")
    SettingOption.objects.filter(setting__name=NAME, value="mass-readings-holy-days").delete()
    describe(apps, PREVIOUS_DESCRIPTION, PREVIOUS_OPTIONS)


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]
    operations = [migrations.RunPython(forward, backward)]
