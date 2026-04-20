# AI Integration Log

This document records how AI agents were used throughout the bmad-todo project, covering agent usage, test generation, debugging, and limitations encountered.

## Agent Usage Summary

### Planning Phase (BMAD Workflow)

| Task | Agent/Persona | Outcome |
|------|--------------|---------|
| Product Brief creation | PM persona (John) | Generated comprehensive brief from PRD + TASK inputs |
| Brief distillation | Distillator skill | Created token-efficient distillate for downstream consumption |
| PRD refinement | PM persona | 14-step workflow producing detailed PRD with 25 FRs + 25 NFRs |
| Architecture design | Architect persona (Winston) | 8-step workflow: tech stack, API contracts, component structure, security |
| UX specification | UX Designer persona (Sally) | 14-step workflow: design system, component strategy, accessibility |
| Epic/story breakdown | Analyst persona | 5 epics, 16 stories with acceptance criteria |
| Sprint planning | Sprint Planning skill | Generated sprint-status.yaml tracking file |

### Implementation Phase

| Task | Approach | Notes |
|------|----------|-------|
| Project scaffolding | Dev agent (Amelia) executing Story 1-1 | Monorepo setup, Vite + Express + TypeScript config |
| Database layer | Story-driven dev | SQLite schema, WAL mode, better-sqlite3 |
| API endpoints | Story-driven dev | CRUD router factory pattern with validation middleware |
| Design system | Story-driven dev | Tailwind v4 CSS-first theme tokens |
| React components | Story-driven dev | 10 components, hooks, optimistic UI pattern |
| Drag-and-drop | Story-driven dev | dnd-kit integration with fractional positioning |
| Search + dark mode | Story-driven dev | Client-side filter, localStorage theme, OS detection |
| Docker + compose | Story-driven dev | Multi-stage builds, nginx proxy, health checks |

### Quality Phase

| Task | Approach | Outcome |
|------|----------|---------|
| Code review round 1 | Adversarial review skill (3 parallel layers) | Found 14 issues: XSS, validation gaps, ref safety, snapshot bugs |
| Code review round 2 | Targeted re-review of patched files | Found 5 additional issues: regression, type safety, edge cases |
| Docker debugging | Interactive debugging | Fixed 4 issues: TS build errors, nginx permissions, API path doubling |

## Prompts That Worked Best

### High-Effectiveness Patterns

1. **"Dev this story [story file]"** — Invoking the BMAD dev skill with a fully-specced story file consistently produced correct, complete implementations matching acceptance criteria.

2. **"Run code review"** — The adversarial review skill with its three parallel layers (Blind Hunter, Edge Case Hunter, Acceptance Auditor) found real bugs that unit tests missed.

3. **"Implement all of Epic N right now"** — Granting full autonomous execution for an entire epic let the agent maintain context across related stories.

4. **Batch-apply pattern ("0" to apply all patches)** — After code review, applying all patches at once was more efficient than reviewing individually.

### Lower-Effectiveness Patterns

1. **Vague requests without story context** — "Add dark mode" produces generic code. "Dev story 4-2" with full spec file produces architecture-consistent code.

2. **Asking for too many things at once without structure** — Multi-part requests work better when broken into numbered stories.

## MCP Server Usage

| MCP Server | Usage | Value |
|------------|-------|-------|
| Context7 | Library documentation lookups | Retrieved up-to-date docs for dnd-kit, Tailwind v4, Playwright, Vitest |
| Docker MCP | Container interaction, browser testing | Used for Docker build debugging |
| GitKraken | Git operations | Available but not heavily used (project stayed uncommitted during dev) |

## Test Generation

### What AI Did Well

- **Component test scaffolding** — Generated comprehensive test suites for all 10 React components matching the Testing Library idioms (render, userEvent, assertions).
- **Hook testing patterns** — Correctly used `renderHook` + `act` + `waitFor` for async hook tests.
- **API mock setup** — Generated `vi.mock` with proper module-level mocking and `vi.mocked()` helpers.
- **Edge case coverage** — Tests for boundary conditions: 255-char limit, empty input, whitespace-only, rapid toggling.
- **Server integration tests** — Used supertest with in-memory SQLite for isolated API testing.

