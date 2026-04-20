# bmad-todo

A full-stack Todo application built with spec-driven development using the [BMAD Framework](https://github.com/bmadcode/BMAD-METHOD). Demonstrates curated productivity software — a deliberately small feature set executed with premium-quality interactions.

## Features

- **Task CRUD** — Create, complete, toggle, and delete tasks
- **Drag-and-Drop Reordering** — Fluid reorder via dnd-kit with fractional positioning
- **Real-Time Search** — Client-side instant filtering with keyboard shortcuts
- **Dark Mode** — OS preference detection, manual toggle, persisted in localStorage
- **Optimistic UI** — Instant feedback with automatic rollback on failure
- **Accessible** — WCAG AA compliant, keyboard navigable, screen reader friendly

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite 8, Tailwind CSS v4 |
| Backend | Express.js 5, TypeScript, Node.js 20 |
| Database | SQLite (better-sqlite3, WAL mode) |
| Drag & Drop | @dnd-kit/core, @dnd-kit/sortable |
| Testing | Vitest, Testing Library, Playwright, axe-core |
| Deployment | Docker multi-stage builds, nginx, docker-compose |

## Quick Start

### Prerequisites

- Node.js 20+
- npm 10+
- Docker & Docker Compose (for containerized deployment)

### Development (Local)

```bash
# Clone and install
git clone <repo-url> && cd bmad-todo

# Server
cd server && npm install && npm run dev
# Runs on http://localhost:3001

# Client (separate terminal)
cd client && npm install && npm run dev
# Runs on http://localhost:5173 (proxies /api → :3001)
```

### Docker Compose (Production)

```bash
docker-compose up --build
# App available at http://localhost:3000
# API proxied through nginx at /api/*
```

### Environment Variables

Copy `.env.example` and adjust as needed:

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3001` | Server listen port |
| `DB_PATH` | `data/bmad-todo.db` | SQLite database file path |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed CORS origin |
| `NODE_ENV` | `development` | Environment mode |
| `VITE_API_URL` | *(empty)* | API base URL prefix (empty in Docker, full URL in dev) |

## Running Tests

```bash
# Server unit + integration tests (23 tests)
cd server && npm test

# Client unit + component tests (112 tests)
cd client && npm test

# E2E tests (17 tests across 5 spec files — requires running app)
cd client && npm run test:e2e
```

### Coverage

Both suites enforce **70% minimum** thresholds on statements, branches, functions, and lines.

Current coverage:
- **Client:** ~97% statements, ~85% branches, ~96% functions
- **Server:** ~97% statements, ~91% branches, 100% functions

## Project Structure

```
bmad-todo/
├── client/                  # React SPA (Vite + Tailwind v4)
│   ├── src/
│   │   ├── api/             # Typed API client (apiFetch wrapper)
│   │   ├── components/      # React components (TaskItem, SearchBar, etc.)
│   │   ├── hooks/           # useTasks, useTheme
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Position calculation helpers
│   ├── e2e/                 # Playwright E2E tests
│   ├── Dockerfile           # Multi-stage: node:20-alpine → nginx:alpine
│   └── nginx.conf           # Reverse proxy + SPA fallback
├── server/                  # Express.js API
│   ├── src/
│   │   ├── routes/          # Task CRUD router factory
│   │   ├── middleware/       # Validation, error handling
│   │   ├── types/           # Task types + row converter
│   │   ├── db.ts            # SQLite setup (WAL mode)
│   │   └── index.ts         # Express app entry point
│   └── Dockerfile           # Multi-stage: node:20-alpine builder → runner
├── docker-compose.yml       # Orchestration (client + server + volume)
├── _bmad-output/            # BMAD framework artifacts
│   ├── planning-artifacts/  # Product brief, PRD, architecture, epics, UX spec
│   └── implementation-artifacts/  # Story files, sprint status
└── docs/                    # PRD.md, TASK.md
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/tasks` | List all tasks (ordered by position) |
| `POST` | `/api/tasks` | Create task `{ text: string }` |
| `PATCH` | `/api/tasks/:id` | Update task fields (text, completed, position) |
| `PATCH` | `/api/tasks/reorder` | Batch update positions `{ tasks: [{id, position}] }` |
| `DELETE` | `/api/tasks/:id` | Delete task |
| `GET` | `/api/health` | Health check |

All responses wrapped in `{ data: T }` envelope. Errors return `{ error: string }`.

## Architecture Decisions

- **Tailwind CSS v4** — CSS-first configuration (`@theme` blocks, no `tailwind.config.js`)
- **Named exports only** — No `export default` anywhere in the codebase
- **Fractional positioning** — Tasks use `REAL` position column; reordering calculates midpoints
- **Optimistic UI** — Temporary `id: -1` tasks with `_optimisticId` for tracking
- **`forwardRef` + `useImperativeHandle`** — Safe ref forwarding on TaskInput
- **HTML sanitization** — Server strips tags (`/<[^>]*>?/gm`) before storing text

## BMAD Framework

This project was built using BMAD's spec-driven workflow:

1. **Product Brief** → PM persona refined the PRD
2. **Architecture** → Architect defined API contracts, component structure, tech decisions
3. **UX Design** → UX designer created design system and interaction specs
4. **Epics & Stories** → Work broken into 5 epics, 16 stories with acceptance criteria
5. **Implementation** → Developer agent executed stories against specs
6. **Code Review** → Adversarial review found and fixed 19 issues across 2 rounds

See [docs/bmad-process.md](docs/bmad-process.md) for detailed process documentation.

## License

MIT
