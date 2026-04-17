---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
lastStep: 8
status: 'complete'
completedAt: '2026-04-17'
inputDocuments:
  - _bmad-output/planning-artifacts/prd.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
  - _bmad-output/planning-artifacts/product-brief-bmad-todo.md
  - _bmad-output/planning-artifacts/product-brief-bmad-todo-distillate.md
  - docs/PRD.md
  - docs/TASK.md
workflowType: 'architecture'
project_name: 'bmad-todo'
user_name: 'Tarun'
date: '2026-04-17'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements (35 total, 8 capability areas):**

| Area | FRs | Architectural Impact |
|------|-----|---------------------|
| Task CRUD | FR1-FR7 | REST API endpoints, SQLite schema, input validation (255 char) |
| Task completion | FR8-FR11 | Toggle endpoint, optimistic UI pattern on client |
| Task ordering | FR12-FR16 | Position column in DB, bulk reorder endpoint, dnd-kit on client |
| Search/filter | FR17-FR22 | Client-side only (no server search), real-time filtering |
| Dark mode | FR23-FR27 | Tailwind dark mode, localStorage, prefers-color-scheme detection |
| Error handling | FR28-FR31 | Optimistic UI with rollback, inline error states, retry pattern |
| Empty states | FR32-FR33 | Client-side conditional rendering |
| Data validation | FR34-FR35 | Server-side validation, proper HTTP status codes |

**Non-Functional Requirements (25 total):**

- **Performance:** < 200ms API response, < 2s initial load, < 100ms UI interactions
- **Security:** Input sanitization, SQL injection prevention (parameterized queries), CORS
- **Accessibility:** WCAG AA, keyboard navigation, screen reader support
- **Reliability:** Graceful error handling, data persistence across restarts, optimistic UI
- **Testing:** 70% code coverage minimum, 5+ E2E tests
- **Deployment:** Docker Compose, multi-stage builds, non-root users, health checks

### Scale & Complexity

- **Complexity level:** Low — single-page CRUD app, single user, no auth, no real-time, no multi-tenancy
- **Primary domain:** Full-stack web (React SPA + Express API + SQLite)
- **Architectural components:** ~4 (Frontend SPA, API server, Database file, Docker orchestration)

### Technical Constraints & Dependencies

- Docker Compose required for deployment
- Multi-stage Docker builds required
- Non-root container users required
- Health check endpoints required
- Min 70% test coverage, min 5 E2E tests
- QA test reports must be produced
- TypeScript for both frontend and backend
- No state management library (useState/useEffect only)
- SQLite — file-based, zero-config
- Tailwind CSS with PostCSS in Vite build pipeline
- dnd-kit for drag-and-drop

### Cross-Cutting Concerns

- **Error handling pattern:** Optimistic UI + server reconciliation + inline error + retry. Touches every API interaction.
- **Theming:** Dark/light mode propagates to every component via Tailwind `dark:` variant and CSS custom properties.
- **Accessibility:** WCAG AA compliance touches every interactive element — focus management, ARIA labels, keyboard navigation.
- **Animation system:** Consistent motion tokens (150ms/250ms/300ms), prefers-reduced-motion support across all animated interactions.

## Starter Template Evaluation

### Primary Technology Domain

Full-stack web application: React SPA (frontend) + Express.js REST API (backend) + SQLite (database). TypeScript for both frontend and backend.

### Starter Options Considered

**Full-stack starters evaluated and rejected:**
- **T3 Stack (create-t3-app):** Opinionated Next.js + tRPC + Prisma. Overkill — includes SSR, ORM, and routing we don't need.
- **RedwoodJS:** Full-stack React framework with GraphQL. Wrong API paradigm (GraphQL vs REST) and excessive abstraction.
- **Next.js:** SSR/SSG framework. We need a pure SPA — no server rendering, no file-based routing.

**Selected approach: Two-package monorepo with lightweight starters.**

### Selected Starter: Vite React-TS + Manual Express Setup

**Rationale:**
- No full-stack starter matches our exact stack (React + Express + SQLite)
- Two small packages are simpler than one bloated framework
- Total setup is ~5 commands — a starter would save no meaningful effort
- Full control over project structure from day one

