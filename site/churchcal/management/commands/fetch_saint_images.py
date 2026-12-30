from django.core.management.base import BaseCommand

from churchcal.models import Commemoration
from churchcal.saint_images import MAPPING, apply_mapping, fetch_image, load_mapping, session, sync_pictures


class Command(BaseCommand):
    help = (
        "Fetch public-domain, CC BY and CC BY-SA pictures of the saints from Wikimedia Commons and keep a copy "
        "on this site, one for each Wikidata item of a commemoration (so pairs and groups get one each): the one "
        "at the top of the Wikipedia article, or else the item's own image. "
        "Reads which items each commemoration has from churchcal/data/saint_wikidata.json. "
        "New pictures are not shown until approved in the admin."
    )

    def add_arguments(self, parser):
        parser.add_argument("--mapping", default=str(MAPPING), help="The list of commemorations and Wikidata items.")
        parser.add_argument(
            "--overwrite-ids",
            action="store_true",
            help="Replace Wikidata IDs already set (e.g. by hand in the admin).",
        )
        parser.add_argument("--refresh", action="store_true", help="Check pictures already fetched.")
        parser.add_argument("--limit", type=int, default=0, help="Stop after this many commemorations.")
        parser.add_argument("--ids-only", action="store_true", help="Only set the Wikidata IDs; download nothing.")

    def handle(self, *args, **options):
        commemorations = list(Commemoration.objects.prefetch_related("images"))
        changed = apply_mapping(load_mapping(options["mapping"]), commemorations, options["overwrite_ids"])
        self.stdout.write(f"Set the Wikidata items of {changed} commemorations.")
        if options["ids_only"]:
            return

        todo = [c for c in commemorations if c.wikidata_id_list]
        if options["limit"]:
            todo = todo[: options["limit"]]
        http = session()
        fetched = 0
        for commemoration in todo:
            for picture in sync_pictures(commemoration, list(commemoration.images.all())):
                if picture.image and not options["refresh"] and not getattr(picture, "needs_fetch", False):
                    continue
                label = f"{commemoration.name} ({picture.wikidata_id})"
                try:
                    if fetch_image(picture, http):
                        fetched += 1
                        self.stdout.write(f"  {label}: {picture.license}")
                    elif picture.note:
                        self.stdout.write(f"  {label}: {picture.note}")
                except Exception as error:  # A network error on one saint shouldn't stop the rest.
                    self.stderr.write(f"  {label}: {error}")
        self.stdout.write(
            self.style.SUCCESS(f"Fetched {fetched} new pictures. Approve them in the admin before they are shown.")
        )
