---
stepsCompleted: [1, 2, 3, 4]
lastStep: 4
status: 'complete'
completedAt: '2026-04-17'
inputDocuments:
  - _bmad-output/planning-artifacts/prd.md
  - _bmad-output/planning-artifacts/architecture.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
workflowType: 'epics-and-stories'
project_name: 'bmad-todo'
user_name: 'Tarun'
date: '2026-04-17'
---

# bmad-todo - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for bmad-todo, decomposing the requirements from the PRD, UX Design, and Architecture into implementable stories.

## Requirements Inventory

### Functional Requirements

- FR1: User can create a new todo by entering a text description
- FR2: User can view all existing todos in a single list (no pagination; all todos returned in one response)
- FR3: User can mark a todo as complete
- FR4: User can mark a completed todo as incomplete (toggle back)
- FR5: User can delete a todo
- FR6: User can reorder todos via drag-and-drop (disabled while search/filter is active)
- FR7: System persists todo order across sessions
- FR8: Completed todos appear in the same list as active todos, visually distinguished but not separated
- FR9: User can search todos by text content (matches anywhere in the description)
- FR10: Search results update in real-time as the user types
- FR11: User can clear the search to return to the full list
- FR12: System displays a distinct empty state when search returns no matches
- FR13: System persists all todos across browser refreshes and sessions
- FR14: System stores todo text, completion status, creation timestamp, and display order
- FR15: System handles requests for non-existent todos gracefully (e.g., deleted by stale UI)
- FR16: System displays a loading state while data is being fetched
- FR17: System displays an empty state when no todos exist with a prompt to create one
- FR18: System displays an error state when an operation fails
- FR19: System visually distinguishes completed todos from active todos (strikethrough or opacity change)
- FR20: User can toggle between light and dark mode
- FR21: System detects and applies the user's OS-level color scheme preference on first load
- FR22: System persists the user's color scheme choice across sessions
- FR23: Theme transitions are smooth with no flash of unstyled content
- FR24: System prevents creation of todos with empty or whitespace-only descriptions
- FR25: System enforces a maximum character limit of 255 characters on todo descriptions
- FR26: System displays clear inline validation messages for invalid input
- FR27: System displays a clear error message when a network request fails
- FR28: User can retry a failed operation via a visible retry action in the error state
- FR29: Backend exposes a REST API supporting create, read, update, and delete operations for todos
- FR30: Backend exposes a health check endpoint reporting service status
- FR31: API validates all incoming request data and returns appropriate error responses
- FR32: API returns appropriate responses when operating on non-existent resources (404)
- FR33: Application runs via `docker-compose up` with zero manual configuration
- FR34: Application supports environment-based configuration for dev and test environments
- FR35: Docker containers report health status via health check endpoints

### NonFunctional Requirements

- NFR1: API response time < 100ms for all CRUD operations under normal conditions
- NFR2: Frontend renders the full todo list within 200ms of receiving API data
- NFR3: Drag-and-drop interactions maintain 60fps with no visual jank
- NFR4: Search filtering responds within 100ms of each keystroke
- NFR5: First Contentful Paint < 1.5s on a standard broadband connection
- NFR6: Time to Interactive < 3s
- NFR7: Lighthouse performance score > 90
- NFR8: Total frontend bundle size < 500KB gzipped
- NFR9: All user-supplied input is sanitized to prevent XSS attacks
- NFR10: API uses parameterized queries to prevent SQL injection
- NFR11: API validates and rejects malformed request payloads
- NFR12: Docker containers run as non-root users
- NFR13: No sensitive data (secrets, credentials) committed to source code or Docker images
- NFR14: CORS configured to allow only the frontend origin
- NFR15: Zero critical WCAG AA violations
- NFR16: All interactive elements are keyboard accessible
- NFR17: Screen readers can announce todo items, their status, and available actions
- NFR18: Color contrast meets WCAG AA ratios (4.5:1 for text, 3:1 for large text) in both light and dark modes
- NFR19: Focus order follows a logical reading sequence
- NFR20: All form inputs have associated labels
- NFR21: Drag-and-drop has a keyboard-accessible alternative for reordering
- NFR22: No data loss during normal operation — all completed writes persist
- NFR23: Application recovers gracefully from transient network failures
- NFR24: SQLite database file is stored on a Docker volume to survive container restarts
- NFR25: Health check endpoint responds within 5 seconds or container is marked unhealthy

