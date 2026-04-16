---
title: "Product Brief Distillate: bmad-todo"
type: llm-distillate
source: "product-brief-bmad-todo.md"
created: "2026-04-16"
purpose: "Token-efficient context for downstream PRD creation"
---

# Product Brief Distillate: bmad-todo

## Tech Stack Decisions
- **Frontend:** React (vanilla Create React App or Vite) — simplest mainstream SPA framework
- **Backend:** Express.js on Node.js — most straightforward REST API framework
- **Database:** SQLite — zero-config, file-based, perfect for single-user; migration path to Postgres exists if multi-user needed later
- **Rationale:** User explicitly chose "most simple and straightforward" — no TypeScript, no ORMs unless needed, no state management libraries beyond React built-ins

## Delivery Requirements (from TASK.md)
- Dockerfiles for frontend and backend with multi-stage builds, non-root users, health checks
- docker-compose.yml orchestrating all containers with networking, volumes, environment config
- Health check endpoints on backend
- Support dev/test environments via env vars and compose profiles
- Jest/Vitest for unit tests, Playwright for E2E tests
- Minimum 70% meaningful code coverage
- Minimum 5 passing Playwright E2E tests
- WCAG AA compliance (zero critical violations)
- README with setup instructions

## Target Audience Detail
- Productivity enthusiasts who have tried and abandoned heavier tools (Todoist, Notion, Microsoft To-Do)
- Value speed, reliability, and polish over feature count
- Notice UX details: empty states, loading states, interaction latency, responsive behavior
- Want a "digital notepad" — always ready, never in the way

## Competitive Landscape
- **Todoist:** Feature-rich, freemium, complex — our anti-model
- **Microsoft To-Do:** Integrated with MS ecosystem, moderate complexity
- **Apple Reminders:** Platform-locked, decent simplicity but limited
- **Plain text / sticky notes:** The fallback our users currently use — we need to be barely more complex than this
- **Positioning:** We compete on absence of features, not presence

## Scope Signals
- **Hard in:** CRUD operations, responsive UI, persistent storage, search/filtering, drag-and-drop reordering, dark mode, Docker deployment, test suite
- **Hard out:** Auth, multi-user, priorities, deadlines, tags, notifications
- **Maybe later:** Basic keyboard shortcuts

## Rejected Ideas
- TypeScript: adds complexity without sufficient payoff for this scope
- PostgreSQL: overkill for single-user; SQLite is zero-config
- State management library (Redux, Zustand): React useState/useEffect sufficient for this scale
- Server-side rendering: unnecessary for a SPA with a handful of components

## Open Questions
- Exact API route structure (to be defined in architecture phase)
- Whether to use a CSS framework (Tailwind, plain CSS, CSS modules) — keep it simple
- SQLite location and backup strategy in Docker volume
- Whether completed todos should be deletable or only active ones
