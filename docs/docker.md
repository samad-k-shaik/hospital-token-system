# Running the project with Docker, and seeing the data in pgAdmin

Docker runs each part of the project in its own **container**: a small, ready-made computer with everything that part needs. You don't have to install PostgreSQL or pgAdmin yourself.

| Service | What it is | Open it at |
|---|---|---|
| `db` | **PostgreSQL**, the database that stores everything | `localhost:5432` (used by the backend and pgAdmin, not by your browser) |
| `pgadmin` | **pgAdmin**, a web page for looking at the database | http://localhost:5050 |
| `backend` | The FastAPI backend (works after BE-1) | http://localhost:8000/docs |
| `frontend` | The React frontend (works after FE-1) | http://localhost:5173 |

```
Browser ──▶ frontend (5173) ──▶ backend (8000) ──▶ db (PostgreSQL) ◀── pgAdmin (5050) ◀── Browser
```

**PostgreSQL vs pgAdmin:** PostgreSQL is the database itself. pgAdmin is only a viewer for it, like a banking app that shows what's in the bank. The backend talks to PostgreSQL directly; you use pgAdmin to look at the data.

---

## 1. Start Docker

Open **Docker Desktop** and wait until it says it's running. All commands below run in a terminal in the project folder (`hospital-token-system/`).

## 2. Start the database and pgAdmin (works from day one)

```bash
docker compose up -d
```

`-d` means "run in the background". The first time takes a few minutes, because Docker downloads the images. The backend runs `alembic upgrade head` before starting the API.

Check that they're running:

```bash
docker compose ps
```

Both `db` and `pgadmin` should show as running (and `db` as healthy).

## 3. Start everything: database, pgAdmin, backend and frontend

This works once **BE-1 (#3)** and **FE-1 (#11)** are done, because the backend and frontend need their code first:

```bash
docker compose --profile app up -d --build
```

`--profile app` adds the backend and frontend. `--build` rebuilds their images after you change `requirements.txt` or `package.json`. In INF-1 (#18) we remove the profile, so plain `docker compose up -d` starts all four.

## 4. Useful commands

| Command | What it does |
|---|---|
| `docker compose ps` | Shows what's running |
| `docker compose logs -f backend` | Shows the backend's output live (Ctrl+C to stop watching) |
| `docker compose down` | Stops everything. **The data is kept.** |
| `docker compose down -v` | Stops everything and **deletes all data** (fresh start). Then run the migrations and seed script again |
| `docker compose restart backend` | Restarts one service |

---

## Seeing the data in pgAdmin

### Open pgAdmin

1. Go to **http://localhost:5050**
2. Log in: email `admin@hospitaltokens.com`, password `admin`
3. On the left, open **Servers → Hospital tokens**. The server is already added for you.
4. The first time, it asks for the database password: type `postgres` and tick **Save password**.

### Look at a table's rows

1. Open **Hospital tokens → Databases → hospital_tokens → Schemas → public → Tables**
2. Right-click a table (for example `doctors`) → **View/Edit Data → All Rows**
3. The rows show like a spreadsheet.

After you add data from the app, click the **refresh** button above the rows to see the new rows.

### Run a SQL query

1. Click `hospital_tokens`, then **Tools → Query Tool**
2. Type a query and press **F5** (or the ▶ button). For example:

```sql
-- All doctors with their hospital
SELECT h.name AS hospital, d.name AS doctor, d.daily_token_limit
FROM doctors d
JOIN hospitals h ON h.id = d.hospital_ref
ORDER BY h.name, d.name;

-- Today's tokens per doctor
SELECT doctor_ref, status, COUNT(*)
FROM tokens
WHERE token_date = CURRENT_DATE
GROUP BY doctor_ref, status;
```

### Look, don't edit

pgAdmin can change data too, but **change data through the app, not by hand**. If you edit rows in pgAdmin, the app may behave in ways that are hard to explain. To start again from clean data, use `docker compose down -v`, then run the migrations and the seed script.

### What you'll see after each step

| After | Look at | You should see |
|---|---|---|
| DB-1 (#1) | **Tables** | `hospitals`, `doctors`, `patients`, `tokens` and `alembic_version` |
| DB-2 (#2) | `hospitals`, `doctors` | 2 hospitals, 7 doctors (one with `is_available` false) |
| BE-2 (#4) | `hospitals` | A new row each time you register, with its `hospital_id` code |
| BE-4 (#6) | `doctors` | New and changed doctors, each with its `hospital_ref` |
| BE-6 (#8) | `patients`, `tokens` | A new patient and token for each booking, numbered 1, 2, 3… per doctor per day |
| BE-7 (#9) | `tokens` | `status` changing from `booked` to `done` or `cancelled` |

---

## Using pgAdmin installed on your computer instead (optional)

If you prefer the pgAdmin desktop app, register a server with: host `localhost`, port `5432`, username `postgres`, password `postgres`, database `hospital_tokens`. (Inside Docker the host is `db`; from your computer it's `localhost`.)

## Running the backend without Docker

During BE-1 to BE-8 you can also run the backend directly on your computer (`uvicorn app.main:app --reload`) while Docker runs only the database and pgAdmin. Use this in `backend/.env`:

```
DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5432/hospital_tokens
```

## Problems

| Problem | Fix |
|---|---|
| `port is already allocated` for 5432 | Another PostgreSQL is running on your computer. Stop it, or run `DB_PORT=5433 docker compose up -d` and use port 5433 from your computer |
| `Cannot connect to the Docker daemon` | Open Docker Desktop and wait until it's running |
| pgAdmin shows no "Hospital tokens" server | pgAdmin only adds it on the very first start. Run `docker compose down`, then `docker volume rm hospital-token-system_pgadmin-data`, then `docker compose up -d` |
| The backend container stops straight away | Read why with `docker compose logs backend`. Before BE-1, `app/main.py` has no app yet, so this is expected |
