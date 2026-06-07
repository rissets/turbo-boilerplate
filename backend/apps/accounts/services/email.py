from django.conf import settings
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.urls import reverse
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode


def send_password_reset_email(user) -> None:
    uid = urlsafe_base64_encode(force_bytes(user.pk))
    token = default_token_generator.make_token(user)
    reset_url = f"{settings.FRONTEND_URL}/reset-password?uid={uid}&token={token}"
    admin_path = reverse("admin:password_change")

    send_mail(
        subject="Reset your Turbo password",
        message=(
            "Use this link to reset your password:\n"
            f"{reset_url}\n\n"
            "If you are an admin, you can also manage your password from "
            f"{settings.FRONTEND_URL}{admin_path}."
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user.email],
        fail_silently=False,
    )