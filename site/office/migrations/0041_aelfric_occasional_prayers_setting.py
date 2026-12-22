import uuid

from django.db import migrations
from django.db.models import F, Max

NAMESPACE = uuid.UUID("9a3c5e21-7b4d-4c8f-b6e2-1f0d3a7c9e54")
NAME = "aelfric_occasional_prayers"
TITLE = "Occasional Prayer Cycle"
DESCRIPTION = (
    "After selecting the Saint Aelfric Customary, optionally use its two-week cycle of "
    "Occasional Prayers at Morning and Evening Prayer."
)


def owned_id(key):
    return uuid.uuid5(NAMESPACE, key)


def forward(apps, schema_editor):
    database = schema_editor.connection.alias
    settings = apps.get_model("office", "Setting").objects.using(database)
    options = apps.get_model("office", "SettingOption").objects.using(database)

    customary = settings.filter(name="saint_aelfric_customary", site=1).first()
    if customary is not None:
        site = customary.site
        setting_type = customary.setting_type
        order = customary.order + 1
        settings.filter(site=site, setting_type=setting_type, order__gte=order).update(order=F("order") + 1)
        customary.description = (
            "Follow the Saint Aelfric Customary where the Prayer Book leaves a choice and no other setting "
            "covers it. Its canticles, Venite and antiphons, and ending of the Great Litany are choices under "
            "those settings."
        )
        customary.save(update_fields=["description"])
        on_option = options.filter(setting=customary, value="on").first()
        if on_option is not None:
            on_option.description = (
                "At Morning and Evening Prayer, opening sentences by the day and season, the Gloria Patri after "
                "each psalm, and the Prayer for Mission by the day of the week; at Morning Prayer, the Athanasian "
                "Creed on the feasts that keep it; at Midday Prayer, one collect by the day of the week; at "
                "Compline, its weekly rotation of psalms, readings and collects"
            )
            on_option.save(update_fields=["description"])
    else:
        site, setting_type = 1, 2
        last_order = settings.filter(site=site, setting_type=setting_type).aggregate(value=Max("order"))["value"]
        order = 0 if last_order is None else last_order + 1

    if settings.filter(name=NAME, site=site).exists():
        return

    last_string = settings.aggregate(value=Max("setting_string_order"))["value"]
    setting = settings.create(
        uuid=owned_id("setting:" + NAME),
        name=NAME,
        title=TITLE,
        description=DESCRIPTION,
        site=site,
        setting_type=setting_type,
        order=order,
        setting_string_order=0 if last_string is None else last_string + 1,
    )
    letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for index, (option_name, value, option_description) in enumerate(
        (
            ("Off", "off", "Do not use the Customary's Occasional Prayer cycle"),
            ("On", "on", "Use the Customary's two-week Occasional Prayer cycle at Morning and Evening Prayer"),
        )
    ):
        options.create(
            uuid=owned_id(f"option:{NAME}:{value}"),
            setting=setting,
            order=index,
            name=option_name,
            description=option_description,
            value=value,
            abbreviation=letters[index],
        )


def backward(apps, schema_editor):
    # Keep the setting: saved preferences and share links may use it.
    pass


class Migration(migrations.Migration):
    dependencies = [("office", "0040_saint_aelfric_customary")]

    operations = [migrations.RunPython(forward, backward)]
