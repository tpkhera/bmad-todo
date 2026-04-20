---
storyId: '2-5'
title: 'TaskItem and TaskList Components'
status: complete
epic: 'Epic 2 - Core Frontend'
---

# Story 2.5: `TaskItem` and `TaskList` Components

As a user,
I want to see my tasks in a list where I can complete and delete each one,
So that I can manage my task backlog visually.

## Acceptance Criteria

- `TaskList` renders `<ul role="list" aria-label="Task list">` with one `TaskItem` per task
- Active task shows full-opacity text with an unchecked circular checkbox
- Clicking the checkbox calls `toggleTask(id)`; completed state: checkbox filled `bg-(--color-success)`, text gets `line-through` + reduced opacity
- Delete button (×) fades in on hover (`opacity-0 group-hover:opacity-100`)
- Clicking delete calls `deleteTask(id)`
- `ErrorBadge` is visible inline within `TaskItem` when `task.error` is set
- `TaskItem` has `role="listitem"`, checkbox has `aria-checked`, delete has `aria-label="Delete task"`
- All interactive elements have a minimum 44px touch target

## Components

- `client/src/components/ErrorBadge.tsx` — inline error display, `role="alert"`
- `client/src/components/TaskItem.tsx` — single task row
- `client/src/components/TaskList.tsx` — task list container

## Tests

- `client/src/components/ErrorBadge.test.tsx`
- `client/src/components/TaskItem.test.tsx`
- `client/src/components/TaskList.test.tsx`

## Technical Notes

- Named exports only
- Tailwind v4 CSS variable syntax: `bg-(--color-xxx)`, `text-(--color-xxx)`
- dnd-kit deferred to Story 3.1
- Retry button on ErrorBadge deferred to Story 2.6
