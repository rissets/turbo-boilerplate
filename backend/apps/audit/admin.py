from django.contrib import admin
from django.db import models
from django_json_widget.widgets import JSONEditorWidget
from unfold.admin import ModelAdmin

from .models import AuditEvent


@admin.register(AuditEvent)
class AuditEventAdmin(ModelAdmin):
    list_display = ["action", "actor", "created_at"]
    search_fields = ["action", "actor__email"]
    formfield_overrides = {models.JSONField: {"widget": JSONEditorWidget}}