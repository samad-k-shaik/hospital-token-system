# Architecture: a modular monolith

The backend is **one FastAPI app, one deployment and one database**, split inside into
**modules**. Each module owns one part of the business and its own tables.

```mermaid
flowchart LR
    FE[React frontend] -->|HTTP + JSON| API[FastAPI app: app/main.py]
    API --> H[hospitals module]
    API --> D[doctors module]
    API --> B[booking module]
    API -.Level 2.-> A[auth module]
    B -->|calls service| D
    D -->|calls service| H
    H & D & B & A --> CORE[core: config, database, errors]
    CORE --> DB[(PostgreSQL)]
```

## Modules and the tables they own

| Module | Owns tables | Does | Issues |
|---|---|---|---|
| `hospitals` | hospitals | Registration, Hospital ID, "which hospital is calling" | BE-2, BE-3 |
| `doctors` | doctors | Add and manage doctors, list hospitals for patients | BE-4, BE-5 |
| `booking` | patients, tokens | Doctors with tokens left, book tokens, dashboard counts, Done and Cancel | BE-5, BE-6, BE-7, L2-6 |
| `auth` (Level 2) | staff_users | Staff login with email, password and JWT | L2-4 |
| `core` (not a module) | none | Settings, database session, error format, logging, security | BE-1, L2-1, L2-2 |

## The rules (what makes it modular)

1. **A module's tables belong to that module.** Only that module's `repository.py` queries them.
2. **Modules talk only through `service.py`.** `booking` may call `doctors.service.get_doctor(...)`,
   but never imports `doctors.models` or `doctors.repository`.
3. **Each module's `__init__.py` says what it offers** to other modules. If it isn't listed there, don't use it.
4. **Dependencies point one way:** `booking` → `doctors` → `hospitals` → `core`. Never backwards, so there are no import loops.
5. **`core` knows nothing about modules.** It holds only shared technical code.
6. **Every staff query filters by hospital.** The hospital always comes from `get_current_hospital`
   (Level 1: the `X-Hospital-ID` header; Level 2: the login token), never from the request body.

Why this shape: it's as simple to run as one app, but each module could later become its own
service, because its tables and its public functions are already separate.

## Inside one module

| File | Holds | Talks to |
|---|---|---|
| `models.py` | SQLAlchemy table classes | `core.database.Base` |
| `schemas.py` | Pydantic models for requests and responses | nothing |
| `repository.py` | Database queries only (no business rules) | `models.py` |
| `service.py` | Business rules, such as limits, availability and the next token number | `repository.py`, other modules' `service.py` |
| `router.py` | HTTP routes: read the request, call the service, return a schema | `service.py`, `schemas.py` |
| `dependencies.py` | FastAPI dependencies other routers reuse (only where needed) | `service.py` |

A request flows: **router → service → repository → database**, and the answer goes back the same way.

## Frontend: features, not file types

The frontend (React + TypeScript) mirrors the same idea: `src/features/<feature>/` holds that feature's pages,
components and API calls. Shared building blocks live in `src/shared/`. A feature never imports
another feature's files; shared code moves to `src/shared/`.
