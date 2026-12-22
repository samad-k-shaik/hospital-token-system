# Frontend (React + Vite)

Organised by **feature**: each folder in `src/features/` holds one part of the app with its pages,
components and API calls. Read [docs/architecture.md](../docs/architecture.md).

```
frontend/src/
├── app/                    # routes and page layouts
├── shared/                 # used by several features
│   ├── api/client.js       # the ONE place that calls fetch()
│   ├── components/         # buttons, form fields, alerts
│   └── hospitalSession.js  # keeps the Hospital ID in sessionStorage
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
npm create vite@latest . -- --template react
```

When asked about the existing files, choose **Ignore files and continue**. Then add `react-router-dom`,
wire `src/app/routes.jsx` into `src/App.jsx`, and copy `.env.example` to `.env`.

## Rules

- Pages never call `fetch()` directly. They call their feature's `api.js`, which uses `shared/api/client.js`.
- A feature never imports from another feature. Move shared code to `src/shared/`.
- Patient pages never read or send the Hospital ID.
