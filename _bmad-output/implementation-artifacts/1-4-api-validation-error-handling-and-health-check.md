# Story 1.4: API Validation, Error Handling & Health Check

Status: complete

## Story

As a developer,
I want robust request validation, consistent error responses, security middleware, and a health check endpoint,
So that the API is production-ready and safe.

---

## Acceptance Criteria

**AC1 — Empty text → 400**
**Given** `POST /api/tasks` is called with `{ "text": "" }`
**When** the request hits the validation middleware
**Then** it returns `400` with `{ "error": "Task text is required" }`

**AC2 — Text too long → 400**
**Given** `POST /api/tasks` is called with text longer than 255 characters
**Then** it returns `400` with `{ "error": "Task text must not exceed 255 characters" }`

**AC3 — Non-existent task → 404**
**Given** `PATCH /api/tasks/999` is called for a non-existent task
**Then** it returns `404` with `{ "error": "Task not found" }`

**AC4 — Unhandled error → 500**
**Given** any route handler throws an unhandled error
**When** `errorHandler.ts` catch-all middleware catches it
**Then** it returns `500` with `{ "error": "Internal server error" }` — no stack trace exposed

**AC5 — Health check**
**Given** the server is running
**When** `GET /api/health` is called
**Then** it returns `200` with `{ "status": "ok" }`

**AC6 — Security middleware**
**And** Helmet.js is configured as middleware on the Express app
**And** CORS is configured to allow only the origin specified by `CORS_ORIGIN` env var

**AC7 — XSS sanitization**
**And** input text is sanitized to strip HTML tags before storage
**And** `server/src/middleware/validate.ts` contains all input sanitization and validation logic

---

## Tasks

### Task Group 1: validate.ts middleware
- [ ] Create `server/src/middleware/validate.ts`
- [ ] Strip HTML tags from `text` (use regex, no external lib needed)
- [ ] Return `400 { error: "Task text is required" }` if text empty or missing
- [ ] Return `400 { error: "Task text must not exceed 255 characters" }` if text > 255

### Task Group 2: errorHandler.ts middleware
- [ ] Create `server/src/middleware/errorHandler.ts`
- [ ] Express 5 error middleware signature: `(err, req, res, next)`
- [ ] Return `500 { error: "Internal server error" }` — no err.message or stack exposed

### Task Group 3: Update tasks router for 404s
- [ ] In `PATCH /api/tasks/:id` — if no row found after update, return `404 { error: "Task not found" }`
- [ ] Apply `validateTask` middleware to `POST /api/tasks`

### Task Group 4: Wire everything into index.ts
- [ ] Add `helmet()` before all routes
- [ ] Add `cors({ origin: process.env['CORS_ORIGIN'] ?? 'http://localhost:5173' })` before routes
- [ ] Mount `validateTask` on POST /api/tasks (via router or directly)
- [ ] Mount `errorHandler` as last middleware (after all routes)

### Task Group 5: Tests
- [ ] Add validation tests to `routes/tasks.test.ts` (empty text, long text, 404 on missing)
- [ ] Add errorHandler test to verify 500 response shape

---

## Dev Notes

### Critical Architecture Guardrails
- **Named exports** — `export { validateTask }`, `export { errorHandler }`
- **No external sanitization library** — strip HTML tags with a simple regex: `text.replace(/<[^>]*>/g, '')`
- **Error middleware MUST have 4 params** — Express identifies error middleware by arity; if you omit `next`, it won't be called as error handler. Signature: `(err: unknown, req: Request, res: Response, next: NextFunction)`
- **Helmet + CORS before routes** — security headers applied to every response
- **CORS_ORIGIN** — read from `process.env['CORS_ORIGIN']` (bracket notation for strict TS)

### validate.ts pattern
```typescript
import type { Request, Response, NextFunction } from 'express'

export const validateTask = (req: Request, res: Response, next: NextFunction): void => {
  const rawText = (req.body as { text?: unknown }).text
  if (typeof rawText !== 'string' || rawText.trim() === '') {
    res.status(400).json({ error: 'Task text is required' })
    return
  }
  const sanitized = rawText.replace(/<[^>]*>/g, '').trim()
  if (sanitized.length > 255) {
    res.status(400).json({ error: 'Task text must not exceed 255 characters' })
    return
  }
  // Overwrite body.text with sanitized value
  ;(req.body as { text: string }).text = sanitized
  next()
}
```

### errorHandler.ts pattern
```typescript
import type { Request, Response, NextFunction } from 'express'

export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
  console.error(err) // log to server stderr, not exposed to client
  res.status(500).json({ error: 'Internal server error' })
}
```

### 404 check in PATCH /:id
After the UPDATE, check if the row exists before returning:
```typescript
const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as TaskRow | undefined
if (!updated) {
  res.status(404).json({ error: 'Task not found' })
  return
}
```

### File Locations
```
server/src/middleware/validate.ts      ← create
server/src/middleware/errorHandler.ts  ← create
server/src/routes/tasks.ts             ← update: add 404 check, apply validateTask
server/src/index.ts                    ← update: helmet, cors, errorHandler
```

---

## Previous Story Context (1.3)

Story 1.3 created:
- `server/src/routes/tasks.ts` — `createTasksRouter(db)` factory with 5 endpoints, no validation yet
- `server/src/types/task.ts` — `Task`, `TaskRow`, `toTask()` 
- `server/src/routes/tasks.test.ts` — 8 passing tests using supertest + in-memory DB
- PATCH /:id currently does NOT check if task exists (returns null row silently)
- POST /api/tasks currently does NOT validate text input
- 17/17 tests passing total
