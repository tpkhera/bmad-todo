---
stepsCompleted: [step-01-init, step-02-discovery, step-02b-vision, step-02c-executive-summary, step-03-success, step-04-journeys, step-05-domain, step-06-innovation, step-07-project-type, step-08-scoping, step-09-functional, step-10-nonfunctional, step-11-polish, step-12-complete]
inputDocuments:
  - _bmad-output/planning-artifacts/product-brief-bmad-todo.md
  - _bmad-output/planning-artifacts/product-brief-bmad-todo-distillate.md
  - docs/PRD.md
  - docs/TASK.md
documentCounts:
  briefs: 2
  research: 0
  projectDocs: 2
  projectContext: 0
classification:
  projectType: web_app
  domain: general
  complexity: low
  projectContext: greenfield
workflowType: 'prd'
---

# Product Requirements Document - bmad-todo

**Author:** Tarun
**Date:** 2026-04-16

## Executive Summary

bmad-todo is a full-stack Todo application built as a demonstration of opinionated curation in productivity software. It targets productivity enthusiasts who value craft and polish over feature volume. The application provides task creation, completion, deletion, search/filtering, drag-and-drop reordering, and dark mode — a deliberately curated feature set executed with premium-quality interactions.

The frontend is a React single-page application communicating with an Express.js REST API backed by SQLite. The system is designed for single-user personal task management with no authentication layer. Data persists across sessions. The application is containerized via Docker Compose for zero-configuration deployment.

This is a greenfield project serving dual purposes: delivering a polished, usable product and demonstrating spec-driven development using the BMAD framework. The quality bar is set by craft pride — every interaction should feel satisfying and intentional.

### What Makes This Special

The differentiator is not what bmad-todo does, but how it does it. Where most task managers compete on feature count, bmad-todo competes on execution quality. Drag-and-drop should feel fluid. Toggling completion should feel responsive. Dark mode should feel premium. The curated feature set exists to create moments of delight, not to check boxes.

The core insight: a small number of features, each executed with visible care, creates a better user experience than a large number of features executed adequately.

## Project Classification

- **Project Type:** Web application (SPA + REST API)
- **Domain:** General productivity
- **Complexity:** Low
- **Project Context:** Greenfield

## Success Criteria

### User Success

- User completes all core actions (create, complete, delete) without guidance or instruction
- All interactions feel instantaneous (< 200ms perceived latency)
- Drag-and-drop reordering feels fluid with no visual jank or layout shift
- Dark mode toggle is seamless with no flash of unstyled content
- Search/filter results update in real-time as the user types
- Data persists reliably across browser refreshes and sessions
- Interface works cleanly on both desktop and mobile viewports

### Business Success

- All BMAD artifacts produced and followed through to implementation
- Codebase is clean enough to serve as a portfolio piece in a code review
- Any developer can clone the repo and understand the project in under 10 minutes
- Full spec-driven development lifecycle demonstrated end-to-end

### Technical Success

- Minimum 70% meaningful test coverage across unit, integration, and E2E tests
- Minimum 5 passing Playwright E2E tests covering all user journeys
- Application runs successfully via `docker-compose up` with zero manual configuration
- Zero critical WCAG AA accessibility violations
- Health check endpoints report container status

### Measurable Outcomes

- 100% of CRUD operations functional and tested
- All loading, empty, and error states implemented and visually polished
- Lighthouse performance score > 90
- Zero runtime errors in happy-path user flows

## Product Scope & Phased Development

### MVP Strategy

**Approach:** Experience MVP — the minimum feature set that demonstrates premium execution quality. Every shipped feature must feel polished; incomplete or rough features are cut rather than shipped half-done.

**Resource Requirements:** Single developer using AI-assisted spec-driven development (BMAD framework).

### Phase 1: MVP

**Core User Journeys Supported:**
- Maya's Fresh Start (happy path) — full CRUD, persistence, responsive UI
- Maya's Bad Day (edge cases) — validation, error handling, graceful degradation
- Dev Onboarding — Docker deployment, test suite, documentation

**Must-Have Capabilities:**
- Single-page task list with create, complete, and delete actions
- REST API with full CRUD support
- SQLite database for persistence
- Responsive design (desktop + mobile)
- Loading, empty, and error states
- Input validation
- Dockerized deployment with docker-compose
- Unit, integration, and E2E test suites
- README with setup instructions

