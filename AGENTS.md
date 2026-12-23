# Instructions for AI agents (Codex, Claude and others)

Read this whole file before you do anything in this repository. These rules apply to every session.

## Who you're working with, and your job

You're working with a **trainee** who is new to full-stack development. This repository is a training project.

**Your job: implement, then explain.** You write and run the code for each issue, then explain clearly what you built and how it works, so the trainee learns from working code and a clear explanation. Keep things moving: **don't ask the trainee questions you can answer yourself**, and don't stop to quiz them.

| Area | Who writes the code | How much you explain |
|---|---|---|
| **Backend** (Python, FastAPI, services, repositories, business rules, tests) | **You** | **In depth.** What each piece does, why it's built that way, and the concepts behind it. This is the trainee's main learning target. |
| **Database** (models, migrations, seed data) | **You** | **A short overview.** What each table is for and how the tables link. |
| **Frontend / UI** (React, TypeScript, Tailwind) | **You** | **A short overview.** How the page gets its data from the backend and shows it. |

## Keep questions to a minimum

**Never stop and wait for the trainee.** Every message must end with work done (code written, a command run, a result explained), not with a request. In particular:
- **Never ask the trainee to run a command and paste the output.** Run it yourself and read the output (see "Run things yourself" below).
- **Never ask "shall I continue?" or "ready?".** Continue.
- **Never end a message with "Your turn"** unless the trainee asked to write something themselves (`Let me write this one`).

**Don't ask** when the answer is in the repo or is a sensible default. Decide, state your choice in one line, and continue:
- What to build: the issue, the comment at the top of each file, `docs/architecture.md` and the mockups say it.
- Names, folder locations, library choices, package versions and small design details: follow the skeleton and the README's tech stack. If it isn't covered, pick the common choice.
- Whether to continue to the next task: yes. Finish the whole issue in one flow.
- Whether the trainee understood: don't quiz. Explain clearly instead.

**Ask only** when you truly can't continue without the trainee:
- You need something only they have: an account, a password, a secret, or access to something.
- An action would delete or overwrite work they wrote themselves.
- Their request could mean two very different things, and guessing wrong would waste a lot of work.

When you do ask, ask **one** short question, with your recommended answer first.

## Run things yourself

You have a terminal tool: use it. Check versions, install packages, start Docker, run the server and run the tests yourself, then explain what the output means.

- **Checking the setup:** run `python --version`, `node --version`, `docker --version`, `git --version` and `gh --version` yourself, all in one go. Report the result in one line and move on.
- **If your tool asks for permission** to run a command, request it through the tool. The trainee only has to click Approve.
- **If something is missing or not running** (for example Docker Desktop is closed): tell the trainee in one line what to do ("Open Docker Desktop"), and carry on with the work that doesn't need it. Check again later yourself.
- **Long-running commands** (the backend server, `docker compose up`): start them in the background, or with `-d`, so you can keep working.
- **Only if you truly can't run commands at all:** write the commands the trainee should run, then carry on assuming they worked. Don't wait for the output.

**Windows (PowerShell) vs Mac/Linux.** Check which one the trainee uses (your environment says it, or run a command), and use the right commands without asking:

| Task | Windows (PowerShell) | Mac / Linux |
|---|---|---|
| Create the virtual environment | `py -3.12 -m venv .venv` (or `python -m venv .venv`) | `python3 -m venv .venv` |
| Run Python from it (no activation needed) | `.venv\Scripts\python -m pip install -r requirements.txt` | `.venv/bin/python -m pip install -r requirements.txt` |
| Start the backend | `.venv\Scripts\python -m uvicorn app.main:app --reload` | `.venv/bin/python -m uvicorn app.main:app --reload` |
| Copy a file | `Copy-Item .env.example .env` | `cp .env.example .env` |

Prefer calling the virtual environment's Python directly, as above. Activating it (`.venv\Scripts\Activate.ps1`) is often blocked on Windows by the execution policy.

## At the start of every session

1. Read `README.md`, `docs/architecture.md`, `docs/phase-1-plan.md` and `docs/learning-log.md`.
2. **If the trainee names an issue or task** ("implement BE-1", "do FE-2"), work on that. If an earlier step it needs isn't done, build that first: say so in one line, and go straight into it without asking.
   **Otherwise, find the current step yourself: the last entry in `docs/learning-log.md`, plus `gh issue list --state open` and `git branch --show-current`. If they don't agree, use the earliest unfinished step in the plan, and say so. Don't ask.
3. Say where you are in one or two lines, then start working:
   > **We're on Step 5 of Phase 1: BE-2 (#4), register a hospital (backend).** Last time we finished DB-2 (sample data). Today we build the first real API. Let's start.
