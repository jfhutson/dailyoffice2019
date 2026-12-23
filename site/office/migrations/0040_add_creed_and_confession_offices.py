from django.db import migrations
from django.db.models import Max

SETTINGS = (
    ("confession_offices", "Confession of Sin", "the Confession of Sin, with its absolution,"),
    ("creed_offices", "Apostles' Creed", "the Apostles' Creed"),
)


def forward(apps, schema_editor):
    Setting = apps.get_model("office", "Setting")
    SettingOption = apps.get_model("office", "SettingOption")
    database = schema_editor.connection.alias
    settings = Setting.objects.using(database)
    for name, title, part in SETTINGS:
        last_order = settings.filter(site=1, setting_type=2).aggregate(value=Max("order"))["value"]
        last_string_order = settings.aggregate(value=Max("setting_string_order"))["value"]
        setting = settings.create(
            name=name,
            title=title,
            description=f"Choose the offices at which {part} is said.",
            site=1,
            setting_type=2,
            order=0 if last_order is None else last_order + 1,
            setting_string_order=0 if last_string_order is None else last_string_order + 1,
        )
        options = (
            ("Morning and Evening Prayer", "both", "B"),
            ("Morning Prayer only", "morning", "M"),
            ("Evening Prayer only", "evening", "E"),
        )
        for order, (option, value, abbreviation) in enumerate(options):
            SettingOption.objects.using(database).create(
                setting=setting,
                order=order,
                name=option,
                value=value,
                abbreviation=abbreviation,
                description=f"Say {part} at {option.removesuffix(' only')}.",
            )


def backward(apps, schema_editor):
    Setting = apps.get_model("office", "Setting")
    names = [name for name, _, _ in SETTINGS]
    Setting.objects.using(schema_editor.connection.alias).filter(name__in=names, site=1).delete()


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]

    operations = [migrations.RunPython(forward, backward)]
