# Frontend (React + TypeScript + Vite)

| Tool | Used for |
|---|---|
| React 18 + TypeScript | Pages and components, with types that catch mistakes before the browser does |
| Vite | Dev server and build |
| React Router | Page addresses (`src/app/routes.tsx`) |
| Tailwind CSS | Styling with utility classes, set up with the mockups' colours |
| TanStack Query | Loading and caching server data (Level 2, L2-3) |
| Vitest + React Testing Library | Tests (Level 2, L2-8) |

Organised by **feature**: each folder in `src/features/` holds one part of the app with its pages,
components and API calls. Read [docs/architecture.md](../docs/architecture.md).

```
frontend/src/
├── app/                    # routes and page layouts
├── shared/                 # used by several features
│   ├── api/client.ts       # the ONE place that calls fetch()
│   ├── components/         # buttons, form fields, alerts
│   └── hospitalSession.ts  # keeps the Hospital ID in sessionStorage
└── features/
    ├── home/                   # /                    FE-1
    ├── hospital-registration/  # /register            FE-2
    ├── hospital-access/        # /hospital (enter ID) FE-3
    ├── dashboard/              # /hospital            FE-6
    ├── doctors/                # /hospital/doctors    FE-4
    └── booking/                # /book                FE-5
```

Mockups of every page: https://claude.ai/artifact/9agziaLNRX2XzQDEf8zY3M (ask the repo owner for access).

## Creating the project (FE-1)

The folders here are placeholders. Inside `frontend/`, run:

```bash
npm create vite@latest . -- --template react-ts
```

When asked about the existing files, choose **Ignore files and continue**. Then:

1. `npm install react-router-dom`, and wire `src/app/routes.tsx` into `src/App.tsx`.
2. Add Tailwind CSS by following the "Using Vite" steps at https://tailwindcss.com/docs/installation.
   Add the main colours from the mockups as theme colours: teal `#0F6E56` (actions),
   ink `#13231F` (text), muted `#4E5F5A`, background `#F4F7F6`, warning `#D9822B`.
3. Copy `.env.example` to `.env`.
4. Keep `"strict": true` in `tsconfig.json`.

## Rules

- Pages never call `fetch()` directly. They call their feature's `api.ts`, which uses `shared/api/client.ts`.
- A feature never imports from another feature. Move shared code to `src/shared/`.
- Patient pages never read or send the Hospital ID.
- Every API call has typed input and output. Write the types in the feature's `api.ts` for now;
  in Level 2 (L2-7) they are generated from the backend's OpenAPI schema.
- Avoid `any`. If you don't know a type yet, use `unknown` and narrow it.
