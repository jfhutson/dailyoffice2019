"""
Freely licensed pictures of the saints, kept on this site
==========================================================
Each commemoration can name its Wikidata item (``wikidata_id``). The item's
image (property P18) is a file on Wikimedia Commons. This module:

1. reads the file's licence from the Commons API (``extmetadata``) and keeps it
   only if it is in the public domain (or CC0), or under CC BY or CC BY-SA
   with a named author to credit (those licences require credit, which the
   page gives; CC BY-SA's share-alike term only applies to changed copies, and
   the picture is shown unchanged apart from its size);
2. downloads a copy (800px wide) to this site's storage, so the page never
   depends on another site staying up; and
3. records the title, artist, licence and Commons page for a credit line.

A fetched image is not shown until someone approves it in the admin, after
checking that it shows the right saint or feast.

Wikimedia asks automated clients to send a User-Agent with contact details
and to keep their request rate low; ``USER_AGENT`` and ``PAUSE`` do that.

The list of which Wikidata item each commemoration is lives in
``churchcal/data/saint_wikidata.json`` and is loaded by the
``fetch_saint_images`` command.
"""

import json
import re
import time
from html import unescape
from pathlib import Path

import requests
from django.core.files.base import ContentFile
from django.utils import timezone

USER_AGENT = "DailyOffice2019/1.0 (https://dailyoffice2019.com; feedback@dailyoffice2019.com) python-requests"
WIKIDATA_ENTITY = "https://www.wikidata.org/wiki/Special:EntityData/{qid}.json"
COMMONS_API = "https://commons.wikimedia.org/w/api.php"
WIDTH = 800
MAX_BYTES = 8 * 1024 * 1024
PAUSE = 1.0
MAPPING = Path(__file__).parent / "data" / "saint_wikidata.json"

# Commons' short licence names for files with no copyright.
PUBLIC_DOMAIN_LICENSES = {"public domain", "cc0", "pdm", "no restrictions"}
# Creative Commons Attribution and Attribution-ShareAlike, any version or port
# ("CC BY 2.0", "CC BY-SA 4.0", "CC BY-SA 2.0 fr"). NonCommercial and
# NoDerivatives licences, "Copyrighted free use" and fair use are left out.
ATTRIBUTION_LICENSE = re.compile(r"^CC BY(-SA)? \d(\.\d)?( [a-z]{2})?$")

EXTENSIONS = {"image/jpeg": "jpg", "image/png": "png", "image/gif": "gif", "image/webp": "webp"}


class NoImage(Exception):
    """The item has no usable freely licensed image; the message says why."""


def plain(html):
    """Text from a Commons metadata value, which may hold HTML."""
    text = re.sub(r"<[^>]+>", " ", str(html or ""))
    return re.sub(r"\s+", " ", unescape(text)).strip()


def image_file_name(entity, qid):
    """The Commons file named by the item's P18, or None."""
    claims = (entity.get("entities", {}).get(qid) or {}).get("claims", {})
    for claim in claims.get("P18", []):
        if claim.get("rank") == "deprecated":
            continue
        value = claim.get("mainsnak", {}).get("datavalue", {}).get("value")
        if value:
            return value
    return None


def licence(metadata):
    """(may be used, short name, url) from Commons ``extmetadata``. CC BY and CC BY-SA
    also need an author to credit; ``find_image`` checks that."""
    name = plain(metadata.get("LicenseShortName", {}).get("value"))
    url = plain(metadata.get("LicenseUrl", {}).get("value"))
    copyrighted = plain(metadata.get("Copyrighted", {}).get("value")).lower()
    if name.lower() == "cc0":
        # A waiver of all rights; Commons still flags these files as copyrighted.
        return True, name, url
    if ATTRIBUTION_LICENSE.match(name):
        return True, name, url
    public = name.lower() in PUBLIC_DOMAIN_LICENSES or name.upper().startswith("PD")
    # Commons warns these values are unreliable for files under several licences,
    # so both must agree.
    if copyrighted != "false":
        public = False
    return public, name, url


def needs_credit(license_name):
    return bool(ATTRIBUTION_LICENSE.match(license_name or ""))


def describe(metadata, file_name):
    """Title and artist for the credit line."""
    title = plain(metadata.get("ObjectName", {}).get("value"))
    if not title:
        title = re.sub(r"\.[A-Za-z0-9]+$", "", file_name).replace("_", " ")
    artist = plain(metadata.get("Artist", {}).get("value"))
    if artist.lower() in {"unknown", "unknown author", "anonymous"}:
        artist = ""
    return title[:500], artist[:500]


