# Start here: your guide to learning with an AI agent

Welcome! This file explains how to learn full stack in this project, with an AI agent (Codex or Claude) as your tutor.

## Your goal

You're building a real app, the **Hospital Token System**, to learn how full-stack applications are made.

| Part | How deeply you learn it |
|---|---|
| **Backend** (Python, FastAPI) | **Completely.** You write every line yourself. |
| **Database** (PostgreSQL) | An overview. You understand the tables and how they connect. |
| **Frontend** (React) | An overview. You understand how a page gets data from the backend. |

The agent is your **teacher, not your typist**. It explains, gives hints and checks your work, but it won't write the backend for you, because that's the part you're here to learn.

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
4. **Open the agent inside this project folder.** That matters: the agent reads the teaching rules from this folder ([AGENTS.md](AGENTS.md)). If you open it somewhere else, it won't know how to guide you.

---

## Every time you sit down to learn

1. Open the project in VS Code, and get the latest code:
   ```bash
   git checkout main
   git pull
   ```
2. Open the agent and type: **`Start my session`**
3. The agent tells you which step you're on and what you'll learn today. Then it guides you one small task at a time.
4. Work through the step together. Use the phrases below whenever you need help.
5. When you're finished for the day, type: **`End my session`**. The agent sums up what you learned and writes it in [docs/learning-log.md](docs/learning-log.md), so next time it knows where you stopped.

---

## What to say to the agent

Type these phrases exactly, or in your own words. The agent knows what each one means.

### Starting and finishing

| Type this | What the agent does |
|---|---|
| `Start my session` | Reads your progress, tells you the step and issue you're on, and plans today's work |
| `Where am I?` | Shows your progress: steps done, the current step, and what's next |
| `End my session` | Sums up what you learned and writes the learning log entry for you to check |

### Learning

| Type this | What the agent does |
|---|---|
| `Explain <topic> simply` | Explains it in plain words, with a small example. For example: `Explain dependencies in FastAPI simply` |
| `Explain it another way` | Explains the same thing differently, if the first explanation didn't click |
| `Why do we do it this way?` | Explains the reason behind the design or the rule |
| `What does this line do?` | Explains the selected or pasted code line by line |
| `Show me the flow` | Draws the path of a request, such as `browser → router → service → repository → database` |
| `Quiz me` | Asks you 3 questions to check that you understood |

### Writing code (backend)

| Type this | What the agent does |
|---|---|
| `What should I do next?` | Tells you the next small task and what it needs |
| `Give me a hint` | Gives you the next hint. Each time you ask, the hint gets a little stronger |
| `Show me an example` | Shows a similar example from a different topic (like a "books" API), so you can apply the idea yourself |
| `Review my code` | Looks at what you wrote: first what's good, then questions that help you find problems |
| `I'm done with this task` | Checks your work, helps you run it and test it, then moves to the next task |

### When something breaks

| Type this | What the agent does |
|---|---|
| `I got this error:` + paste the error | Teaches you how to read the error and find the cause. It helps you fix it, but doesn't just fix it for you |
| `It doesn't work and I don't know why` | Helps you debug step by step: what you expected, what happened, where to look |

### Git and pull requests

| Type this | What the agent does |
|---|---|
| `Help me commit` | Explains what to commit, and helps you write a good commit message |
| `Help me open a pull request` | Walks you through pushing your branch and opening a PR with `Closes #<issue>` |

---

## What the agent will NOT do, and why

| It won't | Why |
|---|---|
| Write the backend code for you | You learn by writing it. If you're stuck, ask for a hint: it will help you step by step |
| Skip a step or start a later issue | Each step builds on the one before. Skipping leaves gaps you'll feel later |
| Push to `main` or merge pull requests | A teammate reviews your work first. You run git yourself, so you learn it |

The agent **will** write frontend and database code with you, and explain it at overview level. You should still be able to say what it does.

---

## Tips for learning well

- **Try first.** Spend 15–20 minutes on a problem before asking for a hint. Struggling a little is how you learn.
- **Type code yourself.** Don't copy and paste, even from examples. Typing makes you read every line.
- **Ask "why" often.** Knowing why matters more than knowing how.
- **Read error messages slowly.** They usually say exactly what's wrong, and where.
- **Explain it back.** If you can explain something to the agent in your own words, you've learned it.
- **Small steps.** Run your code after every small change, not after an hour of writing.

---

## Example: your first session

> **You:** Start my session
>
> **Agent:** We're on **Step 0 of Phase 1: set up your computer and learn the basics.** No issue yet. Today we'll install the tools and learn how a browser talks to a server. Let's start with HTTP…
>
> **You:** Explain status codes simply
>
> **Agent:** A status code is a 3-digit number the server sends back to say how it went. 200 means OK, 404 means "not found"…
>
> **You:** Quiz me
>
> **Agent:** 1. What does 401 mean? 2. …
>
> **You:** End my session
>
> **Agent:** Today you installed the tools and learned HTTP methods and status codes. Here's the learning log entry; please check it…

---

## Where things are

| What | Where |
|---|---|
| Step-by-step plan | [docs/phase-1-plan.md](docs/phase-1-plan.md) |
| How the code is organized | [docs/architecture.md](docs/architecture.md) |
| Your progress | [docs/learning-log.md](docs/learning-log.md) |
| Tasks | [GitHub issues](https://github.com/samad-k-shaik/hospital-token-system/issues) |
| What the pages look like | [Mockups](https://claude.ai/artifact/9agziaLNRX2XzQDEf8zY3M) (ask the repo owner for access) |
| The agent's teaching rules | [AGENTS.md](AGENTS.md) |
