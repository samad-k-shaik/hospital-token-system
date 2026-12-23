# Phase 1 plan: step by step

This plan is for someone new to full stack. It takes you through Level 1 (the working app) one step at a time.

**Why this order?** The issues are grouped by layer (Database, Backend, Frontend), but if you build every API before any page, you won't see anything work for weeks. This plan builds **one feature at a time, from the database to the screen**. After step 2 you'll already see your React page talking to your Python backend.

**Rules for every step**

- Finish one step before starting the next. Each step builds on the one before.
- Read the "Learn first" links **before** you write code. Don't read everything: do the parts you need for this step.
- Every file in the repo starts with a comment saying what goes there. Read those comments first.
- You may use AI tools, but you must be able to explain every line you submit.
- **Focus:** learn the backend deeply (you write all of it). Learn the database and the UI at overview level (an AI agent may write those with you, explaining as it goes). AI agents follow [AGENTS.md](../AGENTS.md) and keep track in [learning-log.md](learning-log.md).

The time for each step is a rough guess for someone learning part-time. Taking longer is fine.

---

## How to work on every issue

Do this for every step, from step 1 to the end:

1. Assign the issue to yourself on GitHub.
2. Update and branch: `git checkout main`, `git pull`, `git checkout -b be-1-setup` (one branch per issue).
3. Read the issue, then the comments in the files it touches.
4. Build it in small pieces. Run it after each piece. Commit often, with clear messages.
5. Tick each "Done when" box yourself before asking for review.
6. Push, then open a pull request with `Closes #<issue number>` in the description.
7. After review and merge, go back to step 2 for the next issue.

---

## Step 0: Set up your computer and learn the basics

**Issue:** none · **Time:** 3–5 days

**Install:** Git, VS Code, Python 3.12, Node.js 20 (LTS), Docker Desktop, and the GitHub CLI (`gh`).

**Start the database and pgAdmin** (one command, from the project folder, with Docker Desktop running):

```bash
docker compose up -d
```

This starts **PostgreSQL** (the database) and **pgAdmin** (a web page for looking at the data) at http://localhost:5050. Log in with `admin@hospitaltokens.com` / `admin`. The full guide is [docs/docker.md](docker.md).

**Learn first**

| Topic | Why | Read |
|---|---|---|
| Git and pull requests | How the team shares code | [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) |
| How the web works: HTTP, JSON, status codes | Every page talks to the backend this way | [MDN: HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview) |
| SQL basics: tables, SELECT, INSERT, JOIN | The database stores everything | [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html), chapters 2 and 3 |
| This project | Know what you're building | `README.md`, `docs/architecture.md` and the [mockups](https://claude.ai/artifact/9agziaLNRX2XzQDEf8zY3M) |

**You're ready when:** you can clone the repo, create a branch, commit and push, and explain what `GET /hospital/me` returning `401` means.

---

## Step 1: The backend starts · BE-1 (#3)

**Time:** 2–3 days

