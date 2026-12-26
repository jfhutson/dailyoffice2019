from django.db import migrations

# The Readings page's Holy Eucharist follows this lectionary too (office/eucharistic_lectionaries.py).
NAME = "morning_evening_prayer_lectionary"
OLD_DESCRIPTION = (
    "The psalms and readings at Morning and Evening Prayer. Every lectionary but the 2019 brings its own psalms, "
    "in place of the Psalter Cycle above."
)
DESCRIPTION = OLD_DESCRIPTION + (
    " On the Readings page, the Holy Eucharist has the readings of the same Prayer Book: the three-year lectionary "
    "of 1979, or the Epistles and Gospels of 1928 or of the Reformed Episcopal Church."
)


def describe(description):
    def update(apps, schema_editor):
        settings = apps.get_model("office", "Setting").objects.using(schema_editor.connection.alias)
        settings.filter(name=NAME).update(description=description)

    return update


class Migration(migrations.Migration):
    dependencies = [("office", "0044_one_office_lectionary")]
    operations = [migrations.RunPython(describe(DESCRIPTION), describe(OLD_DESCRIPTION))]
