# Hospital Token System

One central application used by many hospitals. Each hospital registers, gets its own Hospital ID and manages only its own doctors and tokens. Patients choose a hospital and a doctor, then book a token.

This is a training project. Use made-up data only.

> **New here? Read [START-HERE.md](START-HERE.md) first.** It explains how to learn with an AI agent (Codex or Claude) step by step.

## Architecture

```mermaid
flowchart LR
    P[Patient page] --> F[React frontend]
    H[Hospital pages] --> F
    F -->|HTTP and JSON| B[FastAPI backend]
    B --> D[(PostgreSQL)]
```

| Part | Technology | Local address |
|---|---|---|
| Frontend | React + TypeScript (Vite) | http://localhost:5173 |
| Backend | FastAPI | http://localhost:8000/docs |
| Database | PostgreSQL | localhost:5432 |

## Tech stack

| Layer | Technology | Why |
|---|---|---|
| Database | PostgreSQL, SQLAlchemy 2, Alembic | A reliable SQL database, Python models, versioned table changes |
| Backend | Python 3.12, FastAPI, Pydantic, pytest | Fast to write, checks input for you, docs at `/docs` |
| Frontend | React 18, TypeScript, Vite, React Router, Tailwind CSS | The most common way to build web apps today, with types that catch mistakes early |
| Infra | Docker Compose; GitHub Actions in Level 2 | One command to run everything; automatic checks on every pull request |
| Level 2 extras | JWT login, TanStack Query, SSE or WebSockets, Vitest, Playwright | What real apps add on top |

## Run it with Docker

```bash
docker compose up -d                          # database + pgAdmin (works today)
docker compose --profile app up -d --build    # + backend and frontend (after BE-1 and FE-1)
```

| Open | Address |
|---|---|
| pgAdmin (see the data) | http://localhost:5050 (login `admin@hospitaltokens.com` / `admin`) |
| Backend API docs | http://localhost:8000/docs |
| Frontend | http://localhost:5173 |

Step-by-step guide, including how to view tables in pgAdmin: [docs/docker.md](docs/docker.md).

## How it works

1. A hospital registers and receives a Hospital ID, such as `HSP-7K2Q9M`.
2. Staff enter that ID to open their hospital's pages.
3. Staff add 3 to 5 doctors, with timings and a daily token limit.
4. A patient chooses the hospital and an available doctor, then books a token.
5. The hospital dashboard shows how many tokens each of its doctors has.

## The main rule: hospitals never see each other's data

- Every doctor and token belongs to one hospital.
- Hospital pages send the Hospital ID in the `X-Hospital-ID` header. The backend finds the hospital from it and filters every query.
- Patient pages never show or receive a Hospital ID. They use the hospital's ordinary database `id`.
- In Level 1, a Hospital ID works like a password, to keep the project simple. Level 2 replaces it with proper staff logins (L2-4 and L2-5). The hospital then comes from the login token instead of the `X-Hospital-ID` header.

## Order of work

The project has two levels. Finish Level 1 before starting Level 2.

| Level | Milestones | Goal | Ends with |
|---|---|---|---|
| **Level 1: working app** | 1. Database, 2. Backend, 3. Frontend, 4. Infra | Build every page and API once, simply | The FE-7 demo |
| **Level 2: real app** | 5. Level 2 | Add what real products need: errors, logins, live updates, typed API, tests and CI | Green CI on every pull request |
| **Later** | Issues labeled `later` | Cloud deployment (INF-3) | Not planned yet |

**Level 1:** follow the step-by-step plan in [docs/phase-1-plan.md](docs/phase-1-plan.md). It builds one feature at a time, from the database to the screen, with what to learn before each step.

## Level 2: make it a real app

Start only after the FE-7 demo works. Work in this order. Issues labeled `fullstack` touch both the backend and the frontend, so one person builds the whole feature.

