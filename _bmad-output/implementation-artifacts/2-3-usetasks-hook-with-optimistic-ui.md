# Story 2.3: `useTasks` Hook with Optimistic UI

Status: complete

## Story

As a developer,
I want a `useTasks` custom hook that manages all task state with optimistic updates,
So that the UI responds instantly to user actions and recovers cleanly on failure.

---

## Acceptance Criteria

**AC1 — Initial load**
**Given** `useTasks` is used in a component
**When** it mounts
**Then** `getTasks()` is called, `isLoading` is `true` during fetch, `false` when complete, and `tasks` is populated

**AC2 — addTask optimistic**
**When** `addTask(text)` is called
**Then** an optimistic task is added to local state immediately
**And** `createTask(text)` is called in the background
**And** on success, the optimistic task is replaced with the server-confirmed task
**And** on failure, the optimistic task is removed and `error` is set on it

**AC3 — toggleTask optimistic**
**When** `toggleTask(id)` is called
**Then** the task's `completed` state flips immediately
**And** on failure, `completed` reverts and `error` is set on the task

**AC4 — deleteTask optimistic**
**When** `deleteTask(id)` is called
**Then** the task is removed immediately
**And** on failure, the task reappears with `error` set

**AC5 — reorderTasks**
**When** `reorderTasks(tasks)` is called
**Then** it calls `reorderTasks` from the API and updates state with server response

**AC6 — Named export**
**And** `hooks/useTasks.ts` has a named export `useTasks`
**And** returns `{ tasks, isLoading, addTask, toggleTask, deleteTask, reorderTasks }`

**AC7 — Unit tests**
**And** `hooks/useTasks.test.ts` covers each operation's optimistic update and rollback

---

## Tasks

- [ ] Add `TaskWithError` type to `client/src/types/task.ts`
- [ ] Create `client/src/hooks/useTasks.ts` with `useTasks` named export
- [ ] Create `client/src/hooks/useTasks.test.ts`

---

## Dev Notes

### TaskWithError type
Add to `types/task.ts`:
```typescript
export interface TaskWithError extends Task {
  error?: string
  _optimisticId?: string   // temporary ID for optimistic tasks before server confirms
}
```

### useTasks hook structure
```typescript
// useState + useEffect only — no external state library
export const useTasks = () => {
  const [tasks, setTasks] = useState<TaskWithError[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getTasks()
      .then((data) => setTasks(data))
      .finally(() => setIsLoading(false))
  }, [])

  const addTask = (text: string) => { ... }
  const toggleTask = (id: number) => { ... }
  const deleteTask = (id: number) => { ... }
  const reorderTasks = (ordered: { id: number; position: number }[]) => { ... }

  return { tasks, isLoading, addTask, toggleTask, deleteTask, reorderTasks }
}
```

### Optimistic addTask pattern
```typescript
const addTask = (text: string) => {
  const optimisticId = `opt-${Date.now()}`
  const optimistic: TaskWithError = {
    id: -1,  // placeholder — never sent to server
    _optimisticId: optimisticId,
    text,
    completed: false,
    position: tasks.length + 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  setTasks((prev) => [...prev, optimistic])

  createTask(text)
    .then((confirmed) => {
      setTasks((prev) =>
        prev.map((t) => (t._optimisticId === optimisticId ? { ...confirmed } : t)),
      )
    })
    .catch(() => {
      setTasks((prev) =>
        prev.map((t) =>
          t._optimisticId === optimisticId
            ? { ...t, error: 'Failed to save task. Tap to retry.' }
            : t,
        ),
      )
    })
}
```

### Optimistic toggleTask pattern
```typescript
const toggleTask = (id: number) => {
  setTasks((prev) =>
    prev.map((t) => (t.id === id ? { ...t, completed: !t.completed, error: undefined } : t)),
  )
  const task = tasks.find((t) => t.id === id)
  if (!task) return
  updateTask(id, { completed: !task.completed }).catch(() => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: task.completed, error: 'Failed to update task.' } : t,
      ),
    )
  })
}
```

### Optimistic deleteTask pattern
```typescript
const deleteTask = (id: number) => {
  const snapshot = tasks.find((t) => t.id === id)
  setTasks((prev) => prev.filter((t) => t.id !== id))
  apiDeleteTask(id).catch(() => {
    if (snapshot) {
      setTasks((prev) => [...prev, { ...snapshot, error: 'Failed to delete task.' }])
    }
  })
}
```

### Testing with @testing-library/react
Tests render the hook in a component via `renderHook` from `@testing-library/react`. Mock all api imports with `vi.mock`.

Install: `npm install --save-dev @testing-library/react @testing-library/user-event`

```typescript
import { renderHook, act } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import { useTasks } from './useTasks'
import * as api from '../api/tasks'

vi.mock('../api/tasks')
```

### Naming collision
`deleteTask` in `useTasks.ts` shadows the import from `api/tasks.ts`. Import it as `apiDeleteTask`:
```typescript
import { deleteTask as apiDeleteTask, ... } from '../api/tasks'
```

### File Locations
```
client/src/types/task.ts           ← update: add TaskWithError
client/src/hooks/useTasks.ts       ← create
client/src/hooks/useTasks.test.ts  ← create
```

### Previous Story Context (2.2)
- `client/src/api/tasks.ts` — all 5 API functions as named exports
- `client/src/types/task.ts` — `Task` interface exists
- Vitest + happy-dom configured in `vite.config.ts`
- `@testing-library/react` not yet installed
