#!/bin/sh
set -e

mode="$1"

if [ "$mode" = "dev" ]; then
  python manage.py makemigrations accounts files audit products --noinput
  python manage.py migrate --noinput
  python manage.py runserver 0.0.0.0:8000
elif [ "$mode" = "worker" ]; then
  celery -A config worker -l info
elif [ "$mode" = "beat" ]; then
  celery -A config beat -l info --scheduler django_celery_beat.schedulers:DatabaseScheduler
else
  exec "$@"
fi