### What AI Missed

- **The `erasableSyntaxOnly` constraint** — TypeScript 6 disallows parameter properties. AI initially used `public readonly status` in a constructor, which only failed in Docker (different TS version from local dev).
- **Mock type compatibility** — Used a manual `as` cast for mocked API modules that worked in TS5 but failed under TS6 strict checking. Had to be replaced with `vi.mocked()`.
- **`vitest/config` vs `vite` import** — Placed `test` config inside `defineConfig` from `'vite'` instead of `'vitest/config'`, causing a build-time type error only visible in the Docker build.
- **E2E tests are spec-only** — Playwright tests were written but not executed during the session (require a running app + browser). They serve as runnable specs.

## Debugging with AI

### Case 1: Docker Build Failures (3 TypeScript Errors)
- **Symptom:** `docker-compose up` failed during client image build with TS1294, TS2352, TS2769.
- **Root cause:** TypeScript 6 strict mode differences between local dev and Docker environments.
- **AI approach:** Read the build output, identified all 3 errors, applied targeted fixes in one batch.
- **Resolution:** Parameter property → explicit field, manual cast → `vi.mocked()`, wrong defineConfig import → `vitest/config`.

### Case 2: Nginx Permission Denied
- **Symptom:** Client container crashed with `mkdir() "/var/cache/nginx/client_temp" failed (13: Permission denied)`.
- **Root cause:** `USER nginx` declared before nginx temp directories were chown'd.
- **AI approach:** Identified the Dockerfile ordering issue, added `chown -R nginx:nginx` for all required dirs before the `USER` switch.

### Case 3: API 404s (Double Path Prefix)
- **Symptom:** All API requests from the browser returned 404.
- **AI approach:** Tested `curl` against multiple paths, discovered `/api/api/tasks` → 404 confirming a doubled prefix. Traced to `VITE_API_URL=/api` combined with API calls already including `/api`. Fixed by setting `VITE_API_URL=""`.

### Case 4: Validation Bypass via HTML Tags
- **Symptom:** Code review found that `"<b>"` passed empty-text validation, then stripped to `""`, crashing SQLite.
- **Root cause:** Validation checked emptiness before sanitizing HTML.
- **AI approach:** Reordered validation: sanitize first, then check empty, then check length.

### Case 5: Optimistic UI Race Conditions
- **Symptom:** Code review found that `id === -1` optimistic tasks could trigger `DELETE /tasks/-1`.
- **AI approach:** Added guard clauses in `toggleTask` and `deleteTask` to skip unconfirmed tasks.

## Limitations Encountered

### Where AI Excelled
- **Spec execution** — Given a well-defined story with acceptance criteria, implementation was consistently correct.
- **Pattern consistency** — Once architectural patterns were established (named exports, bracket notation, etc.), the agent maintained them across all files.
- **Adversarial review** — The code review skill found legitimate security and correctness bugs.
- **Multi-file refactoring** — Applying 14+ patches across 8 files in a single batch without regressions.

### Where Human Expertise Was Critical
- **Architectural decisions** — The initial tech stack choices (Tailwind v4 CSS-first, dnd-kit, fractional positioning) required human judgment about tradeoffs.
- **Docker environment differences** — The TypeScript version mismatch between local dev and Docker containers was only caught by actually running `docker-compose up`. AI doesn't have visibility into runtime environment differences until they manifest as errors.
- **UX judgment calls** — While the AI generated a comprehensive UX spec, the "feel" of interactions (animation timing, touch target sizes, dark mode transitions) benefited from human review.
- **Deferred items triage** — The code review identified 7 items deferred to future work (rate limiting, request body size, production logging, etc.). Deciding what to defer vs. fix now required project context.

### Known Deferred Items
These were identified during code review but deferred as non-blocking for the current scope:

1. Rate limiting on API endpoints
2. Request body size limits
3. Production-grade logging (structured, levels)
4. POST position race condition under concurrent writes
5. Empty PATCH body returns 200 (no fields to update)
6. Floating-point position exhaustion after thousands of reorders
7. DoS potential via large reorder arrays
