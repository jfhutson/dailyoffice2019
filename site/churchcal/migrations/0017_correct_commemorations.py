import uuid

from django.db import migrations

CALENDAR = "ACNA_BCP2019"

# Commemorations of the BCP 2019 (pages 691-712) that the calendar lacks:
# month, day, name, saint_name, saint_type, gender, rank, Wikipedia article.
ADDED = [
    (1, 29, "Lesslie Newbigin, Bishop and Ecumenist, 1998")
    + ("Lesslie Newbigin", "ECUMENIST", "M", "ANGLICAN", "Lesslie_Newbigin"),
    (2, 21, "William “Billy” Graham, Evangelist, 2018")
    + ("Billy Graham", "MISSIONARY", "M", "ECUMENICAL", "Billy_Graham"),
    (7, 14, "Bonaventure, Friar, Bishop, and Teacher of the Faith, 1274")
    + ("Bonaventure", "TEACHER", "M", "ECUMENICAL", "Bonaventure"),
    (8, 9, "Mary Sumner, Founder of the Mothers’ Union and Renewer of Society, 1921")
    + ("Mary Sumner", "RENEWER", "F", "ANGLICAN", "Mary_Sumner"),
    (10, 3, "George Bell, Advocate for the Confessing Church, Bishop and Ecumenist, 1958")
    + ("George Bell", "ECUMENIST", "M", "ANGLICAN", "George_Bell_(bishop)"),
    (10, 12, "Cecil Frances Alexander, Hymn-writer and Teacher of the Faith, 1895")
    + ("Cecil Frances Alexander", "TEACHER", "F", "ANGLICAN", "Cecil_Frances_Alexander"),
]

# Commemorations that are not in the book.
REMOVED = [(4, 12, "Adoniram Judson"), (10, 12, "Elizabeth Fry")]

# In Canada, All Saints' Day may be observed on the Sunday before it, when
# Remembrance Day observances fall on the first Sunday of November (page 688).
# They are held on the Sunday before November 11, which is the first of the
# month when it falls from November 5 to 7. The Sunday before All Saints' Day
# is then from October 29 to 31. In other years the date below is All Saints'
# Day or later, and cannot_occur_after leaves it out.
CANADA = "All Saints' Sunday (Canada)"


def forward(apps, schema_editor):
    def rows(model, app="churchcal"):
        return apps.get_model(app, model).objects.using(schema_editor.connection.alias)

    calendar = rows("Calendar").filter(abbreviation=CALENDAR).first()
    if not calendar:
        return
    saints = rows("SanctoraleCommemoration").filter(calendar=calendar)
    ranks = {rank.name: rank for rank in rows("CommemorationRank").filter(calendar=calendar)}
    commons = {common.abbreviation: common for common in rows("Common").filter(calendar=calendar)}
    database = schema_editor.connection.alias

    for month, day, name, saint_name, saint_type, gender, rank, article in ADDED:
        if saints.filter(month=month, day=day, name__contains=saint_name.split()[-1]).exists():
            continue
        saints.model.objects.using(database).create(
            calendar=calendar,
            month=month,
            day=day,
            name=name,
            saint_name=saint_name,
            saint_type=saint_type,
            saint_gender=gender,
            saint_fill_in_the_blank="",
            common=commons.get(saint_type),
            rank=ranks[f"COMMEMORATION_{rank}"],
            color="White",
            link_1=f"https://en.wikipedia.org/wiki/{article}",
        )

    for month, day, name in REMOVED:
        for saint in saints.filter(month=month, day=day, name__startswith=name):
            saint.delete(using=database)

    # On the days and in the columns of the book.
    for saint in saints.filter(month=8, day=9, name__startswith="Herman"):
        saint.month, saint.day = 11, 15
        saint.save(using=database)
    for saint in saints.filter(month=6, day=5, name__startswith="Boniface"):
        saint.rank = ranks["COMMEMORATION_ANGLICAN"]
        saint.save(using=database)

    sundays = rows("SanctoraleBasedCommemoration").filter(calendar=calendar)
    following = sundays.filter(name="All Saints' Sunday").first()
    all_saints = saints.filter(name="All Saints' Day").first()
    if following and all_saints and not sundays.filter(name=CANADA).exists():
        canada = sundays.model.objects.using(database).create(
            calendar=calendar,
            name=CANADA,
            weekday="Sunday",
            number_after=1,
            month_after=10,
            day_after=28,
            cannot_occur_after_id=all_saints.pk,
            rank=following.rank,
            color=following.color,
            collect_1=following.collect_1,
            collect_2=following.collect_2,
            collect_eve=following.collect_eve,
        )
        for reading in rows("MassReading").filter(commemoration_id=following.pk):
            reading.pk, reading.commemoration_id = uuid.uuid4(), canada.pk
            reading.save(force_insert=True, using=database)

    # Devices refresh the days they keep for offline use (see offline_content.py).
    rows("ContentChange", "office").create(note="Commemorations follow the calendar of the Prayer Book")


class Migration(migrations.Migration):
    dependencies = [
        ("churchcal", "0016_commemoration_ai_generation_instructions"),
        ("office", "0039_tts_generation"),
    ]
    operations = [migrations.RunPython(forward, migrations.RunPython.noop)]
