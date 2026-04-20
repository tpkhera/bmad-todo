# Story 2.2: Task API Client

Status: complete

## Story

As a developer,
I want a typed fetch wrapper in `client/src/api/tasks.ts` that abstracts all task API calls,
So that components never call `fetch` directly and errors are handled consistently.

---

## Acceptance Criteria

**AC1 — Base URL from env**
**Given** `client/src/api/tasks.ts` is imported
**When** any exported function is called
**Then** it uses `import.meta.env['VITE_API_URL']` as the base URL (falls back to `''` for Vite proxy)

**AC2 — Typed return values**
**And** success returns the typed value `T`, failure throws an `ApiError` with a message

**AC3 — Named exports**
**And** the following functions are exported (named exports):
- `getTasks()` → `Promise<Task[]>`
- `createTask(text: string)` → `Promise<Task>`
- `updateTask(id: number, patch: Partial<Pick<Task, 'text' | 'completed' | 'position'>>)` → `Promise<Task>`
- `deleteTask(id: number)` → `Promise<{ id: number }>`
- `reorderTasks(tasks: { id: number; position: number }[])` → `Promise<Task[]>`

**AC4 — Task type**
**And** the `Task` interface is defined in `client/src/types/task.ts` with fields: `id`, `text`, `completed`, `position`, `created_at`, `updated_at`

**AC5 — Unit tests**
**And** `client/src/api/tasks.test.ts` mocks `fetch` and verifies each function handles success and error responses

---

## Tasks

- [ ] Create `client/src/types/task.ts` — `Task` interface (named export)
- [ ] Create `client/src/api/tasks.ts` — fetch wrapper + all 5 functions (named exports)
- [ ] Create `client/src/api/tasks.test.ts` — Vitest tests mocking global fetch

---

## Dev Notes

### Named exports only
```typescript
export interface Task { ... }          // types/task.ts
export const getTasks = ...            // api/tasks.ts
export class ApiError extends Error { ... }
```

### Base URL pattern
```typescript
const BASE = import.meta.env['VITE_API_URL'] ?? ''
```
- In dev: `''` means relative URL → Vite proxy forwards `/api/*` to `http://localhost:3001`
- In production: set `VITE_API_URL` to the backend origin

### Response envelope
Server always responds `{ data: T }` on success. The fetch helper should unwrap it:
```typescript
const apiFetch = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as { error?: string }
    throw new ApiError(body.error ?? `HTTP ${res.status}`, res.status)
  }
  const body = await res.json() as { data: T }
  return body.data
}
```

### ApiError class
```typescript
export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message)
    this.name = 'ApiError'
  }
}
```

### Vitest config for client
Client uses Vite — Vitest is already a peer dep. Need a `vitest.config.ts` or inline config in `vite.config.ts`. Simplest: add `test` block to existing `vite.config.ts`:
```typescript
test: {
  environment: 'happy-dom',
  globals: true,
}
```
Install `happy-dom`: `npm install --save-dev happy-dom`

### Test pattern — mock fetch
```typescript
import { vi, describe, it, expect, beforeEach } from 'vitest'
// globalThis.fetch is replaced by vi.fn()
const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

beforeEach(() => mockFetch.mockReset())

it('getTasks returns Task[]', async () => {
  mockFetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ data: [{ id: 1, text: 'Buy milk', completed: false, position: 1, created_at: '...', updated_at: '...' }] }),
  })
  const tasks = await getTasks()
  expect(tasks).toHaveLength(1)
  expect(tasks[0].text).toBe('Buy milk')
})
```

### Package scripts
Add to `client/package.json` scripts:
```json
"test": "vitest run --coverage"
```
And install `@vitest/coverage-v8` and `happy-dom`.

### File Locations
```
client/src/types/task.ts        ← create
client/src/api/tasks.ts         ← create
client/src/api/tasks.test.ts    ← create
client/vite.config.ts           ← update: add test block
client/package.json             ← update: add test script + dev deps
```

### Previous Story Context (2.1)
- `client/src/index.css` has full Tailwind v4 design system
- `client/src/App.tsx` is a minimal named-export shell
- `client/src/api/`, `client/src/types/`, `client/src/hooks/` directories exist (empty)
- No `vitest` or test setup in client yet
