import uuid

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("127596f7-7ed1-46cc-9a9e-f6933f2a111b")

NAME = "gloria_patri"
TITLE = "Gloria Patri"
DESCRIPTION = (
    "Where to say the Gloria Patri (“Glory be to the Father…”) in the psalms of Morning, Midday and Evening Prayer "
    "and Compline."
)
OPTIONS = [
    ("After the last psalm", "last", "Once, when all the psalms have been read"),
    (
        "After each psalm",
        "each",
        "After every psalm, and after each section of Psalm 119, as in the "
        '<a href="https://saint-aelfric-customary.org/table-of-contents/" target="_blank" '
        'rel="noopener noreferrer">Saint Aelfric Customary</a>',
    ),
]
# Shown right below this setting.
AFTER = "psalm_style"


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
