import uuid

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("5d0b7c8e-3f6a-4e21-9c4d-8a2e61b0f7d3")

NAME = "daily_examen"
TITLE = "Daily Examen"
SOURCE_LINK = (
    '<a href="https://anglicancompass.com/a-daily-examen/" target="_blank" '
    'rel="noopener noreferrer">Anglican Compass</a>'
)
DESCRIPTION = (
    "Replace the Confession of Sin at Evening Prayer, Compline, or both with a daily examen: a review of the day "
    "in thanksgiving, repentance and resolve, compiled by Fr. Ben Jefferies for the St. Bernard Breviary and "
    "published by " + SOURCE_LINK + "."
)
OPTIONS = [
    ("Off", "off", "The Confession of Sin at Evening Prayer and Compline, as in the Prayer Book"),
    ("Evening Prayer", "evening_prayer", "The examen in place of the Confession of Sin at Evening Prayer"),
    ("Compline", "compline", "The examen in place of the Confession of Sin at Compline"),
    (
        "Evening Prayer and Compline",
        "both",
        "The examen in place of the Confession of Sin at both Evening Prayer and Compline",
    ),
]
# Shown right below this setting.
AFTER = "absolution"


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    Setting = apps.get_model("office", "Setting")
    Option = apps.get_model("office", "SettingOption")
    settings = Setting.objects.using(database)
    options = Option.objects.using(database)

    if settings.filter(name=NAME).exists():
        return
    after = settings.filter(name=AFTER, site=1).first()
    if after is not None:
        site, setting_type, order = after.site, after.setting_type, after.order + 1
        settings.filter(site=site, setting_type=setting_type, order__gte=order).update(order=F("order") + 1)
    else:
        site, setting_type = 1, 2
        last_order = settings.filter(site=site, setting_type=setting_type).aggregate(value=Max("order"))["value"]
        order = 0 if last_order is None else last_order + 1
    last_string = settings.aggregate(value=Max("setting_string_order"))["value"]
    setting = settings.create(
        uuid=owned_id("setting:" + NAME),
        name=NAME,
        title=TITLE,
        description=DESCRIPTION,
        site=site,
        setting_type=setting_type,
        order=order,
        # Appended, so share links made before keep their meaning.
        setting_string_order=0 if last_string is None else last_string + 1,
    )
    for index, (option_name, value, option_description) in enumerate(OPTIONS):
        options.create(
            uuid=owned_id(f"option:{NAME}:{value}"),
            setting=setting,
            order=index,
            name=option_name,
            description=option_description,
            value=value,
            abbreviation="ABCDEFGHIJKLMNOPQRSTUVWXYZ"[index],
        )


def backward(apps, schema_editor):
    # Keep the setting: saved preferences and share links may use it, and the
    # previous application version ignores it.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0039_tts_generation")]
    operations = [migrations.RunPython(forward, backward)]