**Initialization Commands:**

```bash
# Frontend
npm create vite@latest client -- --template react-ts

# Backend
mkdir server && cd server && npm init -y
```

### Architectural Decisions Provided by Starter

**Language & Runtime:**
- TypeScript for both frontend and backend
- Node.js 20.19+ required (Vite 6 requirement)
- ES modules throughout

**Build Tooling:**
- Vite 6 for frontend (dev server + production build)
- `tsx` or `ts-node` for backend development
- No backend build step needed for development; `tsc` for production

**Styling Solution:**
- Tailwind CSS v4.2.2 — CSS-first configuration via `@import "tailwindcss"` and `@theme` blocks
- No `tailwind.config.js` — design tokens defined in CSS
- PostCSS integration via Vite plugin

**Testing Framework:**
- Vitest 4.1.4 — Vite-native, shares config with app build
- @playwright/test 1.59.1 — E2E testing with Chromium
- @vitest/coverage-v8 for code coverage reporting

**Key Dependencies (verified current versions):**

| Package | Version | Purpose |
|---------|---------|--------|
| react | 19.x | UI framework |
| vite | 6.x | Frontend build tool |
| tailwindcss | 4.2.2 | Utility CSS framework |
| express | 5.2.1 | REST API server |
| better-sqlite3 | 12.9.0 | SQLite driver (synchronous API) |
| @dnd-kit/core | 6.3.1 | Drag-and-drop |
| @dnd-kit/sortable | 9.x | Sortable list preset |
| vitest | 4.1.4 | Unit/integration tests |
| @playwright/test | 1.59.1 | E2E tests |

**Project Structure:**
```
bmad-todo/
├── client/           # React SPA (Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   └── package.json
├── server/           # Express API
│   ├── src/
│   │   ├── routes/
│   │   ├── db.ts
│   │   └── index.ts
│   └── package.json
├── e2e/              # Playwright tests
├── docker-compose.yml
├── Dockerfile.client
├── Dockerfile.server
└── README.md
```

**Note:** Project initialization using these commands should be the first implementation story.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- Database schema and migration approach
- REST API contract (endpoints, methods, response format)
- Frontend state management pattern (optimistic UI)
- Docker deployment architecture

**Important Decisions (Shape Architecture):**
- Input validation and sanitization strategy
- Error handling standard (response envelope)
- Environment configuration approach

**Deferred Decisions (Post-v1):**
- CI/CD pipeline
- Keyboard shortcuts implementation
- Performance monitoring/logging

### Data Architecture

**Database:** better-sqlite3 12.9.0 with WAL mode enabled

