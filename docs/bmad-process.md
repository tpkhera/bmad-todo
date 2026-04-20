# How BMAD Guided the Implementation

This document describes how the BMAD (BMad Agentic Development) framework drove the bmad-todo project from initial requirements to a deployed, tested application.

## What is BMAD?

BMAD is a spec-driven development framework that uses specialized AI agent personas to produce structured artifacts at each phase of software development. Each persona has domain expertise (PM, Architect, UX Designer, Developer, QA) and follows defined workflows that produce machine-readable specifications.

The key insight: **well-defined specifications enable AI agents to produce correct implementations consistently.** BMAD front-loads the thinking into structured documents that downstream agents consume.

## Phase 1: Analysis & Planning

### Step 1 — Product Brief

**Persona:** PM (John)
**Input:** `docs/PRD.md` + `docs/TASK.md`
**Output:** `_bmad-output/planning-artifacts/product-brief-bmad-todo.md`

The PM persona analyzed the raw requirements and produced a structured product brief identifying the core value proposition ("curated quality over feature count"), target user, and success metrics. A distilled version was also generated for token-efficient consumption by downstream agents.

### Step 2 — PRD Refinement

**Persona:** PM (John)
**Workflow:** 14-step PRD creation workflow
**Output:** `_bmad-output/planning-artifacts/prd.md`

The PM walked through a structured discovery process producing:
- 25 functional requirements (8 capability areas)
- 25 non-functional requirements
- Success criteria (user + business + technical)
- Project classification and scoping decisions

**BMAD value:** The structured PRD provided a complete, unambiguous requirements set. No requirement was implicit — each was explicitly numbered and traceable.

### Step 3 — Architecture

**Persona:** Architect (Winston)
**Workflow:** 8-step architecture workflow
**Output:** `_bmad-output/planning-artifacts/architecture.md`

The architect analyzed all requirements and produced:
- Technology selection with rationale (React 19, Express 5, SQLite, Tailwind v4)
- API contract definitions (endpoints, request/response shapes)
- Component architecture (client and server)
- Database schema design (tasks table with position REAL column)
- Security and accessibility strategies
- Docker deployment architecture

**BMAD value:** The architecture document became the single source of truth for technical decisions. When the developer agent later implemented components, it referenced the architecture for patterns (named exports, bracket notation, router factory, etc.) ensuring consistency.

### Step 4 — UX Design

**Persona:** UX Designer (Sally)
**Workflow:** 14-step UX specification workflow
**Output:** `_bmad-output/planning-artifacts/ux-design-specification.md` + `ux-design-directions.html`

The UX designer produced:
- Design system (color tokens, spacing, typography)
- Component interaction specifications
- Responsive design strategy
- Accessibility strategy (WCAG AA compliance plan)
- Dark mode implementation approach
- Interactive HTML mockup

**BMAD value:** The UX spec ensured visual consistency and accessibility weren't afterthoughts. The dark mode and accessibility patterns were defined before any code was written.

### Step 5 — Epic & Story Breakdown

**Persona:** Analyst (Mary)
**Workflow:** Epic creation workflow
**Output:** `_bmad-output/planning-artifacts/epics.md`

Requirements were decomposed into:

| Epic | Stories | Focus |
|------|---------|-------|
| Epic 1: Foundation & API | 4 stories | Project setup, database, CRUD, validation |
| Epic 2: Core Frontend | 6 stories | Design system, API client, hooks, components |
| Epic 3: Task Reordering | 2 stories | Drag-and-drop, keyboard accessibility |
| Epic 4: Search & Dark Mode | 2 stories | Real-time search, theme toggle |
| Epic 5: Production Readiness | 3 stories | Docker, compose, coverage gates |

Each story included:
- User story format (As a... I want... So that...)
- Acceptance criteria (Given/When/Then)
- Technical implementation notes referencing the architecture
- Dependencies on other stories

**BMAD value:** Stories with acceptance criteria gave the developer agent precise, testable targets. No story required interpretation — each had clear done conditions.

## Phase 2: Implementation

### Story-Driven Development

**Persona:** Developer (Amelia)
**Workflow:** `dev-story` skill

Each story was implemented by invoking the BMAD developer skill with the story file as input. The workflow:

1. Agent reads the story file and all referenced architecture/UX docs
2. Implements code matching the acceptance criteria
3. Writes tests validating each criterion
4. Updates sprint status

