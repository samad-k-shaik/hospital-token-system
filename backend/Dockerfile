# Backend image: Python + FastAPI. Used by docker-compose.yml (service "backend").
FROM python:3.12-slim

WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Install packages first, so Docker can reuse this layer when only code changes.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000
# INF-1 (#18): run "alembic upgrade head" before starting, once DB-1 has created Alembic.
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
