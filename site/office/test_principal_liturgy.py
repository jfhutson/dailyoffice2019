import datetime
import importlib
from types import SimpleNamespace
from unittest.mock import patch

from django.apps import apps
from django.test import SimpleTestCase, TestCase

from office.api.views.index import EPPsalms, MPPsalms, ReadingModule
from office.context_processors import minor_settings_dict
from office.models import Setting, SettingOption

migration = importlib.import_module("office.migrations.0040_principal_liturgy_lectionary")

STANDARD, HOLY_DAYS, ALL = "daily-office-readings", "mass-readings-holy-days", "mass-readings"
SUNDAY, MONDAY = datetime.date(2026, 12, 27), datetime.date(2026, 12, 28)


def fake_office(lectionary, date=MONDAY, rank=4, saints=()):
    primary = SimpleNamespace(rank=SimpleNamespace(precedence_rank=rank))
    return SimpleNamespace(
        settings={
            "lectionary": lectionary,
            "psalter": "60",
            "reading_cycle": "1",
            "reading_length": "full",
            "bible_translation": "esv",
            "display_language": "english",
        },
        office_readings=None,
        date=SimpleNamespace(
            date=date,
            primary=primary,
            all=[primary, *saints],
            mass_readings=["the feast's"],
            year=SimpleNamespace(mass_year="A"),
        ),
    )


class PrincipalLiturgyTests(SimpleTestCase):
    def assert_days(self, lectionary, holy_day, sunday):
        for date, expected in ((MONDAY, holy_day), (SUNDAY, sunday)):
            module = ReadingModule(fake_office(lectionary, date))
            self.assertEqual(module.uses_mass_readings("mp"), expected, date)
            self.assertFalse(module.uses_mass_readings("ep"), date)

    def test_days_of_each_choice(self):
        self.assert_days(STANDARD, holy_day=False, sunday=False)
        self.assert_days(HOLY_DAYS, holy_day=True, sunday=False)
        self.assert_days(ALL, holy_day=True, sunday=True)

    def test_no_choice_changes_an_ordinary_day(self):
        for lectionary in (STANDARD, HOLY_DAYS, ALL):
            self.assertFalse(ReadingModule(fake_office(lectionary, rank=7)).uses_mass_readings("mp"))

    def test_lesser_saints(self):
        def saint(name):
            return SimpleNamespace(saint_type="MARTYR", get_mass_readings_for_year=lambda year: [name, year])

        saints = saint("first"), saint("second")
        for lectionary, office, date, rank, uses, readings in (
            (HOLY_DAYS, "mp", MONDAY, 7, True, ["first", "A"]),
            (ALL, "mp", MONDAY, 7, True, ["first", "A"]),
            (ALL, "mp", MONDAY, 4, True, ["the feast's"]),  # A holy day comes before the saint.
            (ALL, "mp", SUNDAY, 2, True, ["the feast's"]),
            (HOLY_DAYS, "mp", SUNDAY, 2, False, ["the feast's"]),
            (ALL, "ep", MONDAY, 7, False, ["first", "A"]),
            (STANDARD, "mp", MONDAY, 7, False, ["first", "A"]),
        ):
            module = ReadingModule(fake_office(lectionary, date, rank, saints))
            self.assertEqual((module.uses_mass_readings(office), module.mass_readings), (uses, readings))

    def test_psalms_and_lessons_change_together_and_only_in_the_morning(self):
        for psalms, office, date, mass in (
            (MPPsalms, "mp", MONDAY, True),
            (MPPsalms, "mp", SUNDAY, False),
            (EPPsalms, "ep", MONDAY, False),
        ):
            module = psalms(fake_office(HOLY_DAYS, date))
            with (
                patch.object(module, "mass_psalms", return_value=["mass"]),
                patch.object(module, "sixty_days", return_value=["daily"]),
                patch.object(module, "get_mass_reading", return_value=["mass"]),
                patch.object(module, "get_reading", return_value=["daily"]),
                patch("office.api.views.index.alternate_first_lesson", return_value=None),
            ):
                expected = ["mass"] if mass else ["daily"]
                self.assertEqual(module.get_psalm_lines(), expected)
                self.assertEqual(module.get_lines_for_reading(office, 1), expected)
                self.assertEqual(module.get_lines_for_reading(office, 3), ["mass"] if mass else None)


class PrincipalLiturgyMigrationTests(TestCase):
    def options(self):
        return list(
            SettingOption.objects.filter(setting__name="lectionary")
            .order_by("order")
            .values_list("name", "value", "abbreviation")
        )

    def test_adds_the_choice_and_keeps_share_links(self):
        Setting.objects.filter(name="lectionary").delete()
        setting = Setting.objects.create(name="lectionary", title="Lectionary", description="Old")
        for order, (name, value, abbreviation, _) in enumerate(migration.PREVIOUS_OPTIONS):
            setting.settingoption_set.create(name=name, value=value, abbreviation=abbreviation, order=order)
        kept = setting.settingoption_set.get(value=ALL).pk

        migration.forward(apps, None)
        setting.refresh_from_db()
        self.assertTrue(setting.description.startswith("When Morning Prayer is the principal liturgy"))
        self.assertEqual(
            self.options(),
            [("Standard", STANDARD, "A"), ("Holy Days", HOLY_DAYS, "C"), ("Holy Days & Sundays", ALL, "B")],
        )
        self.assertEqual(setting.settingoption_set.get(value=ALL).pk, kept)

        migration.backward(apps, None)
        self.assertEqual(self.options(), [("Standard Daily Office", STANDARD, "A"), ("Sundays & Holy Days", ALL, "B")])

    def test_import_settings_has_the_same_words(self):
        setting = next(s for s in minor_settings_dict if s["name"] == "lectionary")
        self.assertEqual(setting["help_text"], migration.DESCRIPTION)
        self.assertEqual(
            [(o["heading"], o["value"], o["text"]) for o in setting["options"]],
            [(name, value, text) for name, value, _, text in migration.OPTIONS],
        )
