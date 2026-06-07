from django.contrib.auth import get_user_model

from config.celery import app

from .services.email import send_password_reset_email


@app.task(name="accounts.send_password_reset")
def send_password_reset_task(user_id: str) -> None:
    user = get_user_model().objects.get(pk=user_id)
    send_password_reset_email(user)