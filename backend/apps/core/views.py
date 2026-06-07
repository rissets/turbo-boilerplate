from django.conf import settings
from django.contrib.auth import get_user_model
from django.http import JsonResponse


def health_check(_request):
    return JsonResponse({"status": "ok"})


def environment_callback(_request):
    if settings.DEBUG:
        return ["Development", "info"]
    return ["Production", "danger"]


def dashboard_callback(_request, context):
    User = get_user_model()
    context.update(
        {
            "cards": [
                {"title": "Users", "metric": User.objects.count()},
                {"title": "Debug", "metric": "On" if settings.DEBUG else "Off"},
                {"title": "Storage", "metric": "S3/MinIO" if settings.USE_S3 else "Local"},
            ]
        }
    )
    return context