**Example:** Story 2-3 (useTasks hook) specified optimistic UI with rollback. The developer agent:
- Read the architecture doc's optimistic UI pattern
- Implemented `addTask` with temporary `id: -1` and `_optimisticId`
- Implemented rollback in the `.catch()` handler
- Wrote 15 hook tests covering success, failure, and edge cases

### Sprint Tracking

**Tool:** `sprint-status.yaml`

The sprint status file tracked all 16 stories across 5 epics. Status progression: `backlog → ready-for-dev → in-progress → review → done`. This file served as the agent's memory of project state across conversation boundaries.

## Phase 3: Quality Assurance

### Code Review (2 Rounds)

**Skill:** `bmad-code-review` (adversarial review)

The code review skill uses three parallel analysis layers:

1. **Blind Hunter** — Scans for bugs without knowing the intent
2. **Edge Case Hunter** — Walks every branching path and boundary condition
3. **Acceptance Auditor** — Validates against the original story criteria

**Round 1:** Reviewed all implementation files. Found 14 issues across 8 files, ranging from XSS bypass to optimistic UI race conditions. All patched and verified (135 tests passing).

**Round 2:** Re-reviewed patched files. Found 5 additional issues (1 regression, 4 new edge cases). All patched and verified.

**BMAD value:** The adversarial review structure (three independent perspectives) caught issues that a single-pass review would miss. The structured triage (must-fix, should-fix, deferred) provided clear prioritization.

### Docker Debugging

Docker deployment exposed three categories of issues that unit tests couldn't catch:
- **TypeScript version differences** between local dev and container
- **File system permissions** (nginx user, node user, /data directory)
- **Environment variable handling** (VITE_API_URL prefix doubling)

These were debugged iteratively by reading container logs, testing connectivity with `curl`, and inspecting the nginx proxy chain.

## What BMAD Got Right

1. **Front-loaded specifications eliminated ambiguity.** The developer agent never had to guess — every decision was documented in architecture or UX specs.

2. **Stories with acceptance criteria produced testable code.** Tests were written to validate specific Given/When/Then criteria, not vague requirements.

3. **Persona separation prevented tunnel vision.** The architect focused on system design, the UX designer on user experience, the developer on implementation. Each perspective added distinct value.

4. **Adversarial review caught real bugs.** The code review skill's multi-layer approach found security issues (XSS bypass), correctness bugs (snapshot reference), and edge cases (NaN IDs) that standard development didn't catch.

5. **Sprint tracking maintained context.** The YAML status file let the agent resume work across conversation boundaries without losing track of what was done.

## What Could Be Improved

1. **Story 2-6 status wasn't auto-updated.** The implementation was complete but the story file still showed "in-progress" — a manual step that was missed.

2. **E2E tests were written but not executed.** Playwright tests require a running application, which wasn't available in the agent's execution environment. They serve as runnable specs but weren't validated during development.

3. **Docker integration wasn't caught until late.** TypeScript version mismatches between local and Docker environments only surfaced when running `docker-compose up`. Earlier Docker builds during development would have caught this sooner.

4. **Documentation was sparse until explicitly prompted.** The BMAD workflow focuses on code artifacts. Documentation deliverables (README, AI log, QA reports) required a separate prompt to identify and create.

## Artifacts Produced

| Phase | Artifact | Path |
|-------|----------|------|
| Planning | Product Brief | `_bmad-output/planning-artifacts/product-brief-bmad-todo.md` |
| Planning | Product Brief (distillate) | `_bmad-output/planning-artifacts/product-brief-bmad-todo-distillate.md` |
| Planning | PRD | `_bmad-output/planning-artifacts/prd.md` |
| Planning | Architecture | `_bmad-output/planning-artifacts/architecture.md` |
| Planning | UX Specification | `_bmad-output/planning-artifacts/ux-design-specification.md` |
| Planning | UX Mockup | `_bmad-output/planning-artifacts/ux-design-directions.html` |
| Planning | Epic Breakdown | `_bmad-output/planning-artifacts/epics.md` |
| Implementation | 16 Story Files | `_bmad-output/implementation-artifacts/*.md` |
| Implementation | Sprint Status | `_bmad-output/implementation-artifacts/sprint-status.yaml` |
| Quality | Accessibility Audit | `docs/accessibility-audit.md` |
| Quality | Security Review | `docs/security-review.md` |
| Quality | AI Integration Log | `docs/ai-integration-log.md` |
| Deployment | Docker Compose | `docker-compose.yml` |
| Deployment | Client Dockerfile | `client/Dockerfile` |
| Deployment | Server Dockerfile | `server/Dockerfile` |
