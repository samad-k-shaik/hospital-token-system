# Backend (FastAPI)

One FastAPI app built as a modular monolith. Read [docs/architecture.md](../docs/architecture.md) first.

```
backend/
├── app/
│   ├── main.py             # creates the app and plugs in every module's router
│   ├── core/               # shared technical code, no business rules
│   └── modules/            # one folder per business area
│       ├── hospitals/
│       ├── doctors/
│       ├── booking/
│       └── auth/           # Level 2
├── scripts/seed.py         # sample data (DB-2)
├── tests/                  # pytest
├── requirements.txt
├── .env.example            # copy to .env
└── Dockerfile              # INF-1
```

## Running it (after BE-1)

With Docker: `docker compose --profile app up -d --build` from the project folder (see [docs/docker.md](../docs/docker.md)). Or run it directly on your computer, with Docker running only the database:

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload      # http://localhost:8000/docs
```

## Database migrations (DB-1)

Run `alembic init alembic` once inside `backend/`, then point `alembic/env.py` at
`app.core.database.Base` and import every module's `models.py` there, so Alembic sees all tables.
