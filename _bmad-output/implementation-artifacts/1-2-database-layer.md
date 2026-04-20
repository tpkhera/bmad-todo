# Story 1.2: Database Layer

Status: complete

## Story

As a developer,
I want the SQLite database initialized with the tasks schema and WAL mode on server startup,
So that task data can be persisted reliably.

---

## Acceptance Criteria

**AC1 — DB file created on first start**
**Given** the server starts with no existing database file
**When** `server/src/db.ts` is imported
**Then** a SQLite database file is created at the path specified by `DB_PATH` env var

**AC2 — WAL mode enabled**
**And** `PRAGMA journal_mode=WAL` is set immediately after opening the connection

**AC3 — Tasks table created**
**And** the `tasks` table is created with exactly this schema (if it doesn't exist):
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

**AC4 — Idempotent**
**And** running the server a second time does not error — `IF NOT EXISTS` is respected

**AC5 — Exported instance**
**And** `server/src/db.ts` exports the database instance as a named export for use by route handlers

**AC6 — Unit test**
**And** `server/src/db.test.ts` verifies the schema is created correctly (tables exist, correct columns)

---

## Tasks

### Task Group 1: Create `db.ts`
- [ ] Create `server/src/db.ts` with better-sqlite3 connection
- [ ] Read `DB_PATH` from `process.env['DB_PATH']` (bracket notation for strict TS) defaulting to `'data/bmad-todo.db'`
- [ ] Enable WAL mode with `db.pragma('journal_mode = WAL')`
- [ ] Run `CREATE TABLE IF NOT EXISTS tasks (...)` with exact schema
- [ ] Export `db` as named export: `export { db }`

### Task Group 2: Wire db into server startup
- [ ] Update `server/src/index.ts` to import `db` from `./db.ts` so the connection is initialized on startup
- [ ] Confirm import triggers side effects (schema creation)

### Task Group 3: Unit test
- [ ] Create `server/src/db.test.ts` using Vitest
- [ ] Use an in-memory or temp-file DB for isolation (not DB_PATH)
- [ ] Verify `tasks` table exists after import
- [ ] Verify all 6 columns are present with correct types
- [ ] Run `npm test` in server/ and confirm it passes

---

## Dev Notes

### Critical Architecture Guardrails
- **Named exports only** — `export { db }` NOT `export default db`
- **Bracket notation** — `process.env['DB_PATH']` (TypeScript strict requires this, no dot notation)
- **No migration library** — single SQL file on startup is the correct pattern (explicitly in architecture)
- **WAL pragma** — use `db.pragma('journal_mode = WAL')` (better-sqlite3 synchronous pragma API)
- **`completed` is INTEGER 0/1** — SQLite has no boolean. When reading rows, cast to boolean in route handlers (Story 1.3), not here
- **No transformation layer** — `db.ts` returns raw row objects; type casting happens at the API layer

### better-sqlite3 12.9.0 API Patterns
```typescript
import Database from 'better-sqlite3'

const db = new Database(dbPath)           // opens or creates file
db.pragma('journal_mode = WAL')           // synchronous — no await
db.exec(`CREATE TABLE IF NOT EXISTS ...`) // multi-statement DDL
db.prepare('SELECT * FROM tasks').all()   // prepared statements for DML
```

### File Location
```
server/src/db.ts          ← create this
server/src/db.test.ts     ← create this
server/src/index.ts       ← update: add import of db
```

### Environment
- `DB_PATH` — path to SQLite file, relative to `server/` working directory
- Default: `'data/bmad-todo.db'`
- `server/data/` directory already exists with `.gitkeep` (created in Story 1.1)

### Testing Pattern for db.test.ts
Use a temp file or in-memory approach so tests don't write to `server/data/`:
```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import Database from 'better-sqlite3'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { unlinkSync } from 'node:fs'

// Create isolated DB for test
const testDbPath = join(tmpdir(), `test-${Date.now()}.db`)
// ... open, run schema, verify columns
```

Alternatively, open an `:memory:` database directly in the test and run the same DDL that `db.ts` runs, then verify table structure.

### Vitest config
Server uses `"type": "module"` in package.json. Vitest should work out of the box via `npx vitest run`. If a `vitest.config.ts` is needed, keep it minimal — don't add one unless `npm test` fails without it.

### What NOT to do
- Do NOT create a migrations system or separate SQL file
- Do NOT use async/await — better-sqlite3 is fully synchronous
- Do NOT export default — always named exports
- Do NOT hardcode a path — always read from `process.env['DB_PATH']`
- Do NOT add a `Task` TypeScript interface here — that belongs in `server/src/types/` (Story 1.3)

---

## Previous Story Context (1.1)

Story 1.1 created:
- `server/` package with Express 5.2.1, better-sqlite3 12.9.0, tsx, TypeScript strict
- `server/src/index.ts` — minimal Express app (already has `/api/health` route)
- `server/src/routes/`, `server/src/middleware/`, `server/src/types/` directories
- `server/data/.gitkeep` — data directory exists
- `server/package.json` with `"type": "module"` and `tsx watch src/index.ts` dev script
- `server/tsconfig.json` with `"module": "NodeNext"`, `"moduleResolution": "NodeNext"`, `"strict": true`
