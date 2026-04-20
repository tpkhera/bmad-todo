# Security Review Report

**Project:** bmad-todo
**Date:** 2026-04-20
**Scope:** Full-stack application (Express.js API + React SPA + Docker deployment)
**Methodology:** Adversarial code review (2 rounds), OWASP Top 10 mapping

## Executive Summary

A two-round adversarial code review was conducted covering all server-side routes, middleware, client-side state management, and Docker configuration. 19 issues were identified and fixed across both rounds. No critical vulnerabilities remain in the current codebase. The application's attack surface is limited by design (single-user, no authentication, no file uploads, no external API calls).

## OWASP Top 10 Assessment

### A01: Broken Access Control — N/A
No authentication or authorization layer. The application is designed as a single-user personal tool. Access control is out of scope per the PRD.

### A02: Cryptographic Failures — N/A
No passwords, tokens, or sensitive data stored. No encryption needed.

### A03: Injection — **Mitigated**

| Vector | Status | Implementation |
|--------|--------|---------------|
| SQL Injection | **Mitigated** | All database queries use parameterized statements via better-sqlite3. No string concatenation in SQL. |
| XSS (Stored) | **Mitigated** | Server strips all HTML tags from task text using `/<[^>]*>?/gm` (catches unclosed tags like `<img src=x`). React's JSX escaping provides additional client-side protection. |
| XSS (Reflected) | **N/A** | No user input reflected in server-rendered HTML (SPA architecture). |
| Command Injection | **N/A** | No shell execution or system calls. |

**Issues Found & Fixed:**
- **Round 1:** HTML stripping regex `/<[^>]*>/g` required closing `>`, allowing unclosed tags like `<img src=x onerror=alert(1)` to pass. Fixed to `/<[^>]*>?/gm`.
- **Round 1:** Validation middleware checked for empty text *before* stripping HTML. Input like `"<b>"` passed the empty check, was stripped to `""`, and crashed SQLite's NOT NULL constraint. Fixed: sanitize first, then check empty.
- **Round 2:** PATCH `/tasks/:id` inline text validation was checking length on the raw string (before sanitization) while POST checked length on sanitized result. Fixed: consistent sanitize-then-validate flow.

### A04: Insecure Design — **Addressed**

| Aspect | Status | Notes |
|--------|--------|-------|
| Input validation | **Server-side** | `validateTask` middleware enforces type, empty, length, and sanitization |
| Error responses | **Safe** | Error handler returns generic messages; no stack traces in production |
| ID validation | **Added** | `Number.isFinite(id)` guards on PATCH and DELETE prevent NaN/Infinity crashes |

### A05: Security Misconfiguration — **Mitigated**

| Area | Status | Implementation |
|------|--------|---------------|
| HTTP headers | **Hardened** | Helmet.js sets CSP, HSTS, X-Frame-Options, X-Content-Type-Options, etc. |
| CORS | **Configured** | Restricted to `CORS_ORIGIN` env var (defaults to `http://localhost:5173`) |
| CORS empty string | **Fixed** | Changed `??` to `||` operator so `CORS_ORIGIN=""` falls through to default instead of misconfiguring as empty origin |
| Docker non-root | **Configured** | Server runs as `node` user, client nginx runs as `nginx` user |
| Docker data dir | **Fixed** | `/data` directory created and chown'd before `USER node` switch |

### A06: Vulnerable and Outdated Components — **Low Risk**

| Dependency | Version | Notes |
|------------|---------|-------|
| Express | 5.2.1 | Latest major version |
| better-sqlite3 | 12.9.0 | Current |
| React | 19.2.4 | Current |
| Helmet | Latest | Current |
| Node.js | 20 (Alpine) | LTS |

All dependencies installed via `npm ci` with lockfile. No known CVEs in current dependency tree.

### A07: Identification and Authentication Failures — N/A
No authentication by design.

### A08: Software and Data Integrity Failures — **Low Risk**