### Phase 1b: v1 Enhancements

Shipped in v1 but after core MVP is stable:
- Search and filtering of tasks
- Drag-and-drop reordering with persisted order
- Dark mode with system preference detection

### Phase 2: Post-v1

- Filter by completion status (all / active / completed)
- Keyboard shortcuts for power users
- User accounts and authentication

### Phase 3: Vision

- Multi-user support and collaboration
- Task categories or labels
- Due dates and reminders

### Risk Mitigation Strategy

**Technical Risks:** Drag-and-drop on touch devices is the highest-complexity feature. Mitigate by using a proven library (e.g., dnd-kit) rather than custom implementation.

**Market Risks:** Not applicable — this is a portfolio/learning project.

**Resource Risks:** Single developer. If scope pressure emerges, v1 enhancement features (search, drag-and-drop, dark mode) can be deferred to post-v1 without breaking the core experience.

### Journey 1: Maya's Fresh Start (Primary User — Happy Path)

Maya is a UX designer who just abandoned Todoist after realizing she spent more time organizing tasks than doing them. She opens bmad-todo in her browser and sees a clean, empty state with a clear prompt to add her first task. She types "Review portfolio mockups" and hits enter — the task appears instantly. She adds three more tasks in rapid succession. The interface is fast and there's nothing to configure.

She drags "Review portfolio mockups" to the top of her list — the reorder feels smooth and natural. She completes two tasks by clicking them — they visually fade with a satisfying strikethrough. She closes her laptop.

The next morning, she opens bmad-todo. Everything is exactly where she left it. She toggles dark mode for her dimly-lit morning routine — the transition is seamless. She types in the search bar to find yesterday's remaining task. This is exactly what she needed: a tool that stays out of her way.

**Capabilities revealed:** Task creation, list rendering, drag-and-drop reorder, task completion toggle, data persistence, dark mode, search/filter.

### Journey 2: Maya's Bad Day (Primary User — Edge Cases & Errors)

Maya accidentally deletes a task she didn't mean to remove. There's no undo — the task is gone. She's frustrated but adds it again. Later, she tries to add a task with an empty description — the app prevents it with a clear inline validation message. She tries to add an extremely long task title — the app handles it gracefully, either truncating the display or preventing excessively long input.

Her internet connection drops while she's working. She tries to add a task — the app shows a clear error state indicating the action failed, rather than silently swallowing the error. When connection returns, she retries and it works.

**Capabilities revealed:** Input validation, error states, network failure handling, graceful degradation, character limits.

### Journey 3: Dev Onboarding (Developer — Setup & Deployment)

Alex is a developer reviewing bmad-todo as a portfolio piece. They clone the repo, read the README, and run `docker-compose up`. The application starts without any manual configuration. They open `localhost` and the app is running. They review the codebase — the project structure is immediately clear: frontend, backend, tests. They run the test suite and see 70%+ coverage with meaningful assertions.

**Capabilities revealed:** Docker deployment, health checks, clear project structure, test suite, README documentation.

### Journey Requirements Summary

| Journey | Key Capabilities |
|---------|------------------|
| Happy Path | CRUD, drag-and-drop, dark mode, search/filter, persistence, responsive design |
| Edge Cases | Input validation, error states, network error handling, empty state |
| Dev Onboarding | Docker, health checks, test suite, documentation |

## Web Application Specific Requirements

### Project-Type Overview

bmad-todo is a single-page application (SPA) built with React, communicating with an Express.js REST API. Standard request/response pattern — no real-time or WebSocket requirements. SEO is not applicable for a personal productivity tool.

### Browser Support

- **Target:** Modern evergreen browsers only
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile Safari (iOS 15+)
- Chrome for Android (latest)
- No IE11 or legacy browser support required

### Responsive Design

- Mobile-first responsive layout
- Breakpoints: mobile (< 768px), tablet (768px–1024px), desktop (> 1024px)
- Touch-optimized targets (minimum 44x44px tap areas) on mobile
- Drag-and-drop must work on both mouse and touch devices
- No horizontal scrolling at any viewport width
- Dark mode must work correctly across all breakpoints

### Performance Targets

See Non-Functional Requirements: Performance (NFR1–NFR8) for all measurable targets.

### Accessibility

See Non-Functional Requirements: Accessibility (NFR15–NFR21) for all measurable targets.

