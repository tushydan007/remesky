from django.contrib import admin
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = [
        "client_name",
        "event_type",
        "event_date",
        "event_location",
        "status",
        "created_at",
    ]
    list_filter = ["status", "event_type", "event_date"]
    search_fields = ["client_name", "client_email", "client_phone", "event_location"]
    readonly_fields = ["id", "created_at", "updated_at"]
    ordering = ["-created_at"]
