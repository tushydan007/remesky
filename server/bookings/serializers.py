from rest_framework import serializers
from .models import Booking, EventType, BookingStatus
from datetime import date


class BookingCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = [
            "id",
            "client_name",
            "client_email",
            "client_phone",
            "event_type",
            "event_date",
            "event_end_date",
            "event_time",
            "event_location",
            "event_description",
            "expected_guests",
            "budget",
        ]
        read_only_fields = ["id"]

    def validate_event_date(self, value):
        if value < date.today():
            raise serializers.ValidationError("Event date cannot be in the past.")
        return value

    def validate(self, data):
        event_date = data.get("event_date")
        event_end_date = data.get("event_end_date")
        if event_end_date and event_end_date < event_date:
            raise serializers.ValidationError(
                {"event_end_date": "End date must be on or after the start date."}
            )

        # Check for date conflicts with active bookings
        end = event_end_date or event_date
        conflicting = Booking.objects.filter(
            status__in=[BookingStatus.PENDING, BookingStatus.CONFIRMED],
        ).exclude(
            pk=self.instance.pk if self.instance else None,
        )

        for booking in conflicting:
            booking_end = booking.event_end_date or booking.event_date
            if event_date <= booking_end and end >= booking.event_date:
                raise serializers.ValidationError(
                    {
                        "event_date": (
                            f"DJ Remesky is already booked from {booking.event_date} "
                            f"to {booking_end}. Please choose another date."
                        )
                    }
                )
        return data


class BookingListSerializer(serializers.ModelSerializer):
    event_type_display = serializers.CharField(
        source="get_event_type_display", read_only=True
    )
    status_display = serializers.CharField(
        source="get_status_display", read_only=True
    )

    class Meta:
        model = Booking
        fields = [
            "id",
            "client_name",
            "client_email",
            "client_phone",
            "event_type",
            "event_type_display",
            "event_date",
            "event_end_date",
            "event_time",
            "event_location",
            "event_description",
            "expected_guests",
            "budget",
            "status",
            "status_display",
            "admin_notes",
            "created_at",
            "updated_at",
        ]


class BookingUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = ["status", "admin_notes"]


class BookedDateSerializer(serializers.Serializer):
    event_date = serializers.DateField()
    event_end_date = serializers.DateField(allow_null=True)


class DashboardStatsSerializer(serializers.Serializer):
    total_bookings = serializers.IntegerField()
    pending_bookings = serializers.IntegerField()
    confirmed_bookings = serializers.IntegerField()
    completed_bookings = serializers.IntegerField()
    cancelled_bookings = serializers.IntegerField()
    this_month_bookings = serializers.IntegerField()
    monthly_data = serializers.ListField(child=serializers.DictField())
    event_type_data = serializers.ListField(child=serializers.DictField())


class EventTypeChoiceSerializer(serializers.Serializer):
    value = serializers.CharField()
    label = serializers.CharField()
