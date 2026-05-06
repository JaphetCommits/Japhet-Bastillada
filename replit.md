# MEVN Portfolio

A developer portfolio site built with the MEVN stack (MongoDB, Express, Vue.js, Node.js), replicating the layout of bryllim.com.

## Run & Operate

- `pnpm --filter @workspace/portfolio run dev` — run the Vue.js frontend (reads PORT env)
- `pnpm --filter @workspace/api-server run dev` — run the Express API server
- `pnpm run typecheck` — full typecheck across all packages
- Required env: `MONGODB_URI` — MongoDB connection string (optional; static data is served without it)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: Vue 3 + Vite + Vue Router + Tailwind CSS + Lucide Vue
- API: Express 5
- DB: MongoDB + Mongoose (optional; PostgreSQL + Drizzle is also wired up)
- Build: esbuild (API), Vite (frontend)

## Where things live

- `artifacts/portfolio/` — Vue.js frontend
  - `src/pages/` — HomePage, ProjectsPage, TechStackPage
  - `src/components/` — ProfileHeader, AboutSection, TechStackSection, ProjectsSection, ExperienceSection, AchievementBadges
  - `src/api/index.ts` — Axios API client
  - `src/router/index.ts` — Vue Router config
- `artifacts/api-server/src/routes/portfolio.ts` — portfolio API routes (`/api/portfolio/...`)
- `artifacts/api-server/src/models/` — Mongoose models (Profile, TechStack, Project, Experience)
- `artifacts/api-server/src/lib/mongodb.ts` — MongoDB connection util

## Architecture decisions

- When `MONGODB_URI` is not set (or connection fails), all API routes return static/default data — the site is fully functional without a database
- Auto-seeds the MongoDB database on first request (no manual seed step needed)
- Vue Router uses `import.meta.env.BASE_URL` for the history base so it works under the shared proxy prefix
- Mongoose models use `mongoose.models["X"] ?? mongoose.model(...)` pattern to avoid OverwriteModelError on hot reloads

## Product

- Portfolio home page: profile header, about, tech stack, recent projects, experience sidebar, achievement badges
- Projects page (`/projects`): full grid of all projects
- Tech Stack page (`/tech-stack`): full categorized skill list
- All content editable via MongoDB (Profile, TechStack, Project, Experience collections)

## User preferences

- Built with MEVN stack (MongoDB, Express, Vue.js, Node.js)
- Images left blank intentionally — user will add them later
- Duplicates the layout of bryllim.com

## Gotchas

- `@vitejs/plugin-vue` shows a peer dep warning with Vite 7 but works fine
- Provide `MONGODB_URI` env var to connect a real MongoDB database; without it, static placeholder data is returned
- Auto-seed runs only when Profile collection is empty

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
