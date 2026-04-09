import logging
from django.conf import settings

logger = logging.getLogger(__name__)


def send_sms_notification(booking):
    """Send SMS notification to DJ Remesky when a new booking is created."""
    account_sid = settings.TWILIO_ACCOUNT_SID
    auth_token = settings.TWILIO_AUTH_TOKEN
    from_number = settings.TWILIO_PHONE_NUMBER
    to_number = settings.DJ_PHONE_NUMBER

    event_type_display = booking.get_event_type_display()
    message_body = (
        f"🎵 New Booking Alert!\n\n"
        f"Client: {booking.client_name}\n"
        f"Event: {event_type_display}\n"
        f"Date: {booking.event_date}\n"
        f"Location: {booking.event_location}\n"
        f"Phone: {booking.client_phone}\n"
        f"Email: {booking.client_email}\n\n"
        f"Check your dashboard at remesky.com/admin for details."
    )

    if not all([account_sid, auth_token, from_number, to_number]):
        logger.warning(
            "Twilio not configured. SMS notification skipped. "
            "Booking: %s - %s on %s",
            booking.client_name,
            event_type_display,
            booking.event_date,
        )
        logger.info("SMS would have sent: %s", message_body)
        return False

    try:
        from twilio.rest import Client

        client = Client(account_sid, auth_token)
        client.messages.create(
            body=message_body,
            from_=from_number,
            to=to_number,
        )
        logger.info(
            "SMS notification sent for booking: %s - %s",
            booking.client_name,
            booking.event_date,
        )
        return True
    except Exception as e:
        logger.error("Failed to send SMS notification: %s", str(e))
        return False
