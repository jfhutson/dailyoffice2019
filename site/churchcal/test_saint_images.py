import json
import tempfile
from types import SimpleNamespace
from unittest import mock

from django.core.files.base import ContentFile
from django.test import SimpleTestCase, TestCase, override_settings

from churchcal import saint_images
from churchcal.api.serializer import CommemorationSerializer
from churchcal.models import Calendar, Commemoration, CommemorationImage
from churchcal.saint_images import (
    MAPPING,
    apply_mapping,
    describe,
    entry_ids,
    fetch_image,
    image_file_names,
    licence,
    sync_pictures,
)


def meta(**values):
    return {key: {"value": value} for key, value in values.items()}


ENTITY = {
    "entities": {
        "Q44344": {
            "labels": {"en": {"language": "en", "value": "Hilary of Poitiers"}},
            "claims": {"P18": [{"rank": "normal", "mainsnak": {"datavalue": {"value": "Hilarius von Poitiers.jpg"}}}]},
        }
    }
}

COMMONS = {
    "query": {
        "pages": {
            "1": {
                "imageinfo": [
                    {
                        "thumburl": "https://upload.wikimedia.org/thumb/800px-Hilarius.jpg",
                        "url": "https://upload.wikimedia.org/Hilarius.jpg",
                        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Hilarius_von_Poitiers.jpg",
                        "extmetadata": meta(
                            LicenseShortName="Public domain",
                            Copyrighted="False",
                            ObjectName="Saint Hilary of Poitiers",
                            Artist='<a href="//commons.wikimedia.org/wiki/Creator:X">Unknown author</a>',
                        ),
                    }
                ]
            }
        }
    }
}


class Response:
    def __init__(self, payload=None, content=b"", mime="image/jpeg"):
        self.payload, self.content = payload, content
        self.headers = {"Content-Type": mime}

    def raise_for_status(self):
        pass

    def json(self):
        return self.payload

    def iter_content(self, size):
        yield self.content


class FakeHttp:
    """Wikidata, then Commons, then the picture."""

    def __init__(self, entity=ENTITY, commons=COMMONS, picture=Response(content=b"JPEG", mime="image/jpeg")):
        self.responses = {"wikidata": Response(entity), "commons": Response(commons), "picture": picture}
        self.urls = []

    def get(self, url, **kwargs):
        self.urls.append(url)
        self.params = getattr(self, "params", []) + [kwargs.get("params") or {}]
        if "wikidata.org" in url:
            return self.responses["wikidata"]
        if "commons.wikimedia.org/w/api.php" in url:
            return self.responses["commons"]
        return self.responses["picture"]


class FakeImage:
    def __init__(self):
        self.name, self.data, self.deleted = "", None, False

    def __bool__(self):
        return bool(self.name)

    def save(self, name, content, save=True):
        self.name, self.data = f"saints/{name}", content.read()

    def delete(self, save=True):
        self.deleted, self.name = True, ""


def picture(**fields):
    item = SimpleNamespace(
        commemoration_id="abc",
        wikidata_id="Q44344",
        commons_file="",
        subject="",
        image=FakeImage(),
        title="",
        artist="",
        license="",
        license_url="",
        source_url="",
        approved=True,
        fetched_at=None,
        note="",
        saved=0,
    )
    item.save = lambda **kwargs: setattr(item, "saved", item.saved + 1)
    item.__dict__.update(fields)
    return item