| Order | Issue | Side | What you learn |
|---|---|---|---|
| 1 | L2-1: One error format for every API | Full stack | API design, handling errors from end to end |
| 2 | L2-2: Logging, request IDs and settings | Backend | Debugging a running app, configuration |
| 3 | L2-3: Loading, error and empty states | Frontend | Server state and caching with TanStack Query |
| 4 | L2-4: Staff login with email and password | Backend | Password hashing, JWT tokens |
| 5 | L2-5: Staff login page and protected pages | Frontend | Login on the frontend, route guards |
| 6 | L2-6: "Now serving" live screen | Full stack | Real-time updates with SSE or WebSockets |
| 7 | L2-7: TypeScript types from the API schema | Full stack | Keeping the frontend and backend in sync |
| 8 | L2-8: Frontend tests | Frontend | Vitest, React Testing Library, mocked APIs |
| 9 | L2-9: End-to-end test of the booking flow | Full stack | Testing the whole system with Playwright |
| 10 | L2-10: CI on every pull request | Infra | GitHub Actions, protecting `main` |

Pair L2-4 with L2-5 so two people agree on the login API before building it.

## What you'll learn in total

| Area | Level 1 | Level 2 |
|---|---|---|
| Database | Tables, foreign keys, unique rules, migrations, seed data | New table and status through migrations |
| Backend | REST APIs, validation, transactions, data isolation, pytest | Error format, logging, JWT login, real-time push |
| Frontend | Routing, forms, API calls, phone-friendly pages | Data caching, route guards, live page, tests |
| Full stack | One request from page to database and back | Typed API contract, end-to-end tests |
| Infra | Docker Compose | CI with GitHub Actions |

## Project structure

The backend is a **modular monolith**: one FastAPI app and one database, split into modules that each own their own tables. The frontend is split by feature in the same way. Every file in the skeleton starts with a comment that says what code goes there and which issue builds it. Full rules: [docs/architecture.md](docs/architecture.md).

```
hospital-token-system/
├── docs/architecture.md            # how the modules fit together, and the rules
├── docker-compose.yml              # starts PostgreSQL, pgAdmin, backend and frontend (docs/docker.md)
├── backend/                        # FastAPI (Python)
│   ├── app/
│   │   ├── main.py                 # BE-1: creates the app, plugs in each module's routes
│   │   ├── core/                   # shared technical code, no business rules
│   │   │   ├── config.py           # settings from .env
│   │   │   ├── database.py         # engine, session, Base
│   │   │   ├── errors.py           # L2-1: one error format
│   │   │   ├── logging.py          # L2-2: request logs and IDs
│   │   │   └── security.py         # L2-4: password hashing and JWT
│   │   └── modules/                # one folder per business area
│   │       ├── hospitals/          # BE-2, BE-3: registration, Hospital ID check
│   │       ├── doctors/            # BE-4, BE-5: doctors, public hospital list
│   │       ├── booking/            # BE-5, BE-6, BE-7: tokens and dashboard counts
│   │       └── auth/               # L2-4: staff login (Level 2)
│   ├── scripts/seed.py             # DB-2: sample data
│   └── tests/                      # pytest, BE-8 isolation tests
└── frontend/                       # React + TypeScript + Vite
    └── src/
        ├── app/                    # routes and page layouts
        ├── shared/                 # API client, small components, Hospital ID storage
        └── features/               # home, hospital-registration, hospital-access,
                                    # dashboard, doctors, booking
```

Each backend module has the same files:

| File | Holds |
|---|---|
| `models.py` | The module's tables (SQLAlchemy) |
| `schemas.py` | Request and response shapes (Pydantic) |
| `repository.py` | Database queries only |
| `service.py` | Business rules. Other modules may call only this file |
| `router.py` | HTTP routes: read the request, call the service, return a schema |

A request flows **router → service → repository → database**. Modules depend one way only: `booking` → `doctors` → `hospitals` → `core`.

## How we work

- Create one branch for each issue, such as `be-2-register-hospital`.
- Open a pull request with `Closes #<issue number>`. A teammate reviews it before merge.
- You may use AI tools, but you must be able to explain the code you submit. AI agents (Codex, Claude) follow [AGENTS.md](AGENTS.md): they build each issue step by step and explain it as they go (the backend in depth, the database and UI as an overview), and progress is kept in [docs/learning-log.md](docs/learning-log.md).
- Never commit passwords or `.env` files.
