# Story 1.3: Task CRUD API

Status: complete

## Story

As a developer,
I want all task CRUD endpoints implemented with proper validation and response envelopes,
So that the frontend can create, read, update, and delete tasks via HTTP.

---

## Acceptance Criteria

**AC1 — GET /api/tasks**
**Given** the server is running with a valid database
**When** `GET /api/tasks` is called
**Then** it returns `200` with `{ data: Task[] }` — all tasks ordered by `position ASC`

**AC2 — POST /api/tasks**
**When** `POST /api/tasks` is called with `{ "text": "Buy milk" }`
**Then** it returns `201` with `{ data: Task }` — the created task with `id`, `text`, `completed: false`, `position`, `created_at`, `updated_at`
**And** `position` is set to `(max_existing_position + 1)` or `1.0` if the list is empty

**AC3 — PATCH /api/tasks/:id**
**When** `PATCH /api/tasks/:id` is called with `{ "completed": true }`
**Then** it returns `200` with `{ data: Task }` — the updated task with `updated_at` refreshed to `datetime('now')`

**AC4 — DELETE /api/tasks/:id**
**When** `DELETE /api/tasks/:id` is called
**Then** it returns `200` with `{ data: { id: number } }`

**AC5 — PATCH /api/tasks/reorder**
**When** `PATCH /api/tasks/reorder` is called with `{ "tasks": [{ "id": 1, "position": 1.5 }] }`
**Then** it returns `200` with `{ data: Task[] }` — all tasks with updated positions, ordered by `position ASC`

**AC6 — Parameterized queries**
**And** all SQL uses parameterized queries (no string concatenation)

**AC7 — Route tests**
**And** `server/src/routes/tasks.test.ts` covers the happy path for each endpoint

---

## Tasks

### Task Group 1: Task TypeScript type
- [ ] Create `server/src/types/task.ts` with `Task` interface (named export)
- [ ] `completed` is `boolean` in the TypeScript type — cast from DB `0/1` in route handlers

### Task Group 2: tasks router
- [ ] Create `server/src/routes/tasks.ts` — Express Router with all 5 endpoints
- [ ] Implement GET /api/tasks — query all, ordered by position ASC
- [ ] Implement POST /api/tasks — calculate next position, insert, return created row
- [ ] Implement PATCH /api/tasks/reorder — batch update positions (must be defined BEFORE /:id)
- [ ] Implement PATCH /api/tasks/:id — update text/completed/position, refresh updated_at
- [ ] Implement DELETE /api/tasks/:id — delete by id, return `{ id }`
- [ ] Cast `completed` INTEGER → boolean on every row returned

### Task Group 3: Wire router into index.ts
- [ ] Mount tasks router at `/api` in `server/src/index.ts`

### Task Group 4: Route tests
- [ ] Create `server/src/routes/tasks.test.ts` using Vitest
- [ ] Use in-memory SQLite (not the real DB_PATH file) for test isolation
- [ ] Test happy path for all 5 endpoints

---

## Dev Notes

### Critical Architecture Guardrails
- **Named exports only** — `export { router }` not `export default router`
- **`completed` type casting** — DB stores `0/1` INTEGER; TypeScript `Task` interface uses `boolean`. Cast `completed: row.completed === 1` on every SELECT result
- **Parameterized queries** — always use `?` placeholders with better-sqlite3, never string interpolation
- **Response envelope** — all responses are `{ data: ... }` (success) — errors handled in Story 1.4
- **PATCH /api/tasks/reorder MUST be registered before PATCH /api/tasks/:id** — otherwise Express matches "reorder" as an `:id` param
- **`updated_at` refresh** — use `datetime('now')` in the UPDATE SQL, not JS Date
- **No async** — better-sqlite3 is synchronous; no async/await in route handlers

### Task TypeScript Interface
```typescript
// server/src/types/task.ts
export interface Task {
  id: number
  text: string
  completed: boolean
  position: number
  created_at: string
  updated_at: string
}
```

### Row type from DB (before casting)
```typescript
// Internal — DB rows have completed as 0|1
interface TaskRow {
  id: number
  text: string
  completed: number   // 0 or 1
  position: number
  created_at: string
  updated_at: string
}
```

### Position calculation for POST
```typescript
const maxRow = db.prepare('SELECT MAX(position) as max_pos FROM tasks').get() as { max_pos: number | null }
const position = (maxRow.max_pos ?? 0) + 1
```

### Express 5 async error handling
Express 5 automatically catches errors thrown in async handlers — but since better-sqlite3 is synchronous, no try/catch is needed for DB operations in this story. Error handling middleware (404/500) is Story 1.4.

### File Locations
```
server/src/types/task.ts          ← create
server/src/routes/tasks.ts        ← create
server/src/routes/tasks.test.ts   ← create
server/src/index.ts               ← update: mount router
```

### Router mounting in index.ts
```typescript
import { router as tasksRouter } from './routes/tasks.js'
app.use('/api', tasksRouter)
```

### Test isolation pattern
In `tasks.test.ts`, create an in-memory better-sqlite3 DB, run the schema DDL (same as in `db.ts`), and inject it into the router — or test via a test Express app that uses its own in-memory DB. The simplest approach is to pass the db instance to a router factory function:
```typescript
// routes/tasks.ts — export a factory
export const createTasksRouter = (db: Database) => {
  const router = Router()
  // ... attach routes using the provided db
  return router
}
```
This makes the router testable without module-level state.

### Reorder endpoint — batch update pattern
```typescript
// Use a transaction for atomicity
const updatePos = db.prepare('UPDATE tasks SET position = ? WHERE id = ?')
const reorderAll = db.transaction((tasks: { id: number; position: number }[]) => {
  for (const t of tasks) {
    updatePos.run(t.position, t.id)
  }
})
reorderAll(tasks)
```

---

## Previous Story Context (1.2)

Story 1.2 created:
- `server/src/db.ts` — exports `db` (named export), better-sqlite3 Database instance, WAL mode on, tasks table created
- `server/src/db.test.ts` — 9 passing Vitest tests, all green
- `server/data/` directory exists and will hold the real DB file
- `server/src/index.ts` — imports `./db.js` to trigger initialization; has `/api/health` route
- TypeScript strict, `"module": "NodeNext"`, `"moduleResolution": "NodeNext"`
- All imports in .ts files must use `.js` extension (NodeNext resolution)
