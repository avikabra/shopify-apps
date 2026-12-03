FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

# Install dependencies first (better layer caching).
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# App code.
COPY app/ ./app/

# Binary media (screencast) is stored in the repo as base64 text chunks
# (media-b64/) because the GitHub sync path is text-only. Reassemble here.
COPY media-b64/ ./media-b64/
RUN for p in media-b64/*.b64.000; do n=$(basename "$p" | sed 's/\.b64\.000$//'); cat media-b64/$n.b64.* | base64 -d > app/static/$n; done

COPY alembic/ ./alembic/
COPY alembic.ini ./

# Run migrations, then start. PORT is provided by the host (Fly/Render).
CMD ["sh", "-c", "alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
