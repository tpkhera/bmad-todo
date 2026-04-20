---
storyId: '2-6'
title: 'Loading, Empty & Error States + Accessibility'
status: complete
epic: 'Epic 2 - Core Frontend'
---

# Story 2.6: Loading, Empty & Error States + Accessibility

As a user,
I want clear feedback when tasks are loading, the list is empty, or an operation fails,
So that I always know what the app is doing and how to recover.

## Acceptance Criteria

- `TaskList` shows `LoadingState` (skeleton rows) when `isLoading` is `true`
- `TaskList` shows `EmptyState` with "Add your first task..." when `isLoading` is `false` and tasks is empty
- `ErrorBadge` shows error message + "Retry" button; retry re-attempts the operation and badge disappears on success
- `aria-live="polite"` region announces task count updates
- `aria-live="assertive"` region announces errors
- Space on a focused checkbox toggles completion
- All interactive elements keyboard accessible

## Components

- `client/src/components/LoadingState.tsx` — skeleton rows
- `client/src/components/EmptyState.tsx` — empty state message
- Updated `client/src/components/ErrorBadge.tsx` — add Retry button + onRetry prop
- Updated `client/src/components/TaskList.tsx` — conditional rendering + aria-live regions
- Updated `client/src/components/TaskItem.tsx` — pass onRetry to ErrorBadge

## Technical Notes

- Named exports only
- Tailwind v4 CSS variable syntax
- useTasks hook already provides isLoading + error state per task
