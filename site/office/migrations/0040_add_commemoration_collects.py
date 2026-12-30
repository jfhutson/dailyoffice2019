from django.db import migrations
from django.db.models import Max


def forward(apps, schema_editor):
    Setting = apps.get_model("office", "Setting")
    SettingOption = apps.get_model("office", "SettingOption")
    database = schema_editor.connection.alias
    settings = Setting.objects.using(database)
    last_order = settings.filter(site=1, setting_type=2).aggregate(value=Max("order"))["value"]
    last_string_order = settings.aggregate(value=Max("setting_string_order"))["value"]
    setting = settings.create(
        name="commemoration_collects",
        title="Collects of Commemorations",
        description="Choose whether the collects of lesser (black-letter) commemorations are said on their days.",
        site=1,
        setting_type=2,
        order=0 if last_order is None else last_order + 1,
        setting_string_order=0 if last_string_order is None else last_string_order + 1,
    )
    options = (
        ("All", "all", "A", "Say the collect of every commemoration after the collect of the day."),
        (
            "Major days only",
            "major",
            "M",
            "Leave out the collects of lesser commemorations, which are still named at the head of the office.",
        ),
    )
    for order, (name, value, abbreviation, description) in enumerate(options):
        SettingOption.objects.using(database).create(
            setting=setting,
            order=order,
            name=name,
            value=value,
            abbreviation=abbreviation,
            description=description,
        )


def backward(apps, schema_editor):
    Setting = apps.get_model("office", "Setting")
    Setting.objects.using(schema_editor.connection.alias).filter(name="commemoration_collects", site=1).delete()


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]

    operations = [migrations.RunPython(forward, backward)]
