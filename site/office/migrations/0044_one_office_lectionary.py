from django.db import migrations
from django.db.models import F

# One lectionary for Morning and Evening Prayer, with its own psalms, in place
# of a setting for each office and two for the psalms.
OLD_NAME = "morning_prayer_lectionary"
OLD_TITLE = "Morning Prayer Lectionary"
OLD_DESCRIPTION = "The psalms and readings at Morning Prayer."
NAME = "morning_evening_prayer_lectionary"
TITLE = "Morning & Evening Prayer Lectionary"
DESCRIPTION = (
    "The psalms and readings at Morning and Evening Prayer. Every lectionary but the 2019 brings its own psalms, "
    "in place of the Psalter Cycle above."
)
REMOVED = ("evening_prayer_lectionary", "lectionary_1979_psalms", "historic_lectionary_psalms")

ALTERNATIVES = "alternative_lectionaries"
ALTERNATIVES_DESCRIPTION = (
    "Use the lectionary of the 2019 Book of Common Prayer at every office, or choose another lectionary for Morning "
    "and Evening Prayer, such as the two-year Daily Office Lectionary of the 1979 Book of Common Prayer (TEC), and "
    "the readings and psalms for Midday Prayer."
)
ALTERNATIVES_ON = "Choose the lectionaries below"


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    settings = apps.get_model("office", "Setting").objects.using(database)
    options = apps.get_model("office", "SettingOption").objects.using(database)

    settings.filter(name=OLD_NAME).update(name=NAME, title=TITLE, description=DESCRIPTION)
    settings.filter(name=ALTERNATIVES).update(description=ALTERNATIVES_DESCRIPTION)
    options.filter(setting__name=ALTERNATIVES, value="on").update(description=ALTERNATIVES_ON)

    for name in REMOVED:
        for setting in settings.filter(name=name):
            place = setting.setting_string_order
            setting.delete()
            # A share link has one letter for each setting in turn, so no place may be left empty.
            if not settings.filter(setting_string_order=place).exists():
                settings.filter(setting_string_order__gt=place).update(
                    setting_string_order=F("setting_string_order") - 1
                )


def backward(apps, schema_editor):
    # Under its earlier name again, so that 0040 finds it if the migrations are
    # applied once more; 0040 and 0043 then add the settings removed here.
    settings = apps.get_model("office", "Setting").objects.using(schema_editor.connection.alias)
    settings.filter(name=NAME).update(name=OLD_NAME, title=OLD_TITLE, description=OLD_DESCRIPTION)


class Migration(migrations.Migration):
    dependencies = [("office", "0043_historic_lectionaries")]
    operations = [migrations.RunPython(forward, backward)]
