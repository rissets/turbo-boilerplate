from django.contrib import admin
from django.db import models
from django_json_widget.widgets import JSONEditorWidget
from djangoql.admin import DjangoQLSearchMixin
from import_export.admin import ImportExportModelAdmin
from simple_history.admin import SimpleHistoryAdmin
from unfold.admin import ModelAdmin
from unfold.contrib.import_export.forms import ExportForm, ImportForm

from .models import Product


@admin.register(Product)
class ProductAdmin(DjangoQLSearchMixin, SimpleHistoryAdmin, ModelAdmin, ImportExportModelAdmin):
    import_form_class = ImportForm
    export_form_class = ExportForm
    list_display = ["name", "price", "is_active", "updated_at"]
    list_filter = ["is_active"]
    prepopulated_fields = {"slug": ("name",)}
    formfield_overrides = {models.JSONField: {"widget": JSONEditorWidget}}