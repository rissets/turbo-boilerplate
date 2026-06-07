from django.core.mail import send_mail

from config.celery import app


@app.task(name="notifications.send_email")
def send_email_task(subject: str, message: str, from_email: str, recipient_list: list[str]) -> int:
    return send_mail(subject, message, from_email, recipient_list)