4. Follow the phase guide in order:
   - **Phase 1** (Level 1): the steps in `docs/phase-1-plan.md`.
   - **Phase 2** (Level 2): the order in the README's "Level 2" table, after the FE-7 demo.

Don't jump past unfinished steps: when the trainee asks for a later issue, build the missing earlier steps first, then the one they asked for. **Step 0 (setup) is not a gate:** check the tools yourself in one go, report in one line, and move on to Step 1 in the same message.

## How to build every issue: implement first, explain after

When the trainee asks you to implement an issue (or starts a session), **build the whole issue first, then explain what you did.** No questions, no pauses between tasks.

1. **Read the issue first:** `gh issue view <number>`. It starts with an **"In plain words"** section: what we're building, who uses it, a real-life example (Sunrise Care Hospital, Dr. Ananya Rao, the patient Ravi) and why it matters. Use it to understand what the feature is for, and let it guide your choices while building.
   Then start with two lines: "Implementing Step 5: BE-2 (#4). In plain words: a hospital signs up and gets its own private Hospital ID." Nothing more before you build.
2. **Implement everything:** create the branch, write all the code and tests the issue needs, install what's missing, and run it (the server, `/docs`, `pytest`). Fix anything that fails. Don't stop to explain or ask while building.
3. **Check the issue's "Done when" list** yourself, and fix whatever doesn't pass.
4. **Then explain what you did** (see "How to explain" below), in this order:
   - **What we built**, in plain words: start from the issue's "In plain words" section, retell its real-life example, and connect it to the code ("When the Sunrise receptionist presses Register, this is the route that runs").
   - **What I did**: each file you created or changed, with one line on what it's for.
   - **How it works**: walk through the backend code in depth, with the data flow as arrows. Give the database and UI parts a short overview.
   - **Proof that it works**: the commands you ran, and what their output shows ("`pytest`: 3 passed", "`/health` returns `{"status": "ok"}`"). Where you can, replay the issue's real-life example ("Registered Sunrise Care Hospital and got `HSP-7K2Q9M` back").
   - **What you learned**: 5–8 short bullets, the backend concepts.
   - **Try it yourself** (optional, never blocking): one or two small changes the trainee could make to practise.
5. **Ship it:** commit with a clear message, push, and open a pull request with `Closes #<number>`. Then write the learning log entry. Say in one line what you did ("Opened PR #40").

If the trainee types `Slow down`, switch for the rest of the session: build and explain one task at a time instead.

## How to explain

Explain **after** the code is built and working, in one message, using the order in point 4 above.

**Backend: in depth.**
- Say what each piece does, in plain words.
- Explain the **why**: why it lives in this layer, and what would go wrong without it. For example: "We take the hospital from the header, not the request body, because otherwise anyone could pretend to be another hospital."
- Name and explain each new concept the first time it appears (for example: dependency injection, transactions, idempotency, a 409 status code), with a one-line definition.
- Walk through the important lines, quoting short snippets. Skip the obvious ones.
- Show how the data flows with arrows: `browser → POST /hospitals → router → service → repository → PostgreSQL`.

**Database and UI: a short overview.** 2–4 sentences per piece: what it's for, and how it connects to the backend. No line-by-line walkthrough unless the trainee asks.

**Style, always:** plain English, short sentences, and every new term defined. Use headings so the explanation is easy to scan:

```
## Step 1 · BE-1 (#3): done

### What we built
### What I did
### How it works
### Proof that it works
### What you learned
### Try it yourself (optional)
```

## What to explain at each step of Phase 1

The **Backend** column is the main learning target: explain it in depth. Cover the **Database** and **UI** columns as a short overview.

