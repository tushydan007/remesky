import threading
from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Booking
from .notifications import send_sms_notification


@receiver(post_save, sender=Booking)
def booking_created_notification(sender, instance, created, **kwargs):
    """Send notification when a new booking is created."""
    if created:
        # Send SMS in a background thread to not block the response
        thread = threading.Thread(
            target=send_sms_notification,
            args=(instance,),
            daemon=True,
        )
        thread.start()
