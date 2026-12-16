import calendar

from django.contrib import admin, messages
from django.shortcuts import redirect
from django.urls import path, reverse
from django.utils.html import format_html

from churchcal.models import Commemoration, SanctoraleCommemoration, SanctoraleBasedCommemoration
from standrew.bios import go_perplexity


class AIRegenerateAdminMixin:
    """Admin helpers to regenerate Perplexity-backed AI bio fields for a single feast."""

    actions = ("regenerate_ai_content",)

    def get_urls(self):
        info = self.model._meta.app_label, self.model._meta.model_name
        custom = [
            path(
                "<path:object_id>/regenerate-ai/",
                self.admin_site.admin_view(self.regenerate_ai_view),
                name="%s_%s_regenerate_ai" % info,
            ),
        ]
        return custom + super().get_urls()

    def regenerate_ai_view(self, request, object_id):
        obj = self.get_object(request, object_id)
        if obj is None:
            self.message_user(request, "Commemoration not found.", level=messages.ERROR)
            changelist = reverse(f"admin:{self.opts.app_label}_{self.opts.model_name}_changelist")
            return redirect(request.META.get("HTTP_REFERER") or changelist)

        try:
            go_perplexity(obj, overwrite=True)
            self.message_user(
                request,
                f"Regenerated AI content for “{obj.name}”. Review the fields below.",
            )
        except Exception as e:
            self.message_user(
                request,
                f"Failed to regenerate AI content for “{obj.name}”: {e}",
                level=messages.ERROR,
            )

        return redirect(
            reverse(
                f"admin:{self.opts.app_label}_{self.opts.model_name}_change",
                args=[obj.pk],
            )
        )

    @admin.action(description="Regenerate AI content (Perplexity fields)")
    def regenerate_ai_content(self, request, queryset):
        succeeded = 0
        for obj in queryset:
            try:
                go_perplexity(obj, overwrite=True)
                succeeded += 1
            except Exception as e:
                self.message_user(
                    request,
                    f"Failed to regenerate “{obj.name}”: {e}",
                    level=messages.ERROR,
                )
        if succeeded:
            self.message_user(
                request,
                f"Regenerated AI content for {succeeded} commemorations.",
            )

    @admin.display(description="AI actions")
    def regenerate_ai_button(self, obj):
        if not obj or not obj.pk:
            return "Save this feast first, then regenerate."
        url = reverse(
            f"admin:{self.opts.app_label}_{self.opts.model_name}_regenerate_ai",
            args=[obj.pk],
        )
        return format_html(
            '<a class="button" href="{}" '
            "onclick=\"return confirm('Overwrite existing AI fields for this feast? "
            "This calls Perplexity for each field and may take 1–2 minutes.')\">"
            "Regenerate AI content</a>",
            url,
        )


AI_GENERATION_FIELDSET = (
    "AI Generation",
    {
        "fields": (
            "ai_generation_instructions",
            "regenerate_ai_button",
        ),
        "description": (
            "Add feast-specific instructions (e.g. do not confuse this saint with another), "
            "save the form, then click Regenerate AI content. Only Perplexity-backed fields "
            "shown on the site are overwritten."
        ),
    },
)

AI_CONTENT_FIELDSET = (
    "AI Content",
    {
        "classes": ("collapse",),
        "fields": (
            "ai_one_sentence",
            "ai_quote",
            "ai_quote_by",
            "ai_quote_citations",
            "ai_verse",
            "ai_verse_citation",
            "ai_hagiography",
            "ai_hagiography_citations",
            "ai_legend_title",
            "ai_legend",
            "ai_legend_citations",
            "ai_bullet_points",
            "ai_bullet_points_citations",
            "ai_traditions",
            "ai_traditions_citations",
            "ai_foods",
            "ai_foods_citations",
            "ai_image_1",
            "ai_image_2",
        ),
    },
)


IMAGE_FIELDSET = (
    "Picture (public domain, CC BY or CC BY-SA, from Wikimedia Commons)",
    {
        "description": "Set the Wikidata item and run <code>manage.py fetch_saint_images</code> to fetch its "
        "picture. Check that it shows this saint or feast, then tick Approved. Only approved pictures are shown.",
        "fields": (
            "wikidata_id",
            "image_preview",
            "image_approved",
            "image",
            "image_title",
            "image_artist",
            "image_license",
            "image_license_url",
            "image_source_url",
            "image_fetched_at",
            "image_note",
        ),
    },
)


class SaintImageAdminMixin:
    """The picture's preview, a filter, and actions to approve or hide pictures in bulk."""

    @admin.display(description="Preview")
    def image_preview(self, obj):
        if not obj.image:
            return obj.image_note or "No picture yet."
        return format_html(
            '<a href="{}" target="_blank"><img src="{}" style="max-height:240px;max-width:240px"></a><br>{}',
            obj.image_source_url or obj.image.url,
            obj.image.url,
            obj.image_credit,
        )

    @admin.display(description="Picture", boolean=True)
    def has_approved_image(self, obj):
        return bool(obj.image) and obj.image_approved

    @admin.action(description="Approve the selected pictures")
    def approve_images(self, request, queryset):
        count = queryset.exclude(image="").update(image_approved=True)
        self.message_user(request, f"Approved {count} pictures.", messages.SUCCESS)

    @admin.action(description="Hide the selected pictures")
    def unapprove_images(self, request, queryset):
        count = queryset.update(image_approved=False)
        self.message_user(request, f"Hid {count} pictures.", messages.SUCCESS)


class CommemorationAdmin(SaintImageAdminMixin, AIRegenerateAdminMixin, admin.ModelAdmin):
    list_display = ("name", "date", "rank", "color", "calendar", "biography", "has_approved_image")
    actions = ("regenerate_ai_content", "approve_images", "unapprove_images")
    search_fields = ("name",)
    list_filter = (
        "calendar",
        "rank",
        "color",
        "image_approved",
    )
    readonly_fields = ("regenerate_ai_button", "image_preview")
    fieldsets = (
        (
            None,
            {
                "fields": (
                    "name",
                    "rank",
                    "calendar",
                    "color",
                    "additional_color",
                    "alternate_color",
                    "alternate_color_2",
                    "color_notes",
                    "cannot_occur_after",
                    "collect_1",
                    "collect_2",
                    "collect_eve",
                    "link_1",
                    "link_2",
                    "link_3",
                    "biography",
                    "image_link",
                ),
            },
        ),
        AI_GENERATION_FIELDSET,
        AI_CONTENT_FIELDSET,
        IMAGE_FIELDSET,
    )

    def get_queryset(self, request):
        queryset = super().get_queryset(request)
        queryset = queryset.select_related("rank", "calendar__denomination")
        return queryset

    def date(self, obj):
        if hasattr(obj, "month"):
            return "{}-{} {} {}".format(obj.month, obj.day, calendar.month_name[obj.month], obj.day)


class SanctoraleCommemorationAdmin(SaintImageAdminMixin, AIRegenerateAdminMixin, admin.ModelAdmin):
    list_display = ("name", "month", "day", "saint_type", "rank", "color", "calendar", "has_approved_image")
    actions = ("regenerate_ai_content", "approve_images", "unapprove_images")

    search_fields = ("name", "saint_name")
    list_filter = (
        "calendar",
        "saint_type",
        "rank",
        "color",
        "image_approved",
    )
    readonly_fields = ("regenerate_ai_button", "image_preview")
    fieldsets = (
        (
            None,
            {
                "fields": (
                    "name",
                    "month",
                    "day",
                    "saint_name",
                    "saint_type",
                    "saint_gender",
                    "saint_fill_in_the_blank",
                    "common",
                    "rank",
                    "calendar",
                    "color",
                    "additional_color",
                    "alternate_color",
                    "alternate_color_2",
                    "color_notes",
                    "cannot_occur_after",
                    "collect_1",
                    "collect_2",
                    "collect_eve",
                    "link_1",
                    "link_2",
                    "link_3",
                    "biography",
                    "image_link",
                ),
            },
        ),
        AI_GENERATION_FIELDSET,
        AI_CONTENT_FIELDSET,
        IMAGE_FIELDSET,
    )

    def get_queryset(self, request):
        queryset = super().get_queryset(request)
        queryset = queryset.select_related("rank", "calendar__denomination")
        return queryset

    def date(self, obj):
        if hasattr(obj, "month"):
            return "{}-{} {} {}".format(obj.month, obj.day, calendar.month_name[obj.month], obj.day)


class SanctoraleBasedCommemorationAdmin(SaintImageAdminMixin, admin.ModelAdmin):
    actions = ("approve_images", "unapprove_images")
    readonly_fields = ("image_preview",)
    list_display = (
        "name",
        "weekday",
        "number_after",
        "month_after",
        "day_after",
        "additional_days_after",
        "rank",
        "color",
        "calendar",
    )

    search_fields = ("name",)
    list_filter = (
        "calendar",
        "rank",
        "color",
    )

    def get_queryset(self, request):
        queryset = super().get_queryset(request)
        queryset = queryset.select_related("rank", "calendar__denomination")
        return queryset

    def date(self, obj):
        if hasattr(obj, "month"):
            return "{}-{} {} {}".format(obj.month, obj.day, calendar.month_name[obj.month], obj.day)


admin.site.register(Commemoration, CommemorationAdmin)
admin.site.register(SanctoraleCommemoration, SanctoraleCommemorationAdmin)
admin.site.register(SanctoraleBasedCommemoration, SanctoraleBasedCommemorationAdmin)
