FROM python:3.11-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

RUN apt-get update && \
    apt-get install -y --no-install-recommends gcc libpq-dev && \
    rm -rf /var/lib/apt/lists/*

COPY Pipfile Pipfile.lock* ./

RUN pip install --no-cache-dir pipenv && \
    pipenv lock && \
    pipenv install --system --deploy

COPY . .

RUN python manage.py collectstatic --noinput || true

RUN chmod +x /app/entrypoint.sh

EXPOSE 8000

ENTRYPOINT ["/app/entrypoint.sh"]
CMD ["gunicorn", "remesky.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "4", "--timeout", "120"]