| Aspect | Status | Notes |
|--------|--------|-------|
| Dependency integrity | **npm lockfile** | `npm ci` uses lockfile checksums |
| Build pipeline | **Docker** | Multi-stage builds; no external script execution |

### A09: Security Logging and Monitoring Failures — **Deferred**
- Console logging only in current implementation
- No structured logging, log levels, or audit trail
- **Recommendation for production:** Add structured logging with request IDs, rate limiting logs

### A10: Server-Side Request Forgery (SSRF) — N/A
No server-side HTTP requests to external services.

## Issues Found & Remediated

### Round 1 (14 Issues)

| # | Severity | File | Issue | Fix |
|---|----------|------|-------|-----|
| 1 | **High** | validate.ts | Unclosed HTML tags bypass regex | `/<[^>]*>?/gm` makes `>` optional |
| 2 | **High** | validate.ts | Empty check before sanitization | Sanitize first, then check |
| 3 | **High** | tasks.ts | PATCH has no text validation | Added inline validation matching validateTask |
| 4 | **Medium** | tasks.ts | NaN IDs crash better-sqlite3 | `Number.isFinite(id)` guard → 400 |
| 5 | **Medium** | tasks.ts | DELETE returns 200 for non-existent ID | Check `result.changes === 0` → 404 |
| 6 | **Medium** | tasks.ts | Reorder accepts non-array body | `Array.isArray` check |
| 7 | **Medium** | index.ts | CORS `??` doesn't coalesce empty string | Changed to `||` |
| 8 | **Medium** | Dockerfile | `/data` dir created after `USER node` | `mkdir + chown` before `USER node` |
| 9 | **Medium** | TaskInput.tsx | Unsafe ref cast breaks callback refs | `useImperativeHandle` pattern |
| 10 | **Medium** | useTasks.ts | `Date.now()` optimistic ID collisions | `crypto.randomUUID()` with fallback |
| 11 | **Medium** | useTasks.ts | Snapshot captures reference not copy | `[...tasks]` shallow copy |
| 12 | **Low** | useTasks.ts | Ghost tasks trigger DELETE -1 | `if (id === -1) return` guard |
| 13 | **Low** | position.ts | `calcNewPosition(undefined, 0)` = 0 (collision) | `next > 0 ? next / 2 : next - 0.5` |
| 14 | **Low** | tasks.ts | Position/completed not type-checked | `Number.isFinite` + coercion |

### Round 2 (5 Issues)

| # | Severity | File | Issue | Fix |
|---|----------|------|-------|-----|
| 15 | **Medium** | tasks.ts | PATCH text length checked before sanitize | Sanitize inline, then check |
| 16 | **Medium** | tasks.ts | Reorder elements not individually validated | Element-level validation loop |
| 17 | **Medium** | useTasks.ts | `crypto.randomUUID()` fails in HTTP context | Added `typeof` check with fallback |
| 18 | **Low** | position.ts | `calcNewPosition(undefined, 0)` still wrong | `next > 0 ? next / 2 : next - 0.5` |
| 19 | **Low** | tasks.ts | Text push used raw value (already sanitized) | Simplified to use sanitized result |

## Remaining Risks (Deferred)

These were identified during review but deferred as acceptable for the current scope:

| Risk | Severity | Justification for Deferral |
|------|----------|---------------------------|
| No rate limiting | Medium | Single-user app; no public exposure |
| No request body size limit | Low | Express default is 100KB; sufficient for task text |
| Console-only logging | Low | Adequate for development/demo scope |
| POST position race condition | Low | Single-user; no concurrent writes |
| Empty PATCH body returns 200 | Low | No side effects; cosmetic |
| Float exhaustion after 1000s of reorders | Low | Would require ~52 reorders of same pair |
| Large reorder array DoS | Low | Single-user; no public API |

## Conclusion

All identified security issues have been remediated. The application follows security best practices for its scope: parameterized queries, input sanitization, security headers (Helmet), CORS restriction, non-root Docker users, and proper error handling. The deferred items are appropriate for a single-user demonstration application.