**Learn first**
- [Python virtual environments](https://docs.python.org/3/tutorial/venv.html)
- [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/): "First Steps" to "Query Parameters"
- [Pydantic settings](https://docs.pydantic.dev/latest/concepts/pydantic_settings/) (reading `.env`)
- [Testing in FastAPI](https://fastapi.tiangolo.com/tutorial/testing/)

**Build:** `app/main.py`, `app/core/config.py`, `app/core/database.py`, `GET /health` and its test.

**You'll understand:** how a Python web server receives a request and sends back JSON.

---

## Step 2: The frontend starts and talks to the backend · FE-1 (#11)

**Time:** 4–6 days (it's the first time with React and TypeScript)

**Learn first**
- [React: Quick Start](https://react.dev/learn) and "Thinking in React"
- [TypeScript in 5 minutes](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html), then [Using TypeScript with React](https://react.dev/learn/typescript)
- [React Router](https://reactrouter.com/): the tutorial
- [Using fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [CORS on MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) and [CORS in FastAPI](https://fastapi.tiangolo.com/tutorial/cors/)
- [Tailwind CSS](https://tailwindcss.com/docs): installation with Vite, then "Utility-first fundamentals"

**Build:** the Vite project, the routes, the home page, `shared/api/client.ts`, and the home page showing the result of `/health`.

**You'll understand:** 🎉 **your first full-stack loop.** The browser runs React, React calls FastAPI, FastAPI answers, and the page shows it. When CORS blocks you, you'll understand why.

---

## Step 3: Create the tables · DB-1 (#1)

**Time:** 3–4 days

**Learn first**
- [SQLAlchemy unified tutorial](https://docs.sqlalchemy.org/en/20/tutorial/): "Working with Database Metadata" (declaring tables with classes)
- [Alembic tutorial](https://alembic.sqlalchemy.org/en/latest/tutorial.html): create and run a migration
- Primary keys, foreign keys and unique constraints (PostgreSQL tutorial, chapter 3)

**Build:** each module's `models.py` (hospitals, doctors, booking), `alembic init alembic`, and the first migration.

**You'll understand:** how Python classes become database tables, and why we change tables through migrations instead of by hand.

**Check in pgAdmin:** open http://localhost:5050 → **Servers → Hospital tokens → Databases → hospital_tokens → Schemas → public → Tables**. You should see `hospitals`, `doctors`, `patients` and `tokens`. ([How to use pgAdmin](docker.md#seeing-the-data-in-pgadmin))

---

## Step 4: Sample data · DB-2 (#2)

**Time:** 1–2 days

**Learn first:** [SQLAlchemy ORM: inserting rows](https://docs.sqlalchemy.org/en/20/tutorial/orm_data_manipulation.html)

**Build:** `scripts/seed.py`, using the model classes. Running it twice must not create duplicates.

**You'll understand:** how to write and read rows from Python, and why "run it twice safely" matters.

**Check in pgAdmin:** right-click `hospitals` and then `doctors` → **View/Edit Data → All Rows**. You should see 2 hospitals and 7 doctors. Run the seed script again, refresh, and check the counts didn't change.

---

## Step 5: Register a hospital, backend · BE-2 (#4)

**Time:** 3–4 days

**Learn first**
- [FastAPI: Request Body](https://fastapi.tiangolo.com/tutorial/body/) and [Response Model](https://fastapi.tiangolo.com/tutorial/response-model/)
- [FastAPI: Bigger Applications](https://fastapi.tiangolo.com/tutorial/bigger-applications/) (routers in separate files: this is how our modules work)
- Python's [`secrets` module](https://docs.python.org/3/library/secrets.html)

**Build:** the hospitals module: `schemas.py` → `repository.py` → `service.py` → `router.py`, then plug the router into `main.py`.

**You'll understand:** the **router → service → repository → database** flow, and why each layer has its own job.

---

## Step 6: Register a hospital, frontend · FE-2 (#12)

**Time:** 3–4 days

**Learn first**
- [React: State](https://react.dev/learn/state-a-components-memory) and [Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state)
- Forms in React: controlled inputs (`value` + `onChange`)

**Build:** `features/hospital-registration/api.ts` (with types) and `RegisterPage.tsx`, with field errors and the Copy button.

**You'll understand:** 🎉 **your first complete feature**, from a form in the browser down to a new row in PostgreSQL.

---

## Step 7: Open a hospital with its ID · BE-3 (#5), then FE-3 (#13)

**Time:** 4–5 days (two issues: do BE-3 first)

**Learn first**
- [FastAPI: Dependencies](https://fastapi.tiangolo.com/tutorial/dependencies/) and [Header parameters](https://fastapi.tiangolo.com/tutorial/header-params/)
- [sessionStorage on MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)
- React Router: layouts with `<Outlet />`, and redirects with `<Navigate />`

**Build:** `get_current_hospital` and `GET /hospital/me`; then `OpenHospitalPage`, `RequireHospital` and `HospitalLayout` with Exit.

**You'll understand:** how a backend knows *who* is calling, and how the frontend protects pages. This is the base of the main rule: hospitals never see each other's data.

---

## Step 8: Doctors · BE-4 (#6), then FE-4 (#14)

**Time:** 5–7 days

**Learn first**
- [FastAPI: Path parameters](https://fastapi.tiangolo.com/tutorial/path-params/) and PATCH updates ([Body: Updates](https://fastapi.tiangolo.com/tutorial/body-updates/))
- [React: Rendering lists](https://react.dev/learn/rendering-lists) and [Passing props](https://react.dev/learn/passing-props-to-a-component)

**Build:** add, list and change doctors, with the 5-doctor limit and the "another hospital's doctor → 404" rule; then the doctors page with the table, the Available switch and the add form.

**You'll understand:** full CRUD (create, read, update), and filtering **every** query by hospital.

**Check:** open Hospital A and then Hospital B with the Hospital IDs from the seed data. Each sees only its own doctors.

---

## Step 9: Patients book a token · BE-5 (#7), BE-6 (#8), then FE-5 (#15)

**Time:** 7–10 days (the biggest step)

**Learn first**
- Working with dates and time zones in Python: [`zoneinfo`](https://docs.python.org/3/library/zoneinfo.html) (`Asia/Kolkata`)
- Database transactions, and why two bookings at the same moment could get the same number: [PostgreSQL explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html) (row-level locks, `SELECT ... FOR UPDATE`)
- [React: Sharing state between components](https://react.dev/learn/sharing-state-between-components) (for the 3 booking steps)

**Build:** the public hospital and doctor lists (`doctors` and `booking` modules), `POST /public/tokens` with safe numbering, then the 3-step booking page for phones.

**You'll understand:** business rules, transactions and race conditions. These are the things that make backend work hard, and they're why the backend checks again instead of trusting the page.

---

## Step 10: Hospital dashboard · BE-7 (#9), then FE-6 (#16)

**Time:** 4–6 days

**Learn first**
- SQL `GROUP BY` and `COUNT` (PostgreSQL tutorial, "Aggregate Functions"), and the same in [SQLAlchemy](https://docs.sqlalchemy.org/en/20/tutorial/data_select.html)
- [React: useEffect, synchronizing with the server](https://react.dev/learn/synchronizing-with-effects)

**Build:** the summary counts, the token list, and Done or Cancel; then the dashboard cards, the token table and the Refresh button.

**You'll understand:** summarizing data in SQL, and keeping the screen in step with the server.

---

## Step 11: Prove the data stays separate · BE-8 (#10)

**Time:** 3–4 days

**Learn first:** [pytest fixtures](https://docs.pytest.org/en/stable/how-to/fixtures.html)

**Build:** `tests/test_isolation.py` and the other test files, with fixtures for two hospitals.

**You'll understand:** why tests matter most for the rules you can't afford to break. If someone changes a query later and forgets the hospital filter, these tests catch it.

---

## Step 12: Run everything with Docker · INF-1 (#18)

**Time:** 3–4 days

**Learn first**
- [Docker: Get started](https://docs.docker.com/get-started/) (images, containers, Dockerfile)
- [Docker Compose](https://docs.docker.com/compose/) (several containers together, volumes, `depends_on` with a healthcheck)

**Build:** `docker-compose.yml` and both Dockerfiles already exist (see [docs/docker.md](docker.md)). Finish them: remove the `profiles` lines so `docker compose up -d` starts all four services, run the migrations when the backend starts, and check the data survives a restart.

**You'll understand:** how one command can start the whole system on any computer.

---

## Step 13: The demo · FE-7 (#17)

**Time:** 2–3 days

Start from a clean `docker compose up --build`, follow the demo steps in the issue, and fix anything that breaks. Then explain one frontend step and one backend step without notes.

🎉 **Phase 1 is done.** You've built a working full-stack app. Next: Level 2 (milestone "5. Level 2"), in the order listed in the README.

---

## The whole plan at a glance

| Step | Issues | What you build | You'll learn | Rough time |
|---|---|---|---|---|
| 0 | none | Tools, dev database | Git, HTTP, SQL basics | 3–5 days |
| 1 | BE-1 (#3) | Backend starts | FastAPI, settings, tests | 2–3 days |
| 2 | FE-1 (#11) | Frontend starts, shows `/health` | React, TypeScript, routing, CORS | 4–6 days |
| 3 | DB-1 (#1) | Tables | SQLAlchemy models, migrations | 3–4 days |
| 4 | DB-2 (#2) | Sample data | Writing rows from Python | 1–2 days |
| 5 | BE-2 (#4) | Register API | Router → service → repository | 3–4 days |
| 6 | FE-2 (#12) | Register page | State, forms | 3–4 days |
| 7 | BE-3 (#5), FE-3 (#13) | Open with Hospital ID | Dependencies, protected pages | 4–5 days |
| 8 | BE-4 (#6), FE-4 (#14) | Doctors | CRUD, filtering by hospital | 5–7 days |
| 9 | BE-5 (#7), BE-6 (#8), FE-5 (#15) | Booking | Business rules, transactions, locking | 7–10 days |
| 10 | BE-7 (#9), FE-6 (#16) | Dashboard | SQL counts, syncing with the server | 4–6 days |
| 11 | BE-8 (#10) | Isolation tests | pytest fixtures | 3–4 days |
| 12 | INF-1 (#18) | Docker Compose | Containers | 3–4 days |
| 13 | FE-7 (#17) | Demo | Putting it all together | 2–3 days |

In total, roughly **9–14 weeks** part-time.

## When you're stuck

1. Read the error message from the top, and find the first line that points to your own code.
2. Check the comment at the top of the file you're working in, and the issue's "Done when" list.
3. Use the FastAPI docs page at `http://localhost:8000/docs` to call your API without the frontend. Use the browser's DevTools Network tab to see what the frontend actually sent.
4. Still stuck after 30–60 minutes? Write in the issue what you tried and what happened, then ask.
