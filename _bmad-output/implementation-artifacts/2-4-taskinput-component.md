# Story 2.4: `TaskInput` Component

Status: complete

## Story

As a user,
I want a text input that auto-focuses on load and creates a task when I press Enter,
So that I can capture tasks instantly without clicking or navigating.

---

## Acceptance Criteria

**AC1 — Auto-focus**
**Given** the app loads
**When** the page renders
**Then** `TaskInput` has focus automatically

**AC2 — Placeholder**
**And** placeholder text is "Add a task..."

**AC3 — Enter to submit**
**Given** I type text and press Enter
**When** the input is non-empty after trimming
**Then** `addTask(text)` is called, input clears, and retains focus

**AC4 — Empty Enter is a no-op**
**Given** the input is empty or whitespace-only and I press Enter
**Then** nothing happens — no task created, no error

**AC5 — Char counter at 200+**
**Given** I type more than 200 characters
**Then** a counter appears showing remaining characters (e.g., "48 remaining")

**AC6 — Counter turns error color at 255**
**Given** I type 255 characters
**Then** input stops accepting further characters and counter color is `text-error`

**AC7 — Accessibility**
**And** the input has `aria-label="Add a new task"`
**And** a visible focus ring (2px accent, 2px offset) appears when focused

---

## Tasks

- [ ] Create `client/src/components/TaskInput.tsx` (named export)
- [ ] Auto-focus via `useRef` + `useEffect`
- [ ] Handle Enter key, trim check, call `addTask`, clear + re-focus
- [ ] Character counter: show when `length > 200`, turn error color at 255
- [ ] `maxLength={255}` on the input
- [ ] ARIA: `aria-label="Add a new task"`
- [ ] Create `client/src/components/TaskInput.test.tsx`

---

## Dev Notes

### Named export only
```typescript
export const TaskInput = ({ addTask }: TaskInputProps) => { ... }
```

### Props
```typescript
interface TaskInputProps {
  addTask: (text: string) => void
}
```

### Auto-focus pattern
```typescript
const inputRef = useRef<HTMLInputElement>(null)
useEffect(() => { inputRef.current?.focus() }, [])
```

### Key handler
```typescript
const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key !== 'Enter') return
  const trimmed = value.trim()
  if (!trimmed) return
  addTask(trimmed)
  setValue('')
  inputRef.current?.focus()
}
```

### Character counter
- Show only when `value.length > 200`
- `remaining = 255 - value.length`
- Color: `text-(--color-text-secondary)` when < 255, `text-(--color-error)` at 255

### Tailwind v4 CSS variable syntax
In Tailwind v4 use `text-(--color-xxx)` or `bg-(--color-xxx)` to reference CSS custom properties:
```tsx
<span className={value.length >= 255 ? 'text-(--color-error)' : 'text-(--color-text-secondary)'}>
  {255 - value.length} remaining
</span>
```

### Test setup — @testing-library/react
Tests use `render`, `screen`, `fireEvent` / `userEvent`:
```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskInput } from './TaskInput'
```

### File Location
```
client/src/components/TaskInput.tsx       ← create
client/src/components/TaskInput.test.tsx  ← create
```

### Previous Story Context (2.3)
- `useTasks` hook provides `addTask(text: string)`
- `TaskWithError` in `types/task.ts`
- Vitest + happy-dom + @testing-library/react all installed
- Tailwind v4 design tokens in `index.css`
