"""
Break the stored King James Version readings that came from Oremus (the Apocrypha) into paragraphs where the ESV
begins one (bible/paragraphs.py). Run it once after import_scripture has filled the KJV from "av"; text already
broken is left alone, so it may be run again.
"""

from django.core.management.base import BaseCommand

from bible.paragraphs import esv_paragraphs, has_paragraphs
from office.management.commands.import_scripture import Command as ImportScripture
from office.models import Scripture


class Command(BaseCommand):
    help = "Add the ESV's paragraph breaks to the stored KJV readings taken from Oremus"

    def add_arguments(self, parser):
        parser.add_argument("--dry-run", action="store_true", help="Report what would change without saving")

    def handle(self, *args, **options):
        importer = ImportScripture()
        changed = 0
        unchanged = 0
        for scripture in Scripture.objects.filter(kjv__contains="vnumVis").order_by("passage"):
            if has_paragraphs(scripture.kjv):
                continue
            # The citations import_scripture fetched one by one.
            passages = [importer.parse_passage(p) or p for p in importer.break_apart_passages(scripture.passage)]
            text = esv_paragraphs(scripture.kjv, passages)
            if text == scripture.kjv:
                unchanged += 1
                self.stdout.write(f"  {scripture.passage}: no paragraphs found")
                continue
            changed += 1
            self.stdout.write(f"  {scripture.passage}: {text.count('paragraph-break')} paragraphs added")
            if not options["dry_run"]:
                scripture.kjv = text
                scripture.save(update_fields=["kjv"])
        verb = "Would change" if options["dry_run"] else "Changed"
        self.stdout.write(self.style.SUCCESS(f"{verb} {changed} readings; {unchanged} left as they were."))
