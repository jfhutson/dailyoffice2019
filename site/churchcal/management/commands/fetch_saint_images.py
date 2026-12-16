from django.core.management.base import BaseCommand

from churchcal.models import Commemoration
from churchcal.saint_images import MAPPING, apply_mapping, fetch_image, load_mapping, session


class Command(BaseCommand):
    help = (
        "Fetch public-domain, CC BY and CC BY-SA pictures of the saints from Wikimedia Commons and keep a copy "
        "on this site. "
        "Reads which Wikidata item each commemoration is from churchcal/data/saint_wikidata.json. "
        "New pictures are not shown until approved in the admin."
    )

    def add_arguments(self, parser):
        parser.add_argument("--mapping", default=str(MAPPING), help="The list of commemorations and Wikidata items.")
        parser.add_argument(
            "--overwrite-ids",
            action="store_true",
            help="Replace Wikidata IDs already set (e.g. by hand in the admin).",
        )
        parser.add_argument("--refresh", action="store_true", help="Check commemorations that already have a picture.")
        parser.add_argument("--limit", type=int, default=0, help="Stop after this many commemorations.")
        parser.add_argument("--ids-only", action="store_true", help="Only set the Wikidata IDs; download nothing.")

    def handle(self, *args, **options):
        commemorations = list(Commemoration.objects.all())
        changed = apply_mapping(load_mapping(options["mapping"]), commemorations, options["overwrite_ids"])
        self.stdout.write(f"Set the Wikidata item of {changed} commemorations.")
        if options["ids_only"]:
            return

        todo = [c for c in commemorations if c.wikidata_id and (options["refresh"] or not c.image)]
        if options["limit"]:
            todo = todo[: options["limit"]]
        http = session()
        fetched = 0
        for commemoration in todo:
            try:
                if fetch_image(commemoration, http):
                    fetched += 1
                    self.stdout.write(f"  {commemoration.name}: {commemoration.image_license}")
                elif commemoration.image_note:
                    self.stdout.write(f"  {commemoration.name}: {commemoration.image_note}")
            except Exception as error:  # A network error on one saint shouldn't stop the rest.
                self.stderr.write(f"  {commemoration.name}: {error}")
        self.stdout.write(
            self.style.SUCCESS(f"Fetched {fetched} new pictures. Approve them in the admin before they are shown.")
        )
