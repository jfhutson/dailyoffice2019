import string

from django.db import migrations
from django.db.models import Max


def forward(apps, schema_editor):
    Setting = apps.get_model("office", "Setting")
    SettingOption = apps.get_model("office", "SettingOption")
    database = schema_editor.connection.alias
    setting = Setting.objects.using(database).filter(name="reading_cycle", site=1).first()
    if not setting:
        return
    options = SettingOption.objects.using(database).filter(setting=setting)
    used = set(options.values_list("abbreviation", flat=True))
    SettingOption.objects.using(database).create(
        setting=setting,
        order=(options.aggregate(value=Max("order"))["value"] or 0) + 1,
        name="Two Year, Divided",
        value="split",
        # Share links name an option by this letter.
        abbreviation=next(letter for letter in string.ascii_uppercase if letter not in used),
        description=(
            "Read through most of the Bible in two years, one lesson at a time: the first lesson at Morning Prayer "
            "and the second at Evening Prayer. (Use if you pray <strong>both</strong> and want shorter readings)"
        ),
    )


def backward(apps, schema_editor):
    SettingOption = apps.get_model("office", "SettingOption")
    SettingOption.objects.using(schema_editor.connection.alias).filter(
        setting__name="reading_cycle", setting__site=1, value="split"
    ).delete()


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]

    operations = [migrations.RunPython(forward, backward)]
