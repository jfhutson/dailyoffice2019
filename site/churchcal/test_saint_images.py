import json
from types import SimpleNamespace
from unittest import mock

from django.test import SimpleTestCase

from churchcal import saint_images
from churchcal.api.serializer import CommemorationSerializer
from churchcal.models import Commemoration
from churchcal.saint_images import (
    MAPPING,
    NoImage,
    apply_mapping,
    describe,
    fetch_image,
    image_file_name,
    licence,
)


def meta(**values):
    return {key: {"value": value} for key, value in values.items()}


ENTITY = {
    "entities": {
        "Q312304": {
            "claims": {"P18": [{"rank": "normal", "mainsnak": {"datavalue": {"value": "Hilarius von Poitiers.jpg"}}}]}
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


def commemoration(**fields):
    item = SimpleNamespace(
        uuid="abc",
        name="Hilary of Poitiers, Bishop and Teacher of the Faith, 367",
        wikidata_id="Q312304",
        image=FakeImage(),
        image_title="",
        image_artist="",
        image_license="",
        image_license_url="",
        image_source_url="",
        image_approved=True,
        image_fetched_at=None,
        image_note="",
        saved=0,
    )
    item.save = lambda **kwargs: setattr(item, "saved", item.saved + 1)
    item.__dict__.update(fields)
    return item


@mock.patch.object(saint_images, "PAUSE", 0)
class FetchTests(SimpleTestCase):
    def test_fetches_a_public_domain_picture(self):
        item = commemoration()
        http = FakeHttp()
        self.assertTrue(fetch_image(item, http))
        self.assertEqual(item.image.name, "saints/abc.jpg")
        self.assertEqual(item.image.data, b"JPEG")
        self.assertEqual(item.image_title, "Saint Hilary of Poitiers")
        self.assertEqual(item.image_artist, "")  # "Unknown author" is left out of the credit
        self.assertEqual(item.image_license, "Public domain")
        self.assertEqual(item.image_source_url, "https://commons.wikimedia.org/wiki/File:Hilarius_von_Poitiers.jpg")
        # A new picture waits to be approved.
        self.assertFalse(item.image_approved)
        # The 800px copy, not the original.
        self.assertIn("800px", http.urls[-1])

    def with_licence(self, **values):
        commons = json.loads(json.dumps(COMMONS))
        commons["query"]["pages"]["1"]["imageinfo"][0]["extmetadata"] = meta(ObjectName="Saint Felix", **values)
        return commons

    def test_leaves_out_other_licences(self):
        item = commemoration()
        commons = self.with_licence(LicenseShortName="CC BY-NC-SA 4.0", Copyrighted="True", Artist="Jane Doe")
        self.assertFalse(fetch_image(item, FakeHttp(commons=commons)))
        self.assertFalse(item.image)
        self.assertIn("not public domain, CC BY or CC BY-SA (CC BY-NC-SA 4.0)", item.image_note)

    def test_keeps_cc_by_sa_with_its_author(self):
        item = commemoration()
        commons = self.with_licence(
            LicenseShortName="CC BY-SA 3.0",
            LicenseUrl="https://creativecommons.org/licenses/by-sa/3.0",
            Copyrighted="True",
            Artist='<a href="//commons.wikimedia.org/wiki/User:Jane">Jane Doe</a>',
        )
        self.assertTrue(fetch_image(item, FakeHttp(commons=commons)))
        self.assertEqual((item.image_license, item.image_artist), ("CC BY-SA 3.0", "Jane Doe"))
        self.assertEqual(item.image_license_url, "https://creativecommons.org/licenses/by-sa/3.0")

    def test_cc_by_needs_an_author_to_credit(self):
        item = commemoration()
        commons = self.with_licence(LicenseShortName="CC BY 2.0", Copyrighted="True", Artist="Unknown author")
        self.assertFalse(fetch_image(item, FakeHttp(commons=commons)))
        self.assertIn("needs credit, but its author isn't given", item.image_note)

    def test_items_without_an_image(self):
        item = commemoration()
        self.assertFalse(fetch_image(item, FakeHttp(entity={"entities": {"Q312304": {"claims": {}}}})))
        self.assertEqual(item.image_note, "The Wikidata item has no image (P18).")

    def test_only_pictures(self):
        item = commemoration()
        self.assertFalse(fetch_image(item, FakeHttp(picture=Response(content=b"<html>", mime="text/html"))))
        self.assertIn("not a picture", item.image_note)
        self.assertFalse(item.image)

    def test_keeps_the_same_picture_without_downloading_again(self):
        item = commemoration(image_source_url="https://commons.wikimedia.org/wiki/File:Hilarius_von_Poitiers.jpg")
        item.image.name = "saints/abc.jpg"
        http = FakeHttp()
        self.assertFalse(fetch_image(item, http))
        self.assertTrue(item.image_approved)
        self.assertEqual(len(http.urls), 2)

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
        self.assertEqual(image_file_name(entity, "Q1"), "new.jpg")
        self.assertIsNone(image_file_name({"entities": {}}, "Q1"))

    def test_title_falls_back_to_the_file_name(self):
        self.assertEqual(describe({}, "Saint_Agnes_by_Zurbaran.jpg"), ("Saint Agnes by Zurbaran", ""))


class MappingTests(SimpleTestCase):
    def test_matches_by_uuid_then_by_name(self):
        a = commemoration(uuid="u1", name="Agnes, Martyr at Rome, 304", wikidata_id="")
        b = commemoration(uuid="u2", name="Vincent, Deacon and Martyr, 304", wikidata_id="")
        c = commemoration(uuid="u3", name="Fabian, Bishop and Martyr, 250", wikidata_id="Q1")
        entries = [
            {"uuid": "u1", "name": "renamed", "wikidata_id": "Q178581"},
            {"uuid": "elsewhere", "name": "Vincent, Deacon and Martyr, 304", "wikidata_id": "Q207350"},
            {"uuid": "u3", "name": "Fabian, Bishop and Martyr, 250", "wikidata_id": "Q2"},
        ]
        self.assertEqual(apply_mapping(entries, [a, b, c]), 2)
        self.assertEqual((a.wikidata_id, b.wikidata_id), ("Q178581", "Q207350"))
        # IDs set by hand are kept unless asked.
        self.assertEqual(c.wikidata_id, "Q1")
        self.assertEqual(apply_mapping(entries, [c], overwrite=True), 1)
        self.assertEqual(c.wikidata_id, "Q2")

    def test_the_list_in_the_repository(self):
        data = json.loads(MAPPING.read_text(encoding="utf-8"))
        entries = data["commemorations"]
        self.assertGreater(len(entries), 200)
        for entry in entries:
            with self.subTest(name=entry["name"]):
                self.assertTrue(entry["uuid"])
                if entry.get("wikidata_id"):
                    self.assertRegex(entry["wikidata_id"], r"^Q\d+$")


class SerializerTests(SimpleTestCase):
    def test_image_only_when_approved(self):
        item = Commemoration(
            name="Hilary",
            image="saints/abc.jpg",
            image_title="Saint Hilary",
            image_license="Public domain",
            image_source_url="https://commons.wikimedia.org/wiki/File:Hilarius.jpg",
        )
        serializer = CommemorationSerializer()
        self.assertIsNone(serializer.get_image(item))
        item.image_approved = True
        image = serializer.get_image(item)
        self.assertEqual(image["url"], "/uploads/saints/abc.jpg")
        self.assertEqual(image["credit"], "Saint Hilary. Public domain, via Wikimedia Commons")
        item.image_artist = "Simone Martini"
        self.assertEqual(item.image_credit, "Saint Hilary, by Simone Martini. Public domain, via Wikimedia Commons")
        item.image = ""
        self.assertIsNone(serializer.get_image(item))