### Additional Requirements

- ARCH1: Project initialization using Vite `--template react-ts` for client and manual Express 5 setup for server (monorepo with `client/` and `server/` packages)
- ARCH2: better-sqlite3 12.9.0 with WAL mode enabled; single `tasks` table with `position REAL` column for drag-and-drop order
- ARCH3: SQLite schema initialized on server startup from inline SQL (no migration library)
- ARCH4: All API responses wrapped in `{ data: T }` (success) or `{ error: string }` (failure) envelope
- ARCH5: Optimistic UI — update local state immediately, reconcile on server response, revert on failure
- ARCH6: `useTasks` custom hook encapsulates all task state (useState + useEffect only)
- ARCH7: `useTheme` custom hook handles dark mode with `localStorage` key `bmad-todo-theme`
- ARCH8: Named exports only throughout codebase (no `export default`)
- ARCH9: Test files co-located with source files (e.g., `TaskItem.tsx` → `TaskItem.test.tsx`)
- ARCH10: E2E tests in `client/e2e/` directory using Playwright
- ARCH11: Multi-stage Docker builds — Nginx for client static serving, Node for server
- ARCH12: docker-compose with named volume for SQLite persistence at `server/data/bmad-todo.db`
- ARCH13: Environment variables: `VITE_API_URL`, `PORT`, `DB_PATH`, `CORS_ORIGIN`, `NODE_ENV`
- ARCH14: Nginx proxies `/api/*` to server container — no CORS complexity in dev when using docker-compose

### UX Design Requirements

- UX-DR1: Implement Tailwind CSS v4 CSS-first configuration — design tokens defined via `@theme` blocks in `index.css` (no `tailwind.config.js`)
- UX-DR2: Implement full color token system in `index.css`: `--color-surface`, `--color-surface-alt`, `--color-border`, `--color-text-primary`, `--color-text-secondary`, `--color-accent`, `--color-success`, `--color-error` for both light and dark themes
- UX-DR3: Implement transition token in `index.css`: `--transition-fast: 150ms ease-out`, `--transition-normal: 250ms ease-out`
- UX-DR4: Implement `TaskInput` component — full-width input, auto-focused on mount, Enter submits and clears, empty Enter ignored, character counter visible at 200+ chars, input blocked at 255 chars, `aria-label="Add a new task"`
- UX-DR5: Implement `TaskItem` component — flex row with drag handle, checkbox (rounded-full), task text, delete button; hover reveals handle and delete via `opacity-0 group-hover:opacity-100`; completed state: checkbox filled + strikethrough + opacity fade; dragging state: lifted with shadow; error state: `ErrorBadge` inline; ARIA: `role="listitem"`, checkbox `aria-checked`, delete `aria-label="Delete task"`, handle `aria-label="Reorder task"`
- UX-DR6: Implement `TaskList` component — `SortableContext` from dnd-kit, `role="list" aria-label="Task list"`, drag disabled during active search
- UX-DR7: Implement `SearchBar` component — search icon + input + clear button (visible when has text), filters on keystroke, `role="search"`, `aria-label="Search tasks"`, Escape clears search and returns focus to input
- UX-DR8: Implement `ThemeToggle` component — toggles `dark` class on `<html>`, sun/moon icon swap, `aria-label="Toggle dark mode"`, `aria-pressed` reflects current state
- UX-DR9: Implement `EmptyState` component — two variants: "Add your first task..." (no tasks) and "No tasks match your search" (no search results), centered, `text-text-secondary`
- UX-DR10: Implement `ErrorBadge` component — inline within TaskItem, `role="alert"`, "Failed to save" text + Retry button, hidden when no error
- UX-DR11: Implement animation system — task enter (fade+slide 150ms), task exit (200ms), checkbox fill (150ms), drag lift (200ms), drag settle (spring cubic-bezier(0.34, 1.56, 0.64, 1) 300ms), theme transition (250ms on background-color/color/border-color); all respect `prefers-reduced-motion: reduce`
- UX-DR12: Implement responsive layout — mobile-first, full-width with `px-4` below 640px, `max-w-[640px] mx-auto` at `sm:` breakpoint
- UX-DR13: Implement keyboard navigation — Tab order: Input → Search → Task list items → ThemeToggle; Space on checkbox toggles; Delete/Backspace on focused task deletes; Arrow keys navigate task list items
- UX-DR14: Implement `aria-live` regions — `aria-live="polite"` for task count updates, `aria-live="assertive"` for error announcements; announce task added/completed/deleted and search result counts
- UX-DR15: All interactive elements minimum 44px touch target height via padding (NFR + UX spec alignment)
- UX-DR16: Focus ring: 2px solid accent color, 2px offset, instant (no animation), visible in both themes
- UX-DR17: Action hierarchy — no visible Add button; Enter is the primary action; inline actions (delete, retry) appear on hover only; toggle actions (checkbox, theme) use icon swap