@mock.patch.object(saint_images, "PAUSE", 0)
class FetchTests(SimpleTestCase):
    def test_fetches_a_public_domain_picture(self):
        item = picture()
        http = FakeHttp()
        self.assertTrue(fetch_image(item, http))
        self.assertEqual(item.image.name, "saints/abc-Q44344.jpg")
        self.assertEqual(item.image.data, b"JPEG")
        self.assertEqual(item.subject, "Hilary of Poitiers")
        self.assertEqual(item.title, "Saint Hilary of Poitiers")
        self.assertEqual(item.artist, "")  # "Unknown author" is left out of the credit
        self.assertEqual(item.license, "Public domain")
        self.assertEqual(item.source_url, "https://commons.wikimedia.org/wiki/File:Hilarius_von_Poitiers.jpg")
        # A new picture waits to be approved.
        self.assertFalse(item.approved)
        # The 800px copy, not the original.
        self.assertIn("800px", http.urls[-1])

    def with_licence(self, **values):
        commons = json.loads(json.dumps(COMMONS))
        commons["query"]["pages"]["1"]["imageinfo"][0]["extmetadata"] = meta(ObjectName="Saint Felix", **values)
        return commons

    def test_leaves_out_other_licences(self):
        item = picture()
        commons = self.with_licence(LicenseShortName="CC BY-NC-SA 4.0", Copyrighted="True", Artist="Jane Doe")
        self.assertFalse(fetch_image(item, FakeHttp(commons=commons)))
        self.assertFalse(item.image)
        self.assertIn("not public domain, CC BY or CC BY-SA (CC BY-NC-SA 4.0)", item.note)
        # Whom it would show is still recorded, for the admin.
        self.assertEqual(item.subject, "Hilary of Poitiers")

    def test_keeps_cc_by_sa_with_its_author(self):
        item = picture()
        commons = self.with_licence(
            LicenseShortName="CC BY-SA 3.0",
            LicenseUrl="https://creativecommons.org/licenses/by-sa/3.0",
            Copyrighted="True",
            Artist='<a href="//commons.wikimedia.org/wiki/User:Jane">Jane Doe</a>',
        )
        self.assertTrue(fetch_image(item, FakeHttp(commons=commons)))
        self.assertEqual((item.license, item.artist), ("CC BY-SA 3.0", "Jane Doe"))
        self.assertEqual(item.license_url, "https://creativecommons.org/licenses/by-sa/3.0")

    def test_cc_by_needs_an_author_to_credit(self):
        item = picture()
        commons = self.with_licence(LicenseShortName="CC BY 2.0", Copyrighted="True", Artist="Unknown author")
        self.assertFalse(fetch_image(item, FakeHttp(commons=commons)))
        self.assertIn("needs credit, but its author isn't given", item.note)

    def test_items_without_an_image(self):
        item = picture()
        entity = {"entities": {"Q44344": {"labels": {"en": {"value": "Hilary"}}, "claims": {}}}}
        self.assertFalse(fetch_image(item, FakeHttp(entity=entity)))
        self.assertEqual(item.note, "Neither the Wikipedia article nor the Wikidata item has an image.")
        self.assertEqual(item.subject, "Hilary")

    def test_only_pictures(self):
        item = picture()
        self.assertFalse(fetch_image(item, FakeHttp(picture=Response(content=b"<html>", mime="text/html"))))
        self.assertIn("not a picture", item.note)
        self.assertFalse(item.image)

    def test_keeps_the_same_picture_without_downloading_again(self):
        item = picture(source_url="https://commons.wikimedia.org/wiki/File:Hilarius_von_Poitiers.jpg")
        item.image.name = "saints/abc-Q44344.jpg"
        http = FakeHttp()
        self.assertFalse(fetch_image(item, http))
        self.assertTrue(item.approved)
        self.assertEqual(len(http.urls), 2)

    def test_a_chosen_commons_file_instead_of_the_items_image(self):
        item = picture(commons_file="File:Guido Reni - Saint James the Greater.jpg")
        http = FakeHttp()
        self.assertTrue(fetch_image(item, http))
        titles = [params.get("titles") for params in http.params if params.get("titles")]
        self.assertEqual(titles, ["File:Guido Reni - Saint James the Greater.jpg"])
        self.assertEqual(item.subject, "Hilary of Poitiers")  # still named from the item

    def two_images(self):
        entity = json.loads(json.dumps(ENTITY))
        entity["entities"]["Q44344"]["claims"]["P18"] = [
            {"rank": "normal", "mainsnak": {"datavalue": {"value": "Early.jpg"}}},
            {"rank": "preferred", "mainsnak": {"datavalue": {"value": "Best.jpg"}}},
        ]
        return entity

    def commons_titles(self, http):
        return [params.get("titles") for params in http.params if params.get("titles")]

    def test_takes_the_preferred_image(self):
        item = picture()
        http = FakeHttp(entity=self.two_images())
        self.assertTrue(fetch_image(item, http))
        self.assertEqual(self.commons_titles(http), ["File:Best.jpg"])

    def test_falls_back_when_the_preferred_image_cannot_be_used(self):
        item = picture()
        http = FakeHttp(entity=self.two_images())
        closed = self.with_licence(LicenseShortName="Copyrighted free use", Copyrighted="True")
        answers = iter([Response(closed), Response(COMMONS)])
        ask = http.get

        def get(url, **kwargs):
            response = ask(url, **kwargs)  # records the request
            return next(answers) if "commons.wikimedia.org/w/api.php" in url else response

        http.get = get
        self.assertTrue(fetch_image(item, http))
        self.assertEqual(self.commons_titles(http), ["File:Best.jpg", "File:Early.jpg"])
        self.assertEqual(item.license, "Public domain")

    def with_article(self, **page):
        """A client whose item has a Wikipedia article with this top picture."""
        entity = json.loads(json.dumps(ENTITY))
        entity["entities"]["Q44344"]["sitelinks"] = {"enwiki": {"title": "Hilary of Poitiers"}}
        http = FakeHttp(entity=entity)
        ask = http.get

        def get(url, **kwargs):
            response = ask(url, **kwargs)  # records the request
            return Response({"query": {"pages": {"1": page}}}) if "wikipedia.org" in url else response

        http.get = get
        return http

    def test_takes_the_picture_at_the_top_of_the_wikipedia_article(self):
        http = self.with_article(pageimage="Top_of_the_article.jpg")
        self.assertTrue(fetch_image(picture(), http))
        self.assertEqual(self.commons_titles(http), ["Hilary of Poitiers", "File:Top of the article.jpg"])

    def test_takes_the_items_image_when_the_article_has_none(self):
        http = self.with_article(title="Hilary of Poitiers")
        self.assertTrue(fetch_image(picture(), http))
        self.assertEqual(self.commons_titles(http)[-1], "File:Hilarius von Poitiers.jpg")

    def test_takes_the_items_image_when_the_articles_is_not_on_commons(self):
        http = self.with_article(pageimage="Fair_use.jpg")
        ask = http.get

        def get(url, **kwargs):
            response = ask(url, **kwargs)
            if (kwargs.get("params") or {}).get("titles") == "File:Fair use.jpg":
                return Response({"query": {"pages": {"-1": {"missing": ""}}}})
            return response

        http.get = get
        self.assertTrue(fetch_image(picture(), http))
        self.assertEqual(self.commons_titles(http)[1:], ["File:Fair use.jpg", "File:Hilarius von Poitiers.jpg"])

    def test_a_chosen_file_is_used_instead_of_the_articles_picture(self):
        http = self.with_article(pageimage="Top.jpg")
        self.assertTrue(fetch_image(picture(commons_file="Better.jpg"), http))
        self.assertEqual(self.commons_titles(http), ["File:Better.jpg"])

    def test_gives_the_preferred_images_reason_when_none_can_be_used(self):
        item = picture()
        commons = self.with_licence(LicenseShortName="CC BY-NC 4.0", Copyrighted="True")
        self.assertFalse(fetch_image(item, FakeHttp(entity=self.two_images(), commons=commons)))
        self.assertIn("Best.jpg is not public domain", item.note)

    def test_sends_a_user_agent(self):
        self.assertIn("dailyoffice2019.com", saint_images.session().headers["User-Agent"])


