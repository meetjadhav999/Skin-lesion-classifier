from django.contrib import admin
from .models import ScanRecord


@admin.register(ScanRecord)
class ScanRecordAdmin(admin.ModelAdmin):
    list_display = ('user', 'prediction', 'risk', 'confidence_pct', 'created_at')
    list_filter = ('risk', 'dx_code')
    search_fields = ('user__username', 'prediction')