### FR Coverage Map

| FR | Epic | Summary |
|---|---|---|
| FR1 | Epic 2 | Task creation — TaskInput |
| FR2 | Epic 2 | Task list rendering — TaskList |
| FR3 | Epic 2 | Complete toggle — TaskItem |
| FR4 | Epic 2 | Uncomplete toggle — TaskItem |
| FR5 | Epic 2 | Delete — TaskItem |
| FR6 | Epic 3 | Drag-and-drop — dnd-kit |
| FR7 | Epic 3 | Persist order — PATCH reorder |
| FR8 | Epic 2 | Completed in-list, visual distinction |
| FR9 | Epic 4 | Search by text — SearchBar |
| FR10 | Epic 4 | Real-time filter — useTasks |
| FR11 | Epic 4 | Clear search |
| FR12 | Epic 4 | Empty state for no results |
| FR13 | Epic 1+2 | Persistence (API layer + frontend fetch) |
| FR14 | Epic 1 | DB schema (text, completed, position, created_at) |
| FR15 | Epic 1 | 404 graceful handling |
| FR16 | Epic 2 | Loading state |
| FR17 | Epic 2 | Empty state — EmptyState component |
| FR18 | Epic 2 | Error state — ErrorBadge |
| FR19 | Epic 2 | Visual distinction (strikethrough + opacity) |
| FR20 | Epic 4 | Theme toggle — ThemeToggle |
| FR21 | Epic 4 | OS preference detection |
| FR22 | Epic 4 | Theme persistence — localStorage |
| FR23 | Epic 4 | Smooth transition |
| FR24 | Epic 2 | Prevent empty input |
| FR25 | Epic 2 | 255 char limit |
| FR26 | Epic 2 | Inline validation messages |
| FR27 | Epic 2 | Network error message |
| FR28 | Epic 2 | Retry failed operation |
| FR29 | Epic 1 | REST API (CRUD) |
| FR30 | Epic 1 | Health check endpoint |
| FR31 | Epic 1 | API validation middleware |
| FR32 | Epic 1 | 404 responses |
| FR33 | Epic 5 | docker-compose up |
| FR34 | Epic 5 | Environment-based config |
| FR35 | Epic 5 | Docker health checks |

## Epic List

### Epic 1: Foundation & API
The project is scaffolded, the database is initialized, and all REST API endpoints are implemented and tested. A developer can start the server and make working API calls against a real SQLite database.
**FRs covered:** FR13, FR14, FR15, FR29, FR30, FR31, FR32
**ARCH covered:** ARCH1–ARCH14

### Epic 2: Core Task Management
Users can create, view, complete, and delete tasks in a fully polished frontend. The app handles all states (loading, empty, error) and all validation inline. Optimistic UI is implemented. All 7 UI components are built to UX spec with full accessibility.
**FRs covered:** FR1–FR5, FR8, FR13, FR16–FR19, FR24–FR28
**UX-DRs covered:** UX-DR1–UX-DR5, UX-DR9–UX-DR17

### Epic 3: Task Reordering
Users can drag-and-drop tasks to reorder them and the order persists across sessions. Keyboard users have an accessible alternative. The feature is disabled during active search.
**FRs covered:** FR6, FR7
**NFRs covered:** NFR3, NFR21
**UX-DRs covered:** UX-DR6

### Epic 4: Search & Dark Mode
Users can search and filter tasks in real-time and choose their preferred light/dark theme, which persists across sessions and respects OS preference on first visit.
**FRs covered:** FR9–FR12, FR20–FR23
**UX-DRs covered:** UX-DR2–UX-DR3, UX-DR7–UX-DR8