class LicenceTests(SimpleTestCase):
    def test_public_domain_and_cc0(self):
        self.assertTrue(licence(meta(LicenseShortName="Public domain", Copyrighted="False"))[0])
        self.assertTrue(licence(meta(LicenseShortName="PD-Art", Copyrighted="False"))[0])
        self.assertTrue(licence(meta(LicenseShortName="CC0"))[0])
        # Commons flags CC0 files as copyrighted; CC0 waives those rights.
        self.assertTrue(licence(meta(LicenseShortName="CC0", Copyrighted="True"))[0])
        self.assertTrue(licence(meta(LicenseShortName="No restrictions", Copyrighted="False"))[0])

    def test_attribution_licences(self):
        for name in ("CC BY-SA 3.0", "CC BY 2.0", "CC BY 4.0", "CC BY-SA 2.0 fr", "CC BY-SA 2.5"):
            with self.subTest(name=name):
                self.assertTrue(licence(meta(LicenseShortName=name, Copyrighted="True"))[0])

    def test_everything_else(self):
        for name in (
            "CC BY-NC 4.0",
            "CC BY-ND 2.0",
            "CC BY-NC-SA 3.0",
            "Copyrighted free use",
            "Fair use",
            "GFDL",
            "",
        ):
            with self.subTest(name=name):
                self.assertFalse(licence(meta(LicenseShortName=name, Copyrighted="True"))[0])
        # Both must agree: "Public domain" with Copyrighted True, or with no flag, is left out.
        self.assertFalse(licence(meta(LicenseShortName="Public domain", Copyrighted="True"))[0])
        self.assertFalse(licence(meta(LicenseShortName="Public domain"))[0])

    def test_file_name_skips_deprecated_images(self):
        entity = {
            "entities": {
                "Q1": {
                    "claims": {
                        "P18": [
                            {"rank": "deprecated", "mainsnak": {"datavalue": {"value": "old.jpg"}}},
                            {"rank": "normal", "mainsnak": {"datavalue": {"value": "new.jpg"}}},
                        ]
                    }
                }
            }
        }
        self.assertEqual(image_file_names(entity, "Q1"), ["new.jpg"])
        self.assertEqual(image_file_names({"entities": {}}, "Q1"), [])

    def test_file_names_put_preferred_images_first(self):
        entity = {
            "entities": {
                "Q1": {
                    "claims": {
                        "P18": [
                            {"rank": "normal", "mainsnak": {"datavalue": {"value": "early.jpg"}}},
                            {"rank": "preferred", "mainsnak": {"datavalue": {"value": "best.jpg"}}},
                        ]
                    }
                }
            }
        }
        self.assertEqual(image_file_names(entity, "Q1"), ["best.jpg", "early.jpg"])

    def test_title_falls_back_to_the_file_name(self):
        self.assertEqual(describe({}, "Saint_Agnes_by_Zurbaran.jpg"), ("Saint Agnes by Zurbaran", ""))


class MappingTests(SimpleTestCase):
    def commemoration(self, **fields):
        item = SimpleNamespace(uuid="", name="", wikidata_ids="", saved=0)
        item.save = lambda **kwargs: setattr(item, "saved", item.saved + 1)
        item.__dict__.update(fields)
        return item

    def test_matches_by_uuid_then_by_name(self):
        a = self.commemoration(uuid="u1", name="Agnes, Martyr at Rome, 304")
        b = self.commemoration(uuid="u2", name="Timothy and Titus, Companions of Paul the Apostle")
        c = self.commemoration(uuid="u3", name="Fabian, Bishop and Martyr, 250", wikidata_ids="Q1")
        entries = [
            {"uuid": "u1", "name": "renamed", "wikidata_ids": ["Q210096"]},
            {"uuid": "elsewhere", "name": b.name, "wikidata_ids": ["Q212647", "Q320136"]},
            {"uuid": "u3", "name": "Fabian, Bishop and Martyr, 250", "wikidata_id": "Q2", "files": {"Q2": "F.jpg"}},
        ]
        self.assertEqual(apply_mapping(entries, [a, b, c]), 2)
        self.assertEqual(c.chosen_files, {"Q2": "F.jpg"})
        self.assertEqual((a.wikidata_ids, b.wikidata_ids), ("Q210096", "Q212647, Q320136"))
        # IDs set by hand are kept unless asked.
        self.assertEqual(c.wikidata_ids, "Q1")
        self.assertEqual(apply_mapping(entries, [c], overwrite=True), 1)
        self.assertEqual(c.wikidata_ids, "Q2")

    def test_entry_ids(self):
        self.assertEqual(entry_ids({"wikidata_ids": ["Q1", "Q2"]}), "Q1, Q2")
        self.assertEqual(entry_ids({"wikidata_id": "Q3"}), "Q3")
        self.assertEqual(entry_ids({"wikidata_ids": []}), "")

    def test_the_list_in_the_repository(self):
        entries = json.loads(MAPPING.read_text(encoding="utf-8"))["commemorations"]
        self.assertGreater(len(entries), 200)
        for entry in entries:
            with self.subTest(name=entry["name"]):
                self.assertTrue(entry["uuid"])
                for qid in entry["wikidata_ids"]:
                    self.assertRegex(qid, r"^Q\d+$")
        pairs = {e["name"]: e["wikidata_ids"] for e in entries if len(e["wikidata_ids"]) > 1}
        self.assertEqual(pairs["Timothy and Titus, Companions of Paul the Apostle"], ["Q212647", "Q320136"])
        self.assertEqual(len(pairs["Lazarus, Mary and Martha of Bethany, Companions of our Lord"]), 3)
        for entry in entries:
            for qid in entry.get("files", {}):
                self.assertIn(qid, entry["wikidata_ids"])