def session():
    s = requests.Session()
    s.headers["User-Agent"] = USER_AGENT
    return s


def find_image(qid, http):
    """Everything about the item's image, or NoImage."""
    response = http.get(WIKIDATA_ENTITY.format(qid=qid), timeout=30)
    response.raise_for_status()
    file_name = image_file_name(response.json(), qid)
    if not file_name:
        raise NoImage("The Wikidata item has no image (P18).")
    time.sleep(PAUSE)
    response = http.get(
        COMMONS_API,
        params={
            "action": "query",
            "format": "json",
            "titles": f"File:{file_name}",
            "prop": "imageinfo",
            "iiprop": "url|mime|extmetadata",
            "iiurlwidth": WIDTH,
        },
        timeout=30,
    )
    response.raise_for_status()
    pages = response.json().get("query", {}).get("pages", {})
    info = next(iter(pages.values()), {}).get("imageinfo", [None])[0]
    if not info:
        raise NoImage(f"Commons has no file named {file_name}.")
    metadata = info.get("extmetadata", {})
    allowed, name, url = licence(metadata)
    if not allowed:
        raise NoImage(f"{file_name} is not public domain, CC BY or CC BY-SA ({name or 'no licence given'}).")
    title, artist = describe(metadata, file_name)
    if needs_credit(name) and not artist:
        raise NoImage(f"{file_name} is under {name}, which needs credit, but its author isn't given.")
    return {
        "file_name": file_name,
        "download_url": info.get("thumburl") or info.get("url"),
        "source_url": info.get("descriptionurl", ""),
        "title": title,
        "artist": artist,
        "license": name,
        "license_url": url,
    }


def download(url, http):
    """The image's bytes and file extension."""
    response = http.get(url, timeout=60, stream=True)
    response.raise_for_status()
    mime = response.headers.get("Content-Type", "").split(";")[0].strip().lower()
    if mime not in EXTENSIONS:
        raise NoImage(f"The file is not a picture this site can show ({mime or 'unknown type'}).")
    data = b""
    for chunk in response.iter_content(64 * 1024):
        data += chunk
        if len(data) > MAX_BYTES:
            raise NoImage("The file is too large.")
    return data, EXTENSIONS[mime]


def fetch_image(commemoration, http):
    """Fetch, check and store the image for one commemoration. Returns True if it changed."""
    commemoration.image_fetched_at = timezone.now()
    try:
        found = find_image(commemoration.wikidata_id, http)
        if commemoration.image and found["source_url"] == commemoration.image_source_url:
            commemoration.image_note = ""
            commemoration.save()
            return False
        time.sleep(PAUSE)
        data, extension = download(found["download_url"], http)
    except NoImage as reason:
        commemoration.image_note = str(reason)
        commemoration.save()
        return False
    if commemoration.image:
        commemoration.image.delete(save=False)
    commemoration.image.save(f"{commemoration.uuid}.{extension}", ContentFile(data), save=False)
    commemoration.image_title = found["title"]
    commemoration.image_artist = found["artist"]
    commemoration.image_license = found["license"]
    commemoration.image_license_url = found["license_url"]
    commemoration.image_source_url = found["source_url"]
    commemoration.image_note = ""
    # A new picture waits for someone to check it.
    commemoration.image_approved = False
    commemoration.save()
    return True


def load_mapping(path=MAPPING):
    """The list of commemorations and their Wikidata items."""
    with open(path, encoding="utf-8") as file:
        return [entry for entry in json.load(file)["commemorations"] if entry.get("wikidata_id")]


def apply_mapping(entries, commemorations, overwrite=False):
    """Set ``wikidata_id`` from the list, matching by uuid, then by exact name. Returns the number set."""
    by_uuid = {str(c.uuid): c for c in commemorations}
    by_name = {}
    for c in commemorations:
        by_name.setdefault(c.name, []).append(c)
    changed = 0
    for entry in entries:
        found = by_uuid.get(entry.get("uuid", ""))
        matches = [found] if found else by_name.get(entry.get("name", ""), [])
        for commemoration in matches:
            if commemoration.wikidata_id and not overwrite:
                continue
            if commemoration.wikidata_id != entry["wikidata_id"]:
                commemoration.wikidata_id = entry["wikidata_id"]
                commemoration.save(update_fields=["wikidata_id"])
                changed += 1
    return changed