### Epic 5: Production Readiness
The app deploys via `docker-compose up` with zero manual configuration. Containers run as non-root users, health checks are configured, and the test suite meets coverage requirements. A developer can clone and ship.
**FRs covered:** FR33–FR35
**NFRs covered:** NFR7, NFR9–NFR14, NFR22–NFR25
**ARCH covered:** ARCH11–ARCH13

## Epic 1: Foundation & API

The project is scaffolded, the database is initialized, and all REST API endpoints are implemented and tested. A developer can start both dev servers and make working API calls against a real SQLite database.

### Story 1.1: Project Scaffolding

As a developer,
I want the monorepo project structure initialized with working dev servers for both client and server,
So that I have a runnable foundation to build features on.

**Acceptance Criteria:**

**Given** an empty project directory with git initialized
**When** I run `npm install` in both `client/` and `server/` and then start both dev servers
**Then** the Vite dev server runs at `http://localhost:5173` and serves the React app
**And** the Express server starts at `http://localhost:3001`
**And** both packages have TypeScript configured with strict mode
**And** the project structure matches the architecture spec (`client/src/`, `client/e2e/`, `server/src/routes/`, `server/src/middleware/`, `server/src/types/`)
**And** `.gitignore` excludes `node_modules/`, `dist/`, `server/data/`, `.env`
**And** `.env.example` documents all required environment variables (`VITE_API_URL`, `PORT`, `DB_PATH`, `CORS_ORIGIN`, `NODE_ENV`)

### Story 1.2: Database Layer

As a developer,
I want the SQLite database initialized with the tasks schema and WAL mode on server startup,
So that task data can be persisted reliably.

**Acceptance Criteria:**

**Given** the server starts for the first time with no existing database file
**When** `server/src/db.ts` is imported
**Then** a SQLite database file is created at the path specified by `DB_PATH`
**And** WAL mode is enabled (`PRAGMA journal_mode=WAL`)
**And** the `tasks` table is created if it does not exist with columns: `id INTEGER PRIMARY KEY AUTOINCREMENT`, `text TEXT NOT NULL CHECK(length(text) <= 255 AND length(text) > 0)`, `completed INTEGER NOT NULL DEFAULT 0`, `position REAL NOT NULL`, `created_at TEXT NOT NULL DEFAULT (datetime('now'))`, `updated_at TEXT NOT NULL DEFAULT (datetime('now'))`
**And** running the server a second time does not error — the `IF NOT EXISTS` clause is respected
**And** `server/src/db.ts` exports the database instance for use by route handlers
**And** a unit test in `db.test.ts` verifies the schema is created correctly

### Story 1.3: Task CRUD API

As a developer,
I want all task CRUD endpoints implemented with proper validation and response envelopes,
So that the frontend can create, read, update, and delete tasks via HTTP.

**Acceptance Criteria:**

**Given** the server is running with a valid database
**When** `GET /api/tasks` is called
**Then** it returns `200` with `{ data: Task[] }` — all tasks ordered by `position ASC`

**When** `POST /api/tasks` is called with `{ "text": "Buy milk" }`
**Then** it returns `201` with `{ data: Task }` — the created task with `id`, `text`, `completed: false`, `position`, `created_at`, `updated_at`
**And** `position` is set to `(max_existing_position + 1)` or `1.0` if the list is empty

**When** `PATCH /api/tasks/:id` is called with `{ "completed": true }`
**Then** it returns `200` with `{ data: Task }` — the updated task with `updated_at` refreshed

**When** `DELETE /api/tasks/:id` is called
**Then** it returns `200` with `{ data: { id: number } }`

**When** `PATCH /api/tasks/reorder` is called with `{ "tasks": [{ "id": 1, "position": 1.5 }] }`
**Then** it returns `200` with `{ data: Task[] }` — all tasks with updated positions

**And** all SQL uses parameterized queries (no string concatenation)
**And** route tests in `routes/tasks.test.ts` cover the happy path for each endpoint

### Story 1.4: API Validation, Error Handling & Health Check

As a developer,
I want robust request validation, consistent error responses, security middleware, and a health check endpoint,
So that the API is production-ready and safe.

**Acceptance Criteria:**

