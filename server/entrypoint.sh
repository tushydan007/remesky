#!/bin/sh
set -e

echo "Applying database migrations..."
python manage.py migrate --noinput

echo "Creating superuser if configured..."
python manage.py create_superuser

echo "Starting server..."
exec "$@"
