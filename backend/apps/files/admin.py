from django.contrib import admin
from unfold.admin import ModelAdmin

from .models import MediaAsset


@admin.register(MediaAsset)
class MediaAssetAdmin(ModelAdmin):
    list_display = ["name", "owner", "content_type", "size", "created_at"]
    search_fields = ["name", "owner__email"]