**Given** `POST /api/tasks` is called with `{ "text": "" }` (empty)
**When** the request hits the validation middleware
**Then** it returns `400` with `{ "error": "Task text is required" }`

**Given** `POST /api/tasks` is called with text longer than 255 characters
**Then** it returns `400` with `{ "error": "Task text must not exceed 255 characters" }`

**Given** `PATCH /api/tasks/999` is called for a non-existent task
**Then** it returns `404` with `{ "error": "Task not found" }`

**Given** any route handler throws an unhandled error
**When** the catch-all `errorHandler.ts` middleware catches it
**Then** it returns `500` with `{ "error": "Internal server error" }` — no stack trace exposed

**Given** the server is running
**When** `GET /api/health` is called
**Then** it returns `200` with `{ "status": "ok" }` within 5 seconds

**And** Helmet.js is configured as middleware on the Express app
**And** CORS is configured to allow only the origin specified by `CORS_ORIGIN` env var
**And** input text is sanitized to strip HTML tags before storage (prevent stored XSS)
**And** `server/src/middleware/validate.ts` contains the input sanitization and validation logic

## Epic 2: Core Task Management

Users can create, view, complete, and delete tasks in a fully polished frontend. The app handles all states (loading, empty, error) and all validation inline. Optimistic UI is implemented. All 7 UI components are built to UX spec with full accessibility.

### Story 2.1: Design System Foundation

As a developer,
I want the Tailwind v4 design system configured with all color and transition tokens,
So that all components use a consistent, themeable visual language.

**Acceptance Criteria:**

**Given** `client/src/index.css` is the entry point
**When** the app loads
**Then** Tailwind v4 is configured via `@import "tailwindcss"` with CSS-first `@theme` blocks (no `tailwind.config.js`)
**And** the following light-mode tokens are defined: `--color-surface`, `--color-surface-alt`, `--color-border`, `--color-text-primary`, `--color-text-secondary`, `--color-accent`, `--color-success`, `--color-error`
**And** equivalent dark-mode tokens are defined under `.dark` class override
**And** transition tokens are defined: `--transition-fast: 150ms ease-out`, `--transition-normal: 250ms ease-out`
**And** a `prefers-reduced-motion` media query sets all transitions to `0ms`
**And** the `dark` class on `<html>` switches the active theme

### Story 2.2: Task API Client

As a developer,
I want a typed fetch wrapper in `client/src/api/tasks.ts` that abstracts all task API calls,
So that components never call `fetch` directly and errors are handled consistently.

**Acceptance Criteria:**

**Given** `client/src/api/tasks.ts` is imported
**When** any exported function is called
**Then** it uses `VITE_API_URL` as the base URL
**And** it wraps responses in typed return values — success returns `T`, failure throws a typed error
**And** the following functions are exported (named exports): `getTasks()`, `createTask(text: string)`, `updateTask(id: number, patch: Partial<Task>)`, `deleteTask(id: number)`, `reorderTasks(tasks: { id: number; position: number }[])`
**And** the `Task` interface is defined in `client/src/types/task.ts` with fields: `id`, `text`, `completed`, `position`, `created_at`, `updated_at`
**And** unit tests in `api/tasks.test.ts` mock `fetch` and verify each function handles success and error responses

### Story 2.3: `useTasks` Hook with Optimistic UI

As a developer,
I want a `useTasks` custom hook that manages all task state with optimistic updates,
So that the UI responds instantly to user actions and recovers cleanly on failure.

**Acceptance Criteria:**

**Given** `useTasks` is used in `App.tsx`
**When** the component mounts
**Then** `getTasks()` is called and the task list populates
**And** a `isLoading` boolean is `true` during the fetch and `false` when complete

**When** `addTask(text)` is called
**Then** an optimistic task is added to local state immediately (before the API responds)
**And** `createTask(text)` is called in the background
**And** on success, the optimistic task is replaced with the server-confirmed task
**And** on failure, the optimistic task is removed and an inline `error` string is set

**When** `toggleTask(id)` is called
**Then** the task's `completed` state flips immediately in local state
**And** on failure, the `completed` state reverts and an `error` string is set on the task

**When** `deleteTask(id)` is called
**Then** the task is removed from local state immediately
**And** on failure, the task reappears with an `error` string

