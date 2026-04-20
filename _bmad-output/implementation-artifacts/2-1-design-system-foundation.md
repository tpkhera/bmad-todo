# Story 2.1: Design System Foundation

Status: complete

## Story

As a developer,
I want the Tailwind v4 design system configured with all color and transition tokens,
So that all components use a consistent, themeable visual language.

---

## Acceptance Criteria

**AC1 — Tailwind v4 CSS-first config**
**Given** `client/src/index.css` is the entry point
**When** the app loads
**Then** Tailwind v4 is configured via `@import "tailwindcss"` with CSS-first `@theme` blocks (NO `tailwind.config.js`)

**AC2 — Light-mode color tokens**
**And** the following light-mode tokens are defined:
`--color-surface`, `--color-surface-alt`, `--color-border`,
`--color-text-primary`, `--color-text-secondary`, `--color-accent`, `--color-success`, `--color-error`

**AC3 — Dark-mode tokens**
**And** equivalent dark-mode tokens are defined under `.dark` class override

**AC4 — Transition tokens**
**And** transition tokens: `--transition-fast: 150ms ease-out`, `--transition-normal: 250ms ease-out`

**AC5 — Reduced motion**
**And** `prefers-reduced-motion` media query sets all transitions to `0ms`

**AC6 — Dark class toggles theme**
**And** adding `dark` class to `<html>` switches to the dark palette

---

## Tasks

- [ ] Replace `client/src/index.css` with full design system (Tailwind import + @theme blocks)
- [ ] Define all light-mode color tokens in `@theme`
- [ ] Define dark-mode overrides under `.dark {}`
- [ ] Define transition + motion tokens
- [ ] Add `prefers-reduced-motion` block
- [ ] Set system font stack on `body`

---

## Dev Notes

### Tailwind v4 CSS-First Pattern
```css
@import "tailwindcss";

@theme {
  --color-surface: #ffffff;
  /* ... all tokens */
}
```
- NO `tailwind.config.js` — all config is in CSS
- Dark mode via `.dark {}` class overrides (NOT `@theme dark:`)
- `@tailwindcss/vite` plugin already in `vite.config.ts` from Story 1.1

### Full Token Reference

**Light mode (`@theme`):**
| Token | Value |
|-------|-------|
| `--color-bg` | `#FAFAFA` |
| `--color-surface` | `#FFFFFF` |
| `--color-surface-alt` | `#F3F4F6` |
| `--color-border` | `#E5E7EB` |
| `--color-text-primary` | `#111827` |
| `--color-text-secondary` | `#6B7280` |
| `--color-text-completed` | `#9CA3AF` |
| `--color-accent` | `#3B82F6` |
| `--color-accent-hover` | `#2563EB` |
| `--color-error` | `#EF4444` |
| `--color-success` | `#10B981` |

**Dark mode (`.dark {}` overrides):**
| Token | Value |
|-------|-------|
| `--color-bg` | `#0F1117` |
| `--color-surface` | `#1A1D27` |
| `--color-surface-alt` | `#252836` |
| `--color-border` | `#2E3140` |
| `--color-text-primary` | `#E5E7EB` |
| `--color-text-secondary` | `#6B7280` |
| `--color-text-completed` | `#4B5563` |
| `--color-accent` | `#60A5FA` |
| `--color-accent-hover` | `#93C5FD` |
| `--color-error` | `#F87171` |
| `--color-success` | `#34D399` |

**Transitions:**
- `--transition-fast: 150ms ease-out`
- `--transition-normal: 250ms ease-out`
- `--transition-spring: 300ms cubic-bezier(0.34, 1.56, 0.64, 1)`

### File Location
```
client/src/index.css   ← full replacement
```

### Previous Story Context (1.1)
- `client/src/index.css` currently contains just `@import "tailwindcss";`
- `@tailwindcss/vite` plugin configured in `vite.config.ts`
- No `tailwind.config.js` exists — must not be created