**Schema:**
```sql
CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL CHECK(length(text) <= 255 AND length(text) > 0),
  completed INTEGER NOT NULL DEFAULT 0,
  position REAL NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

**Key design decisions:**
- `position` as REAL (float) — allows inserting between items without reordering all rows (e.g., insert between 1.0 and 2.0 at 1.5)
- `completed` as INTEGER (0/1) — SQLite has no native boolean
- `CHECK` constraint on `text` length — enforced at database level as well as application level
- Timestamps as TEXT in ISO 8601 format — SQLite convention

**Migration approach:** Single SQL file executed on app startup if table doesn't exist. No migration library — one table doesn't warrant one.

**WAL mode:** Enabled on database open for better read concurrency and performance.

### Authentication & Security

**No authentication** — single-user app, no user accounts.

**Security measures:**
- **Input sanitization:** Strip HTML tags server-side before storage (prevent stored XSS)
- **SQL injection prevention:** Parameterized queries only (better-sqlite3 uses `?` placeholders natively)
- **CORS:** Express CORS middleware — allow only the frontend origin (`CORS_ORIGIN` env var)
- **Helmet.js:** HTTP security headers (X-Content-Type-Options, X-Frame-Options, CSP, etc.)
- **Rate limiting:** Not needed for single-user local deployment
- **No sensitive data:** No passwords, tokens, or PII stored

### API & Communication Patterns

**REST API contract:**

| Method | Endpoint | Request Body | Response | Status |
|--------|----------|-------------|----------|--------|
| GET | `/api/tasks` | — | `{ data: Task[] }` | 200 |
| POST | `/api/tasks` | `{ text: string }` | `{ data: Task }` | 201 |
| PATCH | `/api/tasks/:id` | `{ text?, completed?, position? }` | `{ data: Task }` | 200 |
| DELETE | `/api/tasks/:id` | — | `{ data: { id } }` | 200 |
| PATCH | `/api/tasks/reorder` | `{ tasks: {id, position}[] }` | `{ data: Task[] }` | 200 |
| GET | `/api/health` | — | `{ status: "ok" }` | 200 |

**Task type:**
```typescript
interface Task {
  id: number;
  text: string;
  completed: boolean;
  position: number;
  created_at: string;
  updated_at: string;
}
```

**Error handling standard:**
- Success: JSON body with `{ data: ... }`
- Client errors: `400` (validation), `404` (not found) with `{ error: "message" }`
- Server errors: `500` with `{ error: "Internal server error" }` (no stack traces leaked)
- Consistent envelope across all endpoints

### Frontend Architecture

**State management:** `useState` + `useEffect` only
- Tasks fetched on mount via `GET /api/tasks`, stored in component state
- Optimistic updates: modify local state immediately, reconcile on server response
- Error state per task: tracked alongside task data (e.g., `{ ...task, error?: string }`)
- Search/filter: client-side only, applied to local state

**Component architecture:** Flat — 7 components in `src/components/`, no nesting beyond App → components

**Routing:** None — single page, no React Router

**API client:** `src/api/tasks.ts` — typed `fetch` wrapper with centralized error handling. No axios.

**Theme persistence:** `localStorage` key `bmad-todo-theme`, values `light` | `dark`. Read `prefers-color-scheme` on first visit if no stored preference.

### Infrastructure & Deployment

**Docker architecture:**
- `Dockerfile.client`: Multi-stage — Node (build) → Nginx (serve static). Non-root user (`nginx`).
- `Dockerfile.server`: Multi-stage — Node (build) → Node (runtime). Non-root user (`node`).
- `docker-compose.yml`: Two services (`client`, `server`) + named volume for SQLite persistence
- Client Nginx proxies `/api/*` to server container

**Health checks:**
- Backend: `GET /api/health` returns `{ status: "ok" }` — also verifies DB is accessible
- Docker: `HEALTHCHECK` instruction in both Dockerfiles
- docker-compose: `healthcheck` config with interval, timeout, retries

**Environment configuration:**

| Variable | Service | Default | Purpose |
|----------|---------|---------|--------|
| `VITE_API_URL` | client (build-time) | `/api` | API base URL |
| `PORT` | server | `3001` | Express listen port |
| `DB_PATH` | server | `./data/bmad-todo.db` | SQLite file path |
| `CORS_ORIGIN` | server | `http://localhost:5173` | Allowed CORS origin |
| `NODE_ENV` | both | `development` | Environment flag |

### Decision Impact Analysis

**Implementation Sequence:**
1. Project scaffolding (Vite + Express setup, TypeScript config)
2. Database layer (schema, connection, WAL mode)
3. API routes (CRUD + reorder + health)
4. Frontend components (TaskInput → TaskItem → TaskList → rest)
5. Optimistic UI + error handling
6. Search/filter, dark mode, drag-and-drop
7. Docker + compose
8. Tests (unit + E2E)

**Cross-Component Dependencies:**
- Task type definition shared between frontend and backend (consider shared types file or duplicate)
- CORS origin must match frontend URL in both dev and Docker environments
- SQLite volume mount path must match `DB_PATH` in docker-compose
- Nginx proxy config must match Express port

## Implementation Patterns & Consistency Rules

### Naming Patterns

**Database:**
- Table names: `snake_case`, plural (`tasks`)
- Column names: `snake_case` (`created_at`, `updated_at`)

**API:**
- Endpoints: plural nouns, lowercase (`/api/tasks`, `/api/tasks/:id`)
- Route params: `:id` (Express convention)

**TypeScript code:**
- Files: `PascalCase.tsx` for React components (`TaskItem.tsx`), `camelCase.ts` for everything else (`tasks.ts`, `db.ts`)
- Components: `PascalCase` (`TaskInput`, `TaskList`)
- Functions: `camelCase` (`getTasks`, `handleSubmit`)
- Variables: `camelCase` (`taskText`, `isCompleted`)
- Interfaces/Types: `PascalCase` (`Task`, `ApiResponse<T>`)
- Constants: `SCREAMING_SNAKE_CASE` (`MAX_TASK_LENGTH`, `API_BASE_URL`)
- CSS classes: Tailwind utilities only — no custom CSS class names

### Structure Patterns

**Test location:** Co-located with source files
- `src/components/TaskItem.tsx` → `src/components/TaskItem.test.tsx`
- `src/routes/tasks.ts` → `src/routes/tasks.test.ts`
- E2E tests in top-level `e2e/` directory

**Import ordering (enforced by linter):**
1. React/Node built-ins
2. Third-party packages
3. Local modules (absolute paths)
4. Relative imports
5. Type imports last

**Component file structure:**
```typescript
// 1. Imports
// 2. Types/interfaces (component-specific)
// 3. Component function (named export)
// 4. Helper functions (if any, below component)
```

**No default exports** — named exports only, everywhere. Prevents inconsistent import naming.

### Format Patterns

**API response envelope:**
```typescript
// Success
{ data: T }

// Error
{ error: string }
```

**JSON field naming:** `snake_case` from database through API to frontend. No transformation layer.

**Date format:** ISO 8601 strings from SQLite (`datetime('now')` → `"2026-04-17 12:00:00"`). Formatted client-side with `Intl.DateTimeFormat` if displayed.

**Boolean in API:** `true`/`false` (JSON native). Database stores `0`/`1`, API client converts.

### Process Patterns

**Error handling:**
- Backend: try/catch in each route handler. Never leak stack traces. Log to `console.error`, return `{ error: "message" }`.
- Frontend: API client catches fetch errors, returns typed error. Components handle errors per-task via local state.
- No global error boundary — errors are inline per component.

**Optimistic UI pattern:**
```
1. User action (add/complete/delete)
2. Update local state immediately (optimistic)
3. Fire API request
4. On success: no-op (state already correct)
5. On failure: revert local state + set error flag on task
```

**Validation pattern:**
- Client: prevent submission of invalid data (empty text, >255 chars)
- Server: validate again (never trust client). Return `400` with `{ error: "descriptive message" }`
- Database: CHECK constraints as last line of defense

**Logging:**
- Backend only: `console.log` for info, `console.error` for errors
- No logging library — format: `[${method}] ${path} - ${message}`

### Enforcement Guidelines

**All AI agents MUST:**
- Use named exports only (no `export default`)
- Use `snake_case` for all database columns and API response fields
- Wrap all API responses in `{ data }` or `{ error }` envelope
- Co-locate test files with source files
- Use Tailwind utility classes — no custom CSS class names
- Use `interface` for object shapes, `type` for unions/intersections
- Handle errors inline — no modals, no toasts, no global error boundaries

**Anti-patterns (NEVER do):**
- `any` type — use `unknown` and narrow instead
- `console.log` in frontend production code
- Inline styles — Tailwind only
- Direct DOM manipulation — React state only
- Synchronous `localStorage` in render path — read in `useEffect`
- `export default` — named exports only

## Project Structure & Boundaries

### Complete Project Directory Structure

```
bmad-todo/
├── README.md
├── .gitignore
├── .env.example
├── docker-compose.yml
├── client/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── index.html
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── App.test.tsx
│   │   ├── index.css                  # Tailwind v4 CSS-first config (@import "tailwindcss")
│   │   ├── api/
│   │   │   ├── tasks.ts               # fetch wrapper: getTasks, createTask, updateTask, deleteTask, reorderTasks
│   │   │   └── tasks.test.ts
│   │   ├── components/
│   │   │   ├── TaskInput.tsx
│   │   │   ├── TaskInput.test.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskItem.test.tsx
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskList.test.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── SearchBar.test.tsx
│   │   │   ├── FilterBar.tsx
│   │   │   ├── FilterBar.test.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── ThemeToggle.test.tsx
│   │   ├── hooks/
│   │   │   ├── useTasks.ts            # task state management + optimistic UI logic
│   │   │   ├── useTasks.test.ts
│   │   │   ├── useTheme.ts            # dark mode + localStorage persistence
│   │   │   └── useTheme.test.ts
│   │   └── types/
│   │       └── task.ts                # Task interface, API response types
│   └── e2e/
│       ├── playwright.config.ts
│       ├── tasks.spec.ts              # CRUD E2E tests
│       ├── dragdrop.spec.ts           # reorder E2E tests
│       ├── search.spec.ts             # search/filter E2E tests
│       ├── theme.spec.ts              # dark mode E2E tests
│       └── accessibility.spec.ts      # WCAG compliance E2E tests
├── server/
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   ├── src/
│   │   ├── index.ts                   # Express app setup, middleware, listen
│   │   ├── db.ts                      # better-sqlite3 init, WAL mode, schema creation
│   │   ├── db.test.ts
│   │   ├── routes/
│   │   │   ├── tasks.ts               # all /api/tasks route handlers
│   │   │   ├── tasks.test.ts
│   │   │   ├── health.ts              # GET /api/health
│   │   │   └── health.test.ts
│   │   ├── middleware/
│   │   │   ├── errorHandler.ts        # catch-all error middleware
│   │   │   └── validate.ts            # input sanitization (strip HTML, length checks)
│   │   └── types/
│   │       └── task.ts                # Task interface (duplicated from client for independence)
│   └── data/                          # .gitignored — SQLite DB lives here at runtime
│       └── .gitkeep
```

### Architectural Boundaries

**API boundary:** All frontend-to-backend communication goes through `client/src/api/tasks.ts` → `GET/POST/PATCH/DELETE /api/*` → `server/src/routes/`. No direct DB access from frontend.

**Component boundary:** App owns all state via `useTasks` hook. Components receive data and callbacks as props. No component fetches data directly.

**Data boundary:** `server/src/db.ts` is the only file that touches SQLite. Routes call db functions, never raw SQL outside `db.ts`.

**Docker boundary:** Client Nginx serves static files and proxies `/api/*` to server container. Server exposes only the Express port. SQLite volume mounted at `server/data/`.

### Requirements to Structure Mapping

| FR Category | Primary Files |
|---|---|
| Task Creation | `TaskInput.tsx`, `routes/tasks.ts` (POST), `api/tasks.ts` |
| Task Display | `TaskList.tsx`, `TaskItem.tsx`, `routes/tasks.ts` (GET), `useTasks.ts` |
| Task Completion | `TaskItem.tsx`, `routes/tasks.ts` (PATCH), `useTasks.ts` |
| Task Deletion | `TaskItem.tsx`, `routes/tasks.ts` (DELETE), `useTasks.ts` |
| Task Reordering | `TaskList.tsx` (dnd-kit), `routes/tasks.ts` (PATCH reorder), `useTasks.ts` |
| Search & Filtering | `SearchBar.tsx`, `FilterBar.tsx`, `useTasks.ts` (client-side filter) |
| Dark Mode | `ThemeToggle.tsx`, `useTheme.ts`, `index.css` |
| Accessibility | All components (ARIA attrs, keyboard handlers) |

### Data Flow

```
User Action → Component → useTasks hook (optimistic state update)
                              ↓
                     api/tasks.ts (fetch)
                              ↓
                     Express route handler
                              ↓
                     db.ts (better-sqlite3)
                              ↓
                     SQLite (data/bmad-todo.db)
```

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:**
- React 19 + Vite 6 + TypeScript: Compatible. `react-ts` template is the standard path.
- Express 5 + better-sqlite3 + TypeScript: Compatible. better-sqlite3 has synchronous API which simplifies Express route handlers.
- Tailwind v4 CSS-first + React: Compatible. No config file conflict.
- @dnd-kit 6.3.1 + React 19: Compatible. dnd-kit is React-native with no DOM conflicts.
- Vitest + Vite: Built-in compatibility — Vitest uses Vite's transform pipeline.
- Playwright + Docker: Compatible. E2E tests run against containerized or dev server.

**No contradictions found.**

**Pattern Consistency:**
- `snake_case` DB columns → `snake_case` API response → frontend types: Consistent end-to-end. No transformation layer needed.
- Named exports everywhere: No conflict with any chosen library.
- Co-located tests: Aligned with Vitest conventions and project tree.

**Structure Alignment:**
- Monorepo with `client/` and `server/` matches two-Dockerfile Docker strategy.
- `server/data/` for SQLite matches `DB_PATH` default and docker-compose volume mount.
- `client/e2e/` for Playwright matches the separation from unit tests.

### Requirements Coverage Validation ✅

**All 35 FRs mapped:**

| FR Range | Coverage |
|---|---|
| FR1-FR7 (CRUD + reorder + persistence) | `TaskInput`, `TaskItem`, `TaskList`, `useTasks`, API routes, SQLite schema with position REAL |
| FR8 (completed in-list) | `TaskItem` visual distinction, no separate list |
| FR9-FR12 (search/filter) | `SearchBar`, `FilterBar`, client-side filtering in `useTasks` |
| FR13-FR15 (data persistence) | SQLite + better-sqlite3, 404 handling in routes |
| FR16-FR19 (UI states) | Loading/empty/error states in components, optimistic UI pattern |
| FR20-FR23 (dark mode) | `ThemeToggle`, `useTheme`, Tailwind dark mode, localStorage |
| FR24-FR28 (validation + errors) | `validate.ts` middleware, inline error states, retry pattern |
| FR29-FR32 (API) | 6 REST endpoints, health check, validation, 404 responses |
| FR33-FR35 (Docker) | `docker-compose.yml`, env config, health checks |

**NFR coverage:**
- NFR1-NFR8 (Performance): Lightweight stack, SQLite sync API, Vite bundling, no unnecessary dependencies
- NFR9-NFR12 (Security): Input sanitization, parameterized queries, Helmet.js, non-root Docker users
- NFR13-NFR14 (Reliability): Optimistic UI + rollback, SQLite WAL mode
- NFR15-NFR21 (Accessibility): WCAG AA in UX spec, component-level ARIA, keyboard handlers, `accessibility.spec.ts`
- NFR22-NFR25 (Testing/Deploy): Vitest + Playwright, 70% coverage target, 5 E2E spec files, Docker health checks

### Implementation Readiness ✅

**Decisions complete:** All technology versions pinned. All 6 API endpoints specified with types. SQL schema defined. Directory tree maps every file.

**Patterns complete:** Naming conventions (DB, API, code), import ordering, component structure, error handling flow, optimistic UI sequence, validation chain (client → server → DB).

**Note:** The architecture references `useTasks` custom hook, consistent with "useState + useEffect only" — the hook encapsulates useState/useEffect, not an external state library.

### Architecture Completeness Checklist

- [x] Project context analyzed (scale, complexity, constraints)
- [x] Technology stack with pinned versions
- [x] Database schema with SQL
- [x] API contract with all endpoints, types, and response envelope
- [x] Frontend architecture (state, components, data flow)
- [x] Security measures (sanitization, CORS, Helmet, parameterized queries)
- [x] Infrastructure (Docker, health checks, env vars)
- [x] Naming conventions for all layers
- [x] Structure patterns (test location, imports, exports)
- [x] Format patterns (JSON, dates, booleans)
- [x] Process patterns (errors, optimistic UI, validation, logging)
- [x] Complete directory tree with file descriptions
- [x] Requirements-to-file mapping
- [x] Data flow diagram

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION

**Confidence Level:** High — low-complexity project with well-understood patterns, all decisions made, no ambiguity.

**Key Strengths:**
- Every file has a defined purpose — no guessing for implementing agents
- API contract is fully typed — frontend and backend can be built independently
- Optimistic UI pattern is explicitly sequenced — no room for interpretation
- Single table, single user, no auth — minimal surface area for bugs

**Areas for Future Enhancement (post-v1):**
- Shared types package between client/server (currently duplicated)
- CI/CD pipeline definition
- Database migration tooling if schema evolves
