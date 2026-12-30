"""
Freely licensed pictures of the saints, kept on this site
==========================================================
Each commemoration can name its Wikidata item (``wikidata_ids``), or one item
for each saint of a pair or group ("Q212647, Q320136" for Timothy and Titus);
each item gets its own ``CommemorationImage``, shown side by side in that
order. The picture is the one at the top of the item's English Wikipedia
article. The item's own image (property P18) is used only where the article has
no picture or this site can't use it, or where the list names it because it is
plainly better (``files``, below). Either way it is a file on Wikimedia Commons.
This module:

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
``fetch_saint_images`` command. Its ``files`` name a Commons file to use for an
item instead of the one chosen above.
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
WIKIPEDIA_API = "https://en.wikipedia.org/w/api.php"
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

    def __init__(self, message, subject=""):
        super().__init__(message)
        self.subject = subject


def plain(html):
    """Text from a Commons metadata value, which may hold HTML."""
    text = re.sub(r"<[^>]+>", " ", str(html or ""))
    return re.sub(r"\s+", " ", unescape(text)).strip()


def item_label(entity, qid):
    """The item's English name, e.g. "Titus"."""
    labels = (entity.get("entities", {}).get(qid) or {}).get("labels", {})
    return (labels.get("en") or {}).get("value", "")


def image_file_names(entity, qid):
    """The Commons files named by the item's P18, best first: those of preferred rank, then
    those of normal rank (C. S. Lewis has both). Deprecated images are left out."""
    claims = (entity.get("entities", {}).get(qid) or {}).get("claims", {})
    names = []
    for rank in ("preferred", "normal"):
        for claim in claims.get("P18", []):
            value = claim.get("mainsnak", {}).get("datavalue", {}).get("value")
            if claim.get("rank", "normal") == rank and value and value not in names:
                names.append(value)
    return names


def article_title(entity, qid):
    """The title of the item's English Wikipedia article, or ""."""
    sitelinks = (entity.get("entities", {}).get(qid) or {}).get("sitelinks", {})
    return (sitelinks.get("enwiki") or {}).get("title", "")


def article_image(title, http):
    """The name of the picture at the top of an English Wikipedia article, or "". It may be
    a file kept only on Wikipedia (fair use), which ``describe_file`` won't find on Commons."""
    time.sleep(PAUSE)
    response = http.get(
        WIKIPEDIA_API,
        params={
            "action": "query",
            "format": "json",
            "titles": title,
            "redirects": 1,
            "prop": "pageimages",
            "piprop": "name",
            "pilicense": "any",
        },
        timeout=30,
    )
    response.raise_for_status()
    pages = response.json().get("query", {}).get("pages", {})
    return next(iter(pages.values()), {}).get("pageimage", "").replace("_", " ")


def candidate_files(entity, qid, http):
    """The Commons files to try, best first: the picture at the top of the Wikipedia
    article, then the item's own images."""
    title = article_title(entity, qid)
    top = article_image(title, http) if title else ""
    names = image_file_names(entity, qid)
    return ([top] if top else []) + [name for name in names if name.replace("_", " ") != top]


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


def find_image(qid, http, file_name=None):
    """Everything about the item's image (or about ``file_name``, a Commons file chosen
    instead), or NoImage. The first of ``candidate_files`` this site may use is taken; if
    none may be used, the best one's reason is given."""
    response = http.get(WIKIDATA_ENTITY.format(qid=qid), timeout=30)
    response.raise_for_status()
    entity = response.json()
    subject = item_label(entity, qid)
    chosen = re.sub(r"^File:", "", (file_name or "").strip())
    names = [chosen] if chosen else candidate_files(entity, qid, http)
    if not names:
        raise NoImage("Neither the Wikipedia article nor the Wikidata item has an image.", subject)
    first_reason = None
    for name in names:
        try:
            return describe_file(name, subject, http)
        except NoImage as reason:
            first_reason = first_reason or reason
    raise first_reason


