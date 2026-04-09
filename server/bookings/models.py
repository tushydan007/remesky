import uuid
from django.db import models
from django.core.validators import RegexValidator


phone_regex = RegexValidator(
    regex=r"^\+?1?\d{9,15}$",
    message="Phone number must be entered in the format: '+999999999'. Up to 15 digits allowed.",
)


class EventType(models.TextChoices):
    WEDDING = "wedding", "Wedding Ceremony"
    BIRTHDAY = "birthday", "Birthday Party"
    CORPORATE = "corporate", "Corporate Event"
    RALLY = "rally", "Rally"
    CONCERT = "concert", "Concert"
    FUNERAL = "funeral", "Funeral / Tribute"
    GRADUATION = "graduation", "Graduation Party"
    BABY_SHOWER = "baby_shower", "Baby Shower"
    HOUSE_PARTY = "house_party", "House Party"
    CLUB_EVENT = "club_event", "Club Event"
    FESTIVAL = "festival", "Festival"
    CHARITY = "charity", "Charity Event"
    OTHER = "other", "Other"


class BookingStatus(models.TextChoices):
    PENDING = "pending", "Pending"
    CONFIRMED = "confirmed", "Confirmed"
    COMPLETED = "completed", "Completed"
    CANCELLED = "cancelled", "Cancelled"


class Booking(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    client_name = models.CharField(max_length=200)
    client_email = models.EmailField()
    client_phone = models.CharField(validators=[phone_regex], max_length=17)
    event_type = models.CharField(max_length=30, choices=EventType.choices)
    event_date = models.DateField()
    event_end_date = models.DateField(blank=True, null=True)
    event_time = models.TimeField(blank=True, null=True)
    event_location = models.CharField(max_length=500)
    event_description = models.TextField(blank=True, default="")
    expected_guests = models.PositiveIntegerField(blank=True, null=True)
    budget = models.CharField(max_length=100, blank=True, default="")
    status = models.CharField(
        max_length=20,
        choices=BookingStatus.choices,
        default=BookingStatus.PENDING,
    )
    admin_notes = models.TextField(blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["event_date"]),
            models.Index(fields=["status"]),
            models.Index(fields=["-created_at"]),
        ]

    def __str__(self):
        return f"{self.client_name} - {self.get_event_type_display()} on {self.event_date}"

    @property
    def is_active(self):
        return self.status in (BookingStatus.PENDING, BookingStatus.CONFIRMED)