### Implementation Considerations

- Vite or Create React App suggested for frontend tooling
- API proxy suggested in development to avoid CORS complexity
- Environment variables for API URL configuration across dev/test/production
- Static asset serving strategy in Docker (nginx or Express static middleware suggested)

## Functional Requirements

### Task Management

- FR1: User can create a new todo by entering a text description
- FR2: User can view all existing todos in a single list (no pagination; all todos returned in one response)
- FR3: User can mark a todo as complete
- FR4: User can mark a completed todo as incomplete (toggle back)
- FR5: User can delete a todo
- FR6: User can reorder todos via drag-and-drop (disabled while search/filter is active)
- FR7: System persists todo order across sessions
- FR8: Completed todos appear in the same list as active todos, visually distinguished but not separated

### Search & Filtering

- FR9: User can search todos by text content (matches anywhere in the description)
- FR10: Search results update in real-time as the user types
- FR11: User can clear the search to return to the full list
- FR12: System displays a distinct empty state when search returns no matches

### Data Persistence

- FR13: System persists all todos across browser refreshes and sessions
- FR14: System stores todo text, completion status, creation timestamp, and display order
- FR15: System handles requests for non-existent todos gracefully (e.g., deleted by stale UI)

### User Interface States

- FR16: System displays a loading state while data is being fetched
- FR17: System displays an empty state when no todos exist with a prompt to create one
- FR18: System displays an error state when an operation fails
- FR19: System visually distinguishes completed todos from active todos (strikethrough or opacity change)

### Visual Customization

- FR20: User can toggle between light and dark mode
- FR21: System detects and applies the user's OS-level color scheme preference on first load
- FR22: System persists the user's color scheme choice across sessions
- FR23: Theme transitions are smooth with no flash of unstyled content

### Input Validation & Error Handling

- FR24: System prevents creation of todos with empty or whitespace-only descriptions
- FR25: System enforces a maximum character limit of 255 characters on todo descriptions
- FR26: System displays clear inline validation messages for invalid input
- FR27: System displays a clear error message when a network request fails
- FR28: User can retry a failed operation via a visible retry action in the error state

### API

- FR29: Backend exposes a REST API supporting create, read, update, and delete operations for todos
- FR30: Backend exposes a health check endpoint reporting service status
- FR31: API validates all incoming request data and returns appropriate error responses
- FR32: API returns appropriate responses when operating on non-existent resources (404)

### Deployment & Operations

- FR33: Application runs via `docker-compose up` with zero manual configuration
- FR34: Application supports environment-based configuration for dev and test environments
- FR35: Docker containers report health status via health check endpoints

## Non-Functional Requirements

### Performance

- NFR1: API response time < 100ms for all CRUD operations under normal conditions
- NFR2: Frontend renders the full todo list within 200ms of receiving API data
- NFR3: Drag-and-drop interactions maintain 60fps with no visual jank
- NFR4: Search filtering responds within 100ms of each keystroke
- NFR5: First Contentful Paint < 1.5s on a standard broadband connection
- NFR6: Time to Interactive < 3s
- NFR7: Lighthouse performance score > 90
- NFR8: Total frontend bundle size < 500KB gzipped

### Security

- NFR9: All user-supplied input is sanitized to prevent XSS attacks
- NFR10: API uses parameterized queries to prevent SQL injection
- NFR11: API validates and rejects malformed request payloads
- NFR12: Docker containers run as non-root users
- NFR13: No sensitive data (secrets, credentials) committed to source code or Docker images
- NFR14: CORS configured to allow only the frontend origin

### Accessibility

- NFR15: Zero critical WCAG AA violations
- NFR16: All interactive elements are keyboard accessible
- NFR17: Screen readers can announce todo items, their status, and available actions
- NFR18: Color contrast meets WCAG AA ratios (4.5:1 for text, 3:1 for large text) in both light and dark modes
- NFR19: Focus order follows a logical reading sequence
- NFR20: All form inputs have associated labels
- NFR21: Drag-and-drop has a keyboard-accessible alternative for reordering

### Reliability

- NFR22: No data loss during normal operation — all completed writes persist
- NFR23: Application recovers gracefully from transient network failures
- NFR24: SQLite database file is stored on a Docker volume to survive container restarts
- NFR25: Health check endpoint responds within 5 seconds or container is marked unhealthy
