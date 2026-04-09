from datetime import date
from django.db.models import Count
from django.db.models.functions import TruncMonth
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Booking, BookingStatus, EventType
from .serializers import (
    BookingCreateSerializer,
    BookingListSerializer,
    BookingUpdateSerializer,
    BookedDateSerializer,
    DashboardStatsSerializer,
    EventTypeChoiceSerializer,
)


class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all()
    filterset_fields = ["status", "event_type"]
    search_fields = ["client_name", "client_email", "event_location"]
    ordering_fields = ["event_date", "created_at", "status"]

    def get_serializer_class(self):
        if self.action == "create":
            return BookingCreateSerializer
        if self.action in ("partial_update", "update"):
            return BookingUpdateSerializer
        return BookingListSerializer

    def get_permissions(self):
        if self.action in ("create", "calendar", "event_types"):
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

    @action(detail=False, methods=["get"], url_path="calendar")
    def calendar(self, request):
        """Return all booked dates for the calendar (public endpoint)."""
        active_bookings = Booking.objects.filter(
            status__in=[BookingStatus.PENDING, BookingStatus.CONFIRMED],
            event_date__gte=date.today(),
        ).values("event_date", "event_end_date")
        serializer = BookedDateSerializer(active_bookings, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["get"], url_path="event-types")
    def event_types(self, request):
        """Return available event type choices."""
        choices = [
            {"value": choice.value, "label": choice.label}
            for choice in EventType
        ]
        serializer = EventTypeChoiceSerializer(choices, many=True)
        return Response(serializer.data)

    @action(
        detail=False,
        methods=["get"],
        url_path="dashboard-stats",
        permission_classes=[permissions.IsAdminUser],
    )
    def dashboard_stats(self, request):
        """Return dashboard statistics for the admin."""
        today = date.today()
        qs = Booking.objects.all()

        total = qs.count()
        pending = qs.filter(status=BookingStatus.PENDING).count()
        confirmed = qs.filter(status=BookingStatus.CONFIRMED).count()
        completed = qs.filter(status=BookingStatus.COMPLETED).count()
        cancelled = qs.filter(status=BookingStatus.CANCELLED).count()
        this_month = qs.filter(
            created_at__year=today.year, created_at__month=today.month
        ).count()

        # Monthly booking data (last 12 months)
        monthly_data = list(
            qs.annotate(month=TruncMonth("created_at"))
            .values("month")
            .annotate(count=Count("id"))
            .order_by("month")[:12]
        )
        monthly_formatted = [
            {
                "month": item["month"].strftime("%b %Y") if item["month"] else "",
                "count": item["count"],
            }
            for item in monthly_data
        ]

        # Event type distribution
        event_type_data = list(
            qs.values("event_type")
            .annotate(count=Count("id"))
            .order_by("-count")
        )
        event_type_formatted = [
            {
                "type": EventType(item["event_type"]).label,
                "count": item["count"],
            }
            for item in event_type_data
        ]

        data = {
            "total_bookings": total,
            "pending_bookings": pending,
            "confirmed_bookings": confirmed,
            "completed_bookings": completed,
            "cancelled_bookings": cancelled,
            "this_month_bookings": this_month,
            "monthly_data": monthly_formatted,
            "event_type_data": event_type_formatted,
        }
        serializer = DashboardStatsSerializer(data)
        return Response(serializer.data)