**And** the hook exports: `{ tasks, isLoading, addTask, toggleTask, deleteTask, reorderTasks }` (named export from `hooks/useTasks.ts`)
**And** unit tests in `hooks/useTasks.test.ts` cover each operation's optimistic update and rollback behavior

### Story 2.4: `TaskInput` Component

As a user,
I want a text input that auto-focuses on load and creates a task when I press Enter,
So that I can capture tasks instantly without clicking or navigating.

**Acceptance Criteria:**

**Given** the app loads
**When** the page is rendered
**Then** the `TaskInput` field has focus automatically
**And** the placeholder text is "Add a task..."

**Given** I type text and press Enter
**When** the input is non-empty (after trimming whitespace)
**Then** `addTask(text)` is called and the input clears and retains focus

**Given** the input is empty or whitespace-only and I press Enter
**Then** nothing happens — no task is created, no error shown

**Given** I type more than 200 characters
**Then** a character counter appears showing remaining characters (e.g., "48 remaining")

**Given** I type 255 characters
**Then** the input stops accepting further characters and the counter turns `text-error` color

**And** the input has `aria-label="Add a new task"`
**And** a visible focus ring (2px accent, 2px offset) appears when focused

### Story 2.5: `TaskItem` and `TaskList` Components

As a user,
I want to see my tasks in a list where I can complete and delete each one,
So that I can manage my task backlog visually.

**Acceptance Criteria:**

**Given** tasks exist in state
**When** `TaskList` renders
**Then** it renders a `<ul role="list" aria-label="Task list">` containing one `TaskItem` per task

**Given** a task is active (not completed)
**When** it is rendered in `TaskItem`
**Then** it shows the task text at full opacity with an unchecked circular checkbox

**When** I click the checkbox
**Then** `toggleTask(id)` is called, the checkbox fills with `bg-success`, and the text gets `line-through` with reduced opacity

**When** I hover over a task row
**Then** a delete button (×) fades in on the right side (`opacity-0 group-hover:opacity-100`)

**When** I click the delete button
**Then** `deleteTask(id)` is called and the task fades out (200ms)

**Given** a task has an `error` string set
**Then** the `ErrorBadge` is visible inline within the `TaskItem`

**And** `TaskItem` has `role="listitem"`, checkbox has `aria-checked`, delete has `aria-label="Delete task"`
**And** all interactive elements have a minimum 44px touch target height

### Story 2.6: Loading, Empty & Error States + Accessibility

As a user,
I want clear feedback when tasks are loading, the list is empty, or an operation fails,
So that I always know what the app is doing and how to recover.

**Acceptance Criteria:**

**Given** `isLoading` is `true`
**When** `TaskList` renders
**Then** a loading indicator is shown (skeleton rows or spinner)

**Given** `isLoading` is `false` and `tasks` is empty
**When** `TaskList` renders
**Then** `EmptyState` is shown with the message "Add your first task..."

**Given** a task has an `error` string
**When** `ErrorBadge` renders within `TaskItem`
**Then** it shows the error message and a "Retry" button

**When** I click Retry
**Then** the failed operation is re-attempted and the badge disappears on success

**And** an `aria-live="polite"` region announces task count updates
**And** an `aria-live="assertive"` region announces errors
**And** Tab order follows: Input → Task list items → ThemeToggle
**And** Space on a focused checkbox toggles completion
**And** focus moves to the next task (or input if empty) after a task is deleted
**And** all text/background color pairs meet WCAG AA 4.5:1 contrast ratio in light mode
**And** Playwright `accessibility.spec.ts` has at least one test using `axe-core` to verify zero critical WCAG violations

## Epic 3: Task Reordering

Users can drag-and-drop tasks to reorder them and the order persists across sessions. Keyboard users have an accessible alternative. The feature is disabled during active search.

### Story 3.1: Drag-and-Drop Reordering

As a user,
I want to drag tasks to reorder them so I can prioritize what matters most,
So that my task list reflects my current priorities.

**Acceptance Criteria:**

**Given** tasks are displayed in `TaskList`
**When** I hover over a task row
**Then** a drag handle appears on the left side of the task (`aria-label="Reorder task"`, `opacity-0 group-hover:opacity-100`)

