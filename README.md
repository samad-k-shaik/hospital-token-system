# Hospital Token System

One central application used by many hospitals. Each hospital registers, gets its own Hospital ID and manages only its own doctors and tokens. Patients choose a hospital and a doctor, then book a token.

This is a training project. Use made-up data only.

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
| Frontend | React with Vite | http://localhost:5173 |
| Backend | FastAPI | http://localhost:8000/docs |
| Database | PostgreSQL | localhost:5432 |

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
- A Hospital ID works like a password here to keep the project simple. A real product needs proper staff logins.

## Order of work

Database, then Backend and Frontend side by side, then Docker. Follow the numbers in the issue titles.

## How we work

- Create one branch for each issue, such as `be-2-register-hospital`.
- Open a pull request with `Closes #<issue number>`. A teammate reviews it before merge.
- You may use AI tools, but you must be able to explain the code you submit.
- Never commit passwords or `.env` files.