@override_settings(MEDIA_ROOT=tempfile.mkdtemp())
class PicturesTests(TestCase):
    def setUp(self):
        calendar = Calendar.objects.create(name="ACNA", year="2019", abbreviation="ACNA", google_sheet_id="x")
        self.commemoration = Commemoration.objects.create(
            name="Timothy and Titus, Companions of Paul the Apostle", calendar=calendar
        )

    def picture(self, qid, **fields):
        image = CommemorationImage(commemoration=self.commemoration, wikidata_id=qid, **fields)
        image.image.save(f"{qid}.jpg", ContentFile(b"JPEG"), save=False)
        image.save()
        return image

    def test_one_picture_for_each_item_in_order(self):
        self.commemoration.wikidata_ids = "Q212647, Q320136"
        pictures = sync_pictures(self.commemoration, [])
        self.assertEqual([p.wikidata_id for p in pictures], ["Q212647", "Q320136"])
        self.assertEqual([p.position for p in pictures], [0, 1])
        # Reordering, adding and removing items.
        old = self.picture("Q999")
        self.commemoration.wikidata_ids = "Q320136 Q212647"
        pictures = sync_pictures(self.commemoration, list(self.commemoration.images.all()))
        self.assertEqual([(p.wikidata_id, p.position) for p in pictures], [("Q320136", 0), ("Q212647", 1)])
        self.assertFalse(CommemorationImage.objects.filter(pk=old.pk).exists())
        self.assertEqual(self.commemoration.images.count(), 2)

    def test_files_chosen_by_the_list(self):
        self.commemoration.wikidata_ids = "Q43999"
        self.commemoration.chosen_files = {"Q43999": "Guido Reni - Saint James the Greater.jpg"}
        (first,) = sync_pictures(self.commemoration, [])
        self.assertEqual(first.commons_file, "Guido Reni - Saint James the Greater.jpg")
        self.assertTrue(first.needs_fetch)
        # One set in the admin is kept.
        first.commons_file = "Chosen by hand.jpg"
        first.save()
        (again,) = sync_pictures(self.commemoration, list(self.commemoration.images.all()))
        self.assertEqual(again.commons_file, "Chosen by hand.jpg")

    def test_ids_ignore_anything_else(self):
        self.commemoration.wikidata_ids = "Q1, q2; Q3  nonsense,Q4"
        self.assertEqual(self.commemoration.wikidata_id_list, ["Q1", "Q3", "Q4"])

    def test_api_shows_approved_pictures_in_order(self):
        second = self.picture("Q320136", position=1, subject="Titus", title="Saint Titus", approved=True)
        first = self.picture(
            "Q212647",
            position=0,
            subject="Timothy",
            title="Saint Timothy",
            artist="Jane Doe",
            license="CC BY-SA 3.0",
            approved=True,
        )
        self.picture("Q1", position=2, subject="Not yet", approved=False)
        images = CommemorationSerializer().get_images(self.commemoration)
        self.assertEqual([i["subject"] for i in images], ["Timothy", "Titus"])
        self.assertEqual(images[0]["url"], first.image.url)
        self.assertEqual(images[0]["credit"], "Saint Timothy, by Jane Doe. CC BY-SA 3.0, via Wikimedia Commons")
        self.assertEqual(images[1]["credit"], "Saint Titus. Wikimedia Commons")
        second.approved = False
        second.save()
        self.assertEqual(len(CommemorationSerializer().get_images(self.commemoration)), 1)

    def test_api_shows_pictures_for_copies_made_by_the_calendar(self):
        # A feast moved to another day, or kept as an eve, is a copy with no pk.
        self.picture("Q212647", subject="Timothy", approved=True)
        copy = self.commemoration.copy()
        self.assertIsNone(copy.pk)
        self.assertEqual([i["subject"] for i in CommemorationSerializer().get_images(copy)], ["Timothy"])

    def test_no_pictures_for_objects_without_them(self):
        self.assertEqual(CommemorationSerializer().get_images(SimpleNamespace(name="Feria")), [])