**When** I drag a task by its handle to a new position and release
**Then** the task moves to its new position in the list immediately (optimistic)
**And** `reorderTasks()` is called with the updated `{ id, position }` array using the fractional position strategy
**And** on success, the order is confirmed (no visible change — already correct)
**And** on failure, the order reverts to the previous state

**When** a task is being dragged
**Then** it appears lifted with a drop shadow and slight scale (drag lift animation, 200ms)
**And** other tasks shift to indicate the drop target

**When** I drop the task
**Then** the task settles into place with a spring animation (`cubic-bezier(0.34, 1.56, 0.64, 1)`, 300ms)

**And** `TaskList` uses dnd-kit `DndContext` and `SortableContext` wrapping all `TaskItem` components
**And** `TaskItem` uses `useSortable` from dnd-kit
**And** drag maintains 60fps with no visual jank
**And** touch sensors are enabled so drag works on mobile touch devices

### Story 3.2: Keyboard-Accessible Reordering & Drag Disabled During Search

As a user,
I want to reorder tasks using the keyboard and have drag automatically disabled when searching,
So that the app is accessible and consistent regardless of input method.

**Acceptance Criteria:**

**Given** a task's drag handle is focused via keyboard
**When** I press Space or Enter to initiate keyboard drag mode
**Then** the task enters keyboard move mode (dnd-kit's keyboard sensor activates)

**When** I press ArrowUp or ArrowDown while in keyboard move mode
**Then** the task swaps position with the adjacent task above or below

**When** I press Space or Enter again (or Escape to cancel)
**Then** the operation is confirmed (or cancelled) and focus returns to the drag handle

**Given** the search bar has active text input (search query is non-empty)
**When** `TaskList` renders
**Then** drag-and-drop is disabled — the `DndContext` sensors are removed or disabled
**And** drag handles are hidden (not rendered or `pointer-events-none`)
**And** tasks render in their filtered order without drag affordance

**And** a unit test in `hooks/useTasks.test.ts` verifies the `reorderTasks` position calculation produces correct fractional values
**And** Playwright `dragdrop.spec.ts` has at least one test verifying drag reorder persists after page reload

## Epic 4: Search & Dark Mode

Users can search and filter tasks in real-time and choose their preferred light/dark theme, which persists across sessions and respects OS preference on first visit.

### Story 4.1: Real-Time Search & Filtering

As a user,
I want to search my tasks by text as I type so I can quickly find what I'm looking for,
So that the task list stays manageable as it grows.

**Acceptance Criteria:**

**Given** the `SearchBar` component is rendered above the task list
**When** I type in the search input
**Then** the task list filters in real-time to show only tasks whose text contains the search query (case-insensitive, matches anywhere in the description)
**And** filtering happens client-side in `useTasks` with no API call
**And** the filtered result updates within 100ms of each keystroke

**Given** I have typed a search query and tasks are filtered
**When** a clear button (×) is visible in the search input
**Then** clicking it clears the query, returns to the full task list, and returns focus to the search input

**When** I press Escape while the search input is focused
**Then** the search query clears and focus returns to the task input

**Given** the search query returns no matching tasks
**When** `TaskList` renders
**Then** `EmptyState` is shown with the message "No tasks match your search"

**And** `SearchBar` has `role="search"` wrapper and input has `aria-label="Search tasks"`
**And** search result count is announced via `aria-live="polite"` region (e.g., "3 tasks match your search")
**And** Playwright `search.spec.ts` has at least one test verifying real-time filter and clear behavior

### Story 4.2: Dark Mode with System Preference Detection

As a user,
I want to toggle dark mode and have my preference remembered across sessions,
So that the app looks great in any lighting condition without reconfiguring on every visit.

**Acceptance Criteria:**

**Given** a user visits the app for the first time with no stored preference
**When** the app loads
**Then** `useTheme` reads `window.matchMedia('(prefers-color-scheme: dark)')` and applies `dark` class to `<html>` if the OS is in dark mode

**Given** I click the `ThemeToggle` button
**When** the toggle is activated
**Then** the `dark` class is toggled on `<html>`
**And** all token-based colors transition smoothly over 250ms (`ease-out` on `background-color`, `color`, `border-color`) — no flash of unstyled content
**And** the button icon swaps between sun (in dark mode) and moon (in light mode)

**Given** I have toggled to dark mode
**When** I reload the page
**Then** the app loads in dark mode — my preference is persisted in `localStorage` key `bmad-todo-theme`

**And** `ThemeToggle` has `aria-label="Toggle dark mode"` and `aria-pressed` reflects the current state
**And** `useTheme` hook is in `client/src/hooks/useTheme.ts` (named export)
**And** unit tests in `hooks/useTheme.test.ts` verify preference detection, toggle, and persistence
**And** all token-based colors in dark mode meet WCAG AA 4.5:1 contrast ratio
**And** Playwright `theme.spec.ts` has at least one test verifying dark mode persists after reload

## Epic 5: Production Readiness

The app deploys via `docker-compose up` with zero manual configuration. Containers run as non-root users, health checks are configured, and the test suite meets coverage requirements. A developer can clone and ship.

### Story 5.1: Docker Multi-Stage Builds

As a developer,
I want both client and server packaged as production Docker images using multi-stage builds,
So that the app runs in identical environments locally and in production.

**Acceptance Criteria:**

**Given** `client/Dockerfile` exists
**When** it is built
**Then** Stage 1 uses Node 20 to run `npm run build` producing a `dist/` folder
**And** Stage 2 uses Nginx to serve the static `dist/` files
**And** Nginx is configured via `nginx.conf` to proxy `/api/*` requests to the server container
**And** the container runs as the non-root `nginx` user

**Given** `server/Dockerfile` exists
**When** it is built
**Then** Stage 1 uses Node 20 to compile TypeScript to `dist/`
**And** Stage 2 uses a clean Node 20 image running only the compiled `dist/index.js`
**And** `node_modules` are installed for production only (`npm ci --omit=dev`)
**And** the container runs as the non-root `node` user

**And** both Dockerfiles include a `HEALTHCHECK` instruction pointing to the appropriate health endpoint
**And** neither image contains source code, TypeScript files, or dev dependencies in the final stage

### Story 5.2: Docker Compose & Environment Configuration

As a developer,
I want `docker-compose up` to start the full application with zero manual configuration,
So that anyone can clone the repo and run the app immediately.

**Acceptance Criteria:**

**Given** the repo is cloned fresh
**When** I run `docker-compose up` from the project root
**Then** the client container starts and serves the frontend at `http://localhost` (port 80)
**And** the server container starts and serves the API at `http://localhost:3001`
**And** the SQLite database is stored on a named Docker volume (`bmad-todo-data`) mounted at `server/data/` inside the container
**And** container restarts (`docker-compose down && docker-compose up`) do not lose any task data

**Given** `docker-compose.yml` defines both services
**When** environment variables are required
**Then** `VITE_API_URL` is set at client build time via build args
**And** `PORT`, `DB_PATH`, `CORS_ORIGIN`, `NODE_ENV` are set on the server service
**And** `.env.example` documents all variables with sensible defaults

**And** `docker-compose.yml` defines `healthcheck` config for both services (interval, timeout, retries)
**And** the server health check hits `GET /api/health` and expects `{ "status": "ok" }`
**And** Playwright `tasks.spec.ts` includes at least one E2E test that runs against the full docker-compose stack

### Story 5.3: Test Suite Coverage Gate

As a developer,
I want the unit test suite to enforce minimum coverage thresholds and have all E2E spec files passing,
So that the codebase maintains quality standards as it grows.

**Acceptance Criteria:**

**Given** `npm test` is run in both `client/` and `server/`
**When** Vitest runs with coverage
**Then** the overall code coverage is at or above 70% for statements, branches, functions, and lines
**And** the coverage report is generated to `coverage/` in each package
**And** Vitest is configured with `coverage.thresholds` to fail the test run if below 70%

**Given** Playwright E2E tests run against the app
**When** all spec files execute
**Then** all tests in the following files pass:
- `tasks.spec.ts` — core CRUD operations (add, complete, delete)
- `dragdrop.spec.ts` — drag reorder persists after reload
- `search.spec.ts` — real-time filter and clear
- `theme.spec.ts` — dark mode toggle persists after reload
- `accessibility.spec.ts` — zero critical axe-core WCAG violations

**And** `vitest.config.ts` in both packages includes coverage configuration
**And** `playwright.config.ts` in `client/e2e/` sets `baseURL` from an environment variable so tests run against both dev server and Docker
