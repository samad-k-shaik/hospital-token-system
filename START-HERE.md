# Start here: your guide to learning with an AI agent

Welcome! This file explains how to learn full stack in this project, with an AI agent (Codex or Claude) as your guide.

## Your goal

You're building a real app, the **Hospital Token System**, to learn how full-stack applications are made.

| Part | How deeply you learn it |
|---|---|
| **Backend** (Python, FastAPI) | **In depth.** This is your main goal. |
| **Database** (PostgreSQL) | An overview: what the tables are and how they connect. |
| **Frontend** (React) | An overview: how a page gets data from the backend. |

**How it works:** the agent builds the app step by step and explains each step as it goes. It explains the backend in depth, and the database and frontend briefly. Your job is to **read the explanations, run the code, and ask whenever something isn't clear**. Whenever you want to practise, you can write a piece yourself and the agent reviews it.

---

## One-time setup

1. **Install the tools.** Follow step 0 in [docs/phase-1-plan.md](docs/phase-1-plan.md): Git, VS Code, Python, Node.js, Docker and the GitHub CLI.
2. **Get the code:**
   ```bash
   gh auth login
   gh repo clone samad-k-shaik/hospital-token-system
   cd hospital-token-system
   code .
   ```
3. **Install an AI agent in VS Code.** Use either one:
   - **Claude Code**: the "Claude Code" extension, or the `claude` command in the terminal
   - **Codex**: the "Codex" extension, or the `codex` command in the terminal
4. **Open the agent inside this project folder.** That matters: the agent reads its guiding rules from this folder ([AGENTS.md](AGENTS.md)). If you open it somewhere else, it won't know how to guide you.
5. **Let the agent run commands.** The agent runs commands itself (checking versions, installing packages, starting the server, running tests). When it asks for permission to run one, click **Approve** (or "Allow for this session" if offered). You don't need to copy or paste any output.

---

## Every time you sit down to learn

1. Open the project in VS Code, and get the latest code:
   ```bash
   git checkout main
   git pull
   ```
2. **Start a new chat** with the agent (the agent reads its rules only when a chat starts, so an old chat may follow old rules). Then type: **`Start my session`**, or name the issue, such as **`Implement BE-1`**.
3. The agent tells you which step you're on, then starts building it, one small task at a time. After each task it explains what it wrote and why.
4. **Read each explanation as it comes.** The agent keeps going through the tasks by itself. If something isn't clear, ask at any time (see the phrases below). After it answers, type `Continue` to carry on.
5. At the end of each issue, the agent sums up what you learned, suggests a small exercise to try yourself, and opens a pull request for review.
6. When you're finished for the day, type: **`End my session`**. The agent writes a short entry in [docs/learning-log.md](docs/learning-log.md), so next time it knows where you stopped.

---

## What to say to the agent

Type these phrases exactly, or in your own words.

### Moving through the work

| Type this | What the agent does |
|---|---|
| `Start my session` | Finds your current step and starts building it |
| `Implement BE-1` (any issue) | Starts that issue straight away and builds it to the end |
| `Continue` | Carries on building, after a question or a break |
| `Slow down` | Uses smaller pieces and longer explanations |
| `Where am I?` | Shows your progress: steps done, the current step, what's next |
| `End my session` | Sums up what you learned and writes the learning log entry |

### Understanding

| Type this | What the agent does |
|---|---|
| `Explain <topic> simply` | Explains it in plain words with a small example. For example: `Explain dependencies in FastAPI simply` |
| `Explain it another way` | Explains the same thing differently, if the first explanation didn't click |
| `Why do we do it this way?` | Explains the reason behind the design or the rule |
| `What does this line do?` | Explains the selected or pasted code, line by line |
| `Show me the flow` | Draws the path of a request, such as `browser → router → service → repository → database` |
| `Quiz me` | Asks you 3 questions, to check that you understood |

### Practising

| Type this | What the agent does |
|---|---|
| `Let me write this one` | Tells you exactly what the next task needs, lets you write it, then reviews your code |
| `Review my code` | Checks what you wrote: what's good, what to fix, and why |
| `I got this error:` + paste the error | Explains what the error means, fixes it, and explains the fix |

### Git and pull requests

| Type this | What the agent does |
|---|---|
| `Help me open a pull request` | Pushes your branch and opens a pull request, explaining each command |

---

## What the agent will NOT do, and why

| It won't | Why |
|---|---|
| Skip a step or build a later issue early | Each step builds on the one before. Skipping leaves gaps you'll feel later |
| Push to `main` or merge pull requests | Every change is reviewed in a pull request first |
| Commit passwords or `.env` files | Secrets must never go on GitHub |

---

## Tips for learning well

- **Read every explanation.** The code is the agent's; the understanding has to be yours.
- **Run things yourself.** Open `http://localhost:8000/docs` and try the API you just built.
- **Ask "why" often.** Knowing why matters more than knowing how.
- **Do the "try it yourself" exercises** at the end of each issue. Changing working code is the fastest way to understand it.
- **Explain it back.** Once a week, try to explain a feature from the button click to the database in your own words.

---

## Example: a session

> **You:** Start my session
>
> **Agent:** We're on **Step 5 of Phase 1: BE-2 (#4), register a hospital.** Today we build the first real API. Tasks: 1. schemas, 2. repository, 3. service, 4. router, 5. tests, 6. pull request.
>
> **Step 5 · BE-2 (#4) · Task 1 of 6: the schemas.** A schema describes what the API accepts and returns… *(code)* … What this teaches: Pydantic checks the input for us, so a missing phone number returns 422 before our code even runs…
>
> **You:** Why do we do it this way?
>
> **Agent:** Because if each layer checked input differently… *(explanation)*
>
> **You:** Continue
>
> **Agent:** Task 2 of 6: the repository…

---

## Where things are

| What | Where |
|---|---|
| Step-by-step plan | [docs/phase-1-plan.md](docs/phase-1-plan.md) |
| How the code is organized | [docs/architecture.md](docs/architecture.md) |
| Your progress | [docs/learning-log.md](docs/learning-log.md) |
| Tasks | [GitHub issues](https://github.com/samad-k-shaik/hospital-token-system/issues) |
| What the pages look like | [Mockups](https://claude.ai/artifact/9agziaLNRX2XzQDEf8zY3M) (ask the repo owner for access) |
| The agent's rules | [AGENTS.md](AGENTS.md) |