def describe_file(file_name, subject, http):
    """Everything about one Commons file, or NoImage if this site may not use it."""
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
        raise NoImage(f"Commons has no file named {file_name}.", subject)
    metadata = info.get("extmetadata", {})
    allowed, name, url = licence(metadata)
    if not allowed:
        raise NoImage(f"{file_name} is not public domain, CC BY or CC BY-SA ({name or 'no licence given'}).", subject)
    title, artist = describe(metadata, file_name)
    if needs_credit(name) and not artist:
        raise NoImage(f"{file_name} is under {name}, which needs credit, but its author isn't given.", subject)
    return {
        "subject": subject,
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


def fetch_image(picture, http):
    """Fetch, check and store one ``CommemorationImage``. Returns True if its picture changed."""
    picture.fetched_at = timezone.now()
    try:
        found = find_image(picture.wikidata_id, http, picture.commons_file)
        picture.subject = found["subject"] or picture.subject
        if picture.image and found["source_url"] == picture.source_url:
            picture.note = ""
            picture.save()
            return False
        time.sleep(PAUSE)
        data, extension = download(found["download_url"], http)
    except NoImage as reason:
        picture.subject = reason.subject or picture.subject
        picture.note = str(reason)
        picture.save()
        return False
    if picture.image:
        picture.image.delete(save=False)
    picture.image.save(f"{picture.commemoration_id}-{picture.wikidata_id}.{extension}", ContentFile(data), save=False)
    picture.title = found["title"]
    picture.artist = found["artist"]
    picture.license = found["license"]
    picture.license_url = found["license_url"]
    picture.source_url = found["source_url"]
    picture.note = ""
    # A new picture waits for someone to check it.
    picture.approved = False
    picture.save()
    return True


def sync_pictures(commemoration, pictures):
    """Make the commemoration's pictures match its Wikidata items, in order.

    ``pictures`` is its existing ``CommemorationImage`` list; returns the new list,
    creating and reordering rows (``create`` is the model's manager method) and
    deleting the pictures of items no longer listed."""
    from churchcal.models import CommemorationImage

    wanted = commemoration.wikidata_id_list
    # Commons files the list chose for some items (``files`` in saint_wikidata.json).
    chosen = getattr(commemoration, "chosen_files", None) or {}
    by_id = {picture.wikidata_id: picture for picture in pictures}
    for picture in pictures:
        if picture.wikidata_id not in wanted:
            if picture.image:
                picture.image.delete(save=False)
            picture.delete()
    result = []
    for position, qid in enumerate(wanted):
        picture = by_id.get(qid)
        if picture is None:
            picture = CommemorationImage.objects.create(
                commemoration=commemoration, wikidata_id=qid, position=position
            )
        elif picture.position != position:
            picture.position = position
            picture.save(update_fields=["position"])
        # A file chosen by the list is used unless one has been set in the admin.
        if chosen.get(qid) and not picture.commons_file:
            picture.commons_file = chosen[qid]
            picture.save(update_fields=["commons_file"])
            picture.needs_fetch = True
        result.append(picture)
    return result


def entry_ids(entry):
    """The Wikidata items of one entry of the list: ``wikidata_ids`` or ``wikidata_id``."""
    ids = entry.get("wikidata_ids") or ([entry["wikidata_id"]] if entry.get("wikidata_id") else [])
    return ", ".join(ids)


def load_mapping(path=MAPPING):
    """The list of commemorations and their Wikidata items."""
    with open(path, encoding="utf-8") as file:
        return [entry for entry in json.load(file)["commemorations"] if entry_ids(entry)]


def apply_mapping(entries, commemorations, overwrite=False):
    """Set ``wikidata_ids`` from the list, matching by uuid, then by exact name. Returns the number set."""
    by_uuid = {str(c.uuid): c for c in commemorations}
    by_name = {}
    for c in commemorations:
        by_name.setdefault(c.name, []).append(c)
    changed = 0
    for entry in entries:
        found = by_uuid.get(entry.get("uuid", ""))
        matches = [found] if found else by_name.get(entry.get("name", ""), [])
        ids = entry_ids(entry)
        for commemoration in matches:
            commemoration.chosen_files = entry.get("files") or {}
            if commemoration.wikidata_ids and not overwrite:
                continue
            if commemoration.wikidata_ids != ids:
                commemoration.wikidata_ids = ids
                commemoration.save(update_fields=["wikidata_ids"])
                changed += 1
    return changed