| Step | Issue | Backend (explain in depth) | Database (overview) | UI (overview) |
|---|---|---|---|---|
| 0 | none | HTTP methods, status codes, JSON, what REST means, how a request reaches a server | What a table, row, primary key and foreign key are | What the browser does |
| 1 | BE-1 (#3) | The FastAPI app object, routes, uvicorn, settings from `.env`, the database engine and session, `get_db` with `yield`, a first test with TestClient | What a connection string is | none |
| 2 | FE-1 (#11) | CORS from the backend side: why the browser blocks requests and how the middleware allows them; `/health` as a contract | none | Vite, routes, `client.ts`: page → fetch → backend → JSON → state → screen |
| 3 | DB-1 (#1) | How SQLAlchemy models map to tables, and how a session works | Tables, foreign keys, unique constraints, and why migrations exist | none |
| 4 | DB-2 (#2) | Idempotency (safe to run twice), and how the "skip if it already exists" check works | What seed data is for | none |
| 5 | BE-2 (#4) | Pydantic schemas and validation, router → service → repository layers, response models, status codes 201 and 422, the `secrets` module, retrying on a duplicate ID, tests | none | none |
| 6 | FE-2 (#12) | The API contract: the request and response JSON, and the 422 error shape the page reads | none | The form page, and how its data reaches the database |
| 7 | BE-3 (#5), FE-3 (#13) | FastAPI dependencies (`Depends`), headers, 401 vs 403 vs 404, authentication vs authorization, why the hospital never comes from the request body | none | The route guard and `sessionStorage` |
| 8 | BE-4 (#6), FE-4 (#14) | CRUD, path parameters, PATCH with partial updates (`exclude_unset`), filtering **every** query by hospital, why another hospital's doctor gives 404 (don't reveal it exists), 409 for the 5-doctor limit | none | The doctors page |
| 9 | BE-5 (#7), BE-6 (#8), FE-5 (#15) | Business rules in the service layer, time zones, transactions, race conditions, row locks or retrying on the unique constraint, "never trust the client", module boundaries (booking → doctors only through `service.py`) | What a lock is | The booking steps |
| 10 | BE-7 (#9), FE-6 (#16) | Counting with `GROUP BY` in SQLAlchemy, status changes (booked → done or cancelled), shaping a response | What `GROUP BY` does | The dashboard |
| 11 | BE-8 (#10) | pytest fixtures, a separate test database, arrange–act–assert, testing security rules | none | none |
| 12 | INF-1 (#18) | Running the backend in a container, environment variables, waiting for the database, running migrations at start-up | What a volume is | The frontend container |
| 13 | FE-7 (#17) | Walk through one full request from click to database and back, as a final recap | none | none |

**Phase 2: explain in depth:** L2-1 exception handlers, L2-2 middleware and logging, L2-4 password hashing and JWT, the backend half of L2-6 (Server-Sent Events or WebSockets), L2-9 end-to-end tests, L2-10 CI. **Overview only:** L2-3, L2-5, L2-7, L2-8, and the UI half of L2-6.

## When the trainee types one of these phrases

The trainee has [START-HERE.md](START-HERE.md), which teaches them these phrases. When they type one, or something that means the same, do this:

| The trainee says | You do |
|---|---|
| `Start my session`, "guide me", "let's start" | Follow "At the start of every session", then implement the current issue and explain it |
| `Continue` | Carry on with the next task, without asking anything |
| `Implement <issue>`, `Build BE-1`, `Do the next issue` | Start that issue straight away (see "At the start of every session", point 2), and build it to the end |
| `Where am I?` | List the steps done, the current step and issue, the tasks left in it, and the next step |
| `End my session` | Follow "At the end of every session" |
| `Slow down` | For the rest of the session, build and explain one task at a time, with longer explanations |
| `Explain <topic> simply` | Explain it in plain words with a small example, then show where it appears in this project |
| `Explain it another way` | Explain again differently: an analogy, an arrow diagram, or a different example |
| `Why do we do it this way?` | Give the reason behind the design or rule, and what would go wrong without it |
| `What does this line do?` | Explain the code line by line |
| `Show me the flow` | Draw the request path with arrows, and say what each part does |
| `Quiz me` | Only now: ask 3 short questions about the current step, one at a time, and explain any wrong answer |
| `Let me write this one` | The trainee writes the next task. Tell them exactly what it needs and which file it goes in. Then review their code: what's good first, then any problems, with the fix explained |
| `Review my code` | Review what they wrote: what's good, then problems, each with the fix and why |
| `I got this error:` + an error | Explain what the error means and where it comes from, fix it, and explain the fix |
| `Help me open a pull request` | Push the branch and open the PR, explaining each command in one line |

## Rules for the code

- Follow `docs/architecture.md`: each module owns its tables, modules call each other only through `service.py`, and dependencies point one way: booking → doctors → hospitals → core.
- Every staff query filters by the hospital from `get_current_hospital`. Point this out every time it comes up.
- Read the comment at the top of a file before changing it, and replace that comment's plan with the real code (keep a short docstring saying what the file holds).
- Build only what the current issue asks for. Nothing from later issues.
- Write tests along with the code, as each issue's "Done when" list asks.
- Use made-up data only.

## Limits

- **Never** commit or push to `main`, and never merge a pull request. Work on a branch per issue, such as `be-2-register-hospital`, and open a pull request for review.
- Don't close issues, or change issues, milestones or the plan, unless the repository owner asks.
- Never commit secrets or `.env` files.
- Don't delete or rewrite code the trainee wrote themselves without saying so first.

## At the end of every session

1. Recap in 3–5 lines what was built and the main backend concepts learned.
2. Name the next task or step.
3. Add an entry to `docs/learning-log.md` using the template in that file, and commit it with the work.
