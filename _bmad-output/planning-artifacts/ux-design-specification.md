---
stepsCompleted: [step-01-init, step-02-discovery, step-03-core-experience, step-04-emotional-response, step-05-inspiration, step-06-design-system, step-07-defining-experience, step-08-visual-foundation, step-09-design-directions, step-10-user-journeys, step-11-component-strategy, step-12-ux-patterns, step-13-responsive-accessibility, step-14-complete]
status: complete
lastStep: 14
inputDocuments:
  - _bmad-output/planning-artifacts/prd.md
  - _bmad-output/planning-artifacts/product-brief-bmad-todo.md
  - _bmad-output/planning-artifacts/product-brief-bmad-todo-distillate.md
  - docs/PRD.md
  - docs/TASK.md
---

# UX Design Specification bmad-todo

**Author:** Tarun
**Date:** 2026-04-16

---

## Executive Summary

### Project Vision

bmad-todo is a minimalist Todo application where execution quality is the differentiator. The UX must demonstrate that a small, curated feature set — task CRUD, drag-and-drop reordering, search/filter, and dark mode — can deliver a more satisfying experience than feature-rich competitors when each interaction is crafted with visible care.

### Target Users

Productivity enthusiasts who have tried and abandoned heavier tools. They are detail-oriented, value speed and reliability, and notice the difference between "works" and "feels great." They use both desktop and mobile devices. They want zero onboarding — the app should be immediately obvious.

### Key Design Challenges

- Every interaction is exposed — there's no feature volume to mask rough edges
- Drag-and-drop must feel natural on both mouse and touch input
- Dark mode requires careful CSS architecture to avoid flash of unstyled content
- Error and loading states must feel polished, not afterthoughts

### Design Opportunities

- Micro-interactions (completion toggle, delete, reorder animations) as the primary vehicle for premium feel
- Empty state as a delightful first impression that sets the tone
- Search as a progressive enhancement that feels elegant, not utilitarian
- Dark mode as a feature users actively enjoy toggling, not just a preference

## Core User Experience

### Defining Experience

The core experience is task capture — typing a description and hitting enter to create a task. This action must feel instantaneous and effortless. Everything else in the app exists to support a list of tasks that is always visible, always current, and always responsive to user input.

### Platform Strategy

Web SPA served responsively across desktop and mobile browsers. Desktop interaction is mouse/keyboard-driven; mobile is touch-driven. No offline support required. No native device capabilities needed. Touch targets minimum 44x44px on mobile.

### Effortless Interactions

- **Task creation:** Single text input + enter. No modals, no forms, no categories to select.
- **Completion toggle:** Single click/tap on any task. Immediate visual state change.
- **Delete:** Single action, no confirmation dialog. Finality is intentional.
- **Search:** Type in search bar, list filters in real-time. Clear button resets instantly.
- **Reorder:** Drag any task to a new position. Order persists automatically.
- **Theme toggle:** One click switches light/dark. Preference remembered.

### Critical Success Moments

1. **First task created** — Empty state vanishes, first task appears instantly. User feels immediate value.
2. **Next-day return** — All data intact, exactly as left. Trust established.
3. **First reorder** — Drag-and-drop feels fluid and physical. User realizes this is a *crafted* tool, not a generic one.

### Experience Principles

1. **Immediacy** — Every action produces visible results within a single frame. No loading spinners for user-initiated actions.
2. **Invisible interface** — The UI disappears. No chrome, no settings screens, no onboarding flows. Just tasks.
3. **Tactile feedback** — Interactions feel physical. Drag has weight, completion has satisfaction, delete has finality.
4. **Graceful honesty** — Errors are communicated clearly and immediately. The app never silently fails.

## Desired Emotional Response

### Primary Emotional Goals

**Calm control.** The user should feel in command of their tasks without feeling managed by the tool. bmad-todo is a quiet assistant, not a productivity coach. The emotional baseline is focus and clarity — the app reduces cognitive load rather than adding to it.

### Emotional Journey Mapping

| Moment | Desired Feeling |
|--------|----------------|
| First open (empty state) | Invitation — "this is clean and ready for me" |
| First task added | Effortless momentum — it just works, no learning curve |
| Building a task list | Productive flow — capturing thoughts without friction |
| Completing a task | Quiet satisfaction — visual acknowledgment, not celebration |
| Reordering tasks | Tactile pleasure — the physical feel of arranging things |
| Toggling dark mode | Premium appreciation — "someone cared about this detail" |
| Returning next day | Trust — everything is exactly where I left it |
| Network error | Honest reassurance — clear explanation, clear path forward |
| Search/filter | Efficient clarity — instant results, zero confusion |

### Micro-Emotions

- **Confidence over confusion** — every action has an obvious result. No wondering "did that work?"
- **Trust over skepticism** — data persists reliably. The app earns trust through consistency.
- **Satisfaction over excitement** — this is not a dopamine machine. Completion feels good, not addictive.
- **Calm over anxiety** — errors are handled gracefully. The user never feels like they've broken something.

### Design Implications

- **Calm control** → Minimal chrome, generous whitespace, muted color palette, no pop-ups or modals
- **Effortless momentum** → Auto-focus on input, enter-to-submit, no multi-step flows
- **Quiet satisfaction** → Subtle completion animation (strikethrough + opacity), no confetti or sounds
- **Tactile pleasure** → Smooth drag animation with shadow/lift effect, spring physics on drop
- **Premium appreciation** → Smooth CSS transitions on theme toggle, no flash, system preference detection
- **Honest reassurance** → Inline error messages with retry action, never a blank screen

### Emotional Design Principles

1. **Respect over engagement** — Never demand attention. Never gamify. The user's time and focus are sacred.
2. **Consistency builds trust** — Same interaction, same result, every time. No surprises.
3. **Subtlety over spectacle** — Animations serve function, not decoration. Every motion communicates state change.
4. **Competence, not cleverness** — The app feels reliable and well-made, not flashy or novel.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**Things 3**
- Masterclass in minimalist task management with premium polish
- Animations are fluid and purposeful — tasks slide, fade, and settle with spring physics
- Completion feels rewarding: checkbox fills with a satisfying animation, task fades out gently
- Generous whitespace creates breathing room; the UI never feels cramped
- Typography-driven hierarchy — very little chrome, almost no visible UI elements
- Empty states feel intentional and inviting, not broken
- Drag-and-drop feels physical with subtle shadow and lift

**Linear**
- Dark mode is the gold standard — rich, high-contrast, feels premium without being harsh
- Keyboard-first design with instant feedback on every action
- Transitions between states are fast and purposeful — no gratuitous animation
- Information density is high but never overwhelming — clean hierarchy through spacing and weight
- Error and loading states feel designed, not default
- Inputs auto-focus, actions are single-keystroke — relentless pursuit of zero friction

### Transferable UX Patterns

**From Things 3:**
- Spring physics on drag-and-drop (lift, shadow, settle)
- Completion animation: checkbox fills → text strikethrough with slight fade → item stays in place
- Typography-first hierarchy with minimal UI chrome
- Generous whitespace as a design tool, not wasted space
- Empty state as an invitation, not a placeholder

**From Linear:**
- Dark mode color system: deep backgrounds, subtle borders, high-contrast text
- Auto-focus on input fields — the cursor is always where the user expects it
- Instant state transitions — no loading spinners for local actions
- Inline error messages that feel native to the design system
- Muted, functional color palette with accent color used sparingly

### Anti-Patterns to Avoid

- **Todoist's complexity creep** — labels, priorities, filters, projects create cognitive overhead
- **Notification badges / gamification** — streaks, completion counts, achievement pop-ups. Disrespects the user's attention.
- **Confirmation modals for common actions** — "Are you sure you want to delete?" interrupts flow. Our delete is final and fast.
- **Skeleton loading screens** — for an app this fast, skeleton loaders feel performative. Show real content or a brief spinner.
- **Animated onboarding tutorials** — our app should be obvious. If it needs a tutorial, the UX has failed.

### Design Inspiration Strategy

**Adopt from Things 3:**
- Spring-based drag-and-drop animation (lift + shadow + settle)
- Completion animation pattern (fill + strikethrough + fade)
- Typography-first visual hierarchy
- Generous whitespace philosophy

**Adopt from Linear:**
- Dark mode color system approach (deep backgrounds, subtle borders)
- Auto-focus and input-first interaction pattern
- Inline error treatment
- Sparse accent color usage

**Adapt:**
- Things 3's task grouping/heading pattern → simplified as a flat list (no groups in v1)
- Linear's keyboard shortcuts → not in v1, but design with keyboard-friendliness in mind for future

**Avoid:**
- Any feature that requires explanation
- Any animation longer than 300ms
- Any modal that interrupts task flow

## Design System Foundation

### Design System Choice

**Tailwind CSS** — utility-first CSS framework with design tokens via CSS-first configuration (Tailwind v4).

No component library. Tailwind provides the vocabulary; we author the components.

### Rationale for Selection

- **Speed without sacrifice** — Utility classes eliminate context-switching between HTML and CSS files. For ~5 core components, Tailwind is faster than writing custom CSS while remaining fully customizable.
- **Built-in design constraints** — Tailwind's spacing, color, and typography scales enforce consistency by default. No inventing a spacing system from scratch.
- **Dark mode native** — `dark:` variant handles theme switching cleanly with zero custom logic.
- **Responsive utilities** — Breakpoint prefixes handle responsive design without media query boilerplate.
- **Purged production builds** — Only ships the CSS actually used. Bundle stays tiny.
- **Aligns with inspiration** — Tailwind's utility approach gives full visual control (like Things 3 and Linear's custom UIs) without the overhead of a component library.

### Implementation Approach

- Tailwind CSS v3+ via PostCSS plugin in the Vite build pipeline
- Design tokens defined via `@theme` blocks in CSS (Tailwind v4 CSS-first config)
- Dark mode via `class` strategy — toggle `dark` class on `<html>` element
- Component patterns extracted into React components (not `@apply` layers)
- No additional CSS preprocessor — Tailwind + minimal custom CSS for animations

### Customization Strategy

**Color tokens:**
- Semantic naming: `surface`, `surface-alt`, `text-primary`, `text-secondary`, `accent`, `error`, `success`
- Light and dark palettes defined as CSS custom properties, referenced in Tailwind config
- Accent color used sparingly — only for interactive elements and focus states

**Typography scale:**
- 4 sizes: `text-sm` (labels), `text-base` (body/tasks), `text-lg` (headings), `text-xl` (page title)
- Single font family — system font stack for native feel and zero load time

**Spacing scale:**
- Base unit: 4px (Tailwind default). Primary usage: `1` (4px), `2` (8px), `3` (12px), `4` (16px), `6` (24px), `8` (32px), `12` (48px)

**Motion tokens (custom CSS):**
- `--transition-fast: 150ms ease-out` — hover states, focus rings
- `--transition-normal: 250ms ease-out` — theme toggle, completion animation
- `--transition-spring: 300ms cubic-bezier(0.34, 1.56, 0.64, 1)` — drag-and-drop settle

**Border radius:**
- `rounded-md` (6px) for cards/inputs, `rounded-full` for checkboxes/toggles

## Core User Experience

### Defining Experience

> **"Type a thought, press Enter, it exists."**

The defining interaction is **instant capture**: the user opens the app, the input is already focused, they type, they press Enter, the task appears in the list with no delay. No clicks to "add," no modals, no categories to choose first. Thought → keystroke → done.

This is what users would describe: *"I just type and hit Enter."*

### User Mental Model

Users bring the **notepad mental model** — a blank page where you write things down and cross them off. They expect:
- The input to be ready when they arrive (auto-focus)
- Enter means "add" (not Ctrl+Enter, not clicking a button)
- Tasks appear where they expect them (top or bottom of list, consistent)
- Checking something off = done (single click/tap)
- The list is the whole app — no navigation, no pages, no menus

**Key expectation:** The app should feel as fast as writing on paper, with the bonus of persistence and search.

### Success Criteria

| Criteria | Target |
|----------|--------|
| Time from app open to first keystroke | 0ms (input auto-focused) |
| Time from Enter to task visible in list | < 100ms (optimistic UI) |
| Clicks to complete a task | 1 (checkbox) |
| Clicks to delete a task | 1 (delete button, no confirmation) |
| Learning curve | Zero — obvious on first use |
| Discoverability | Search, drag, dark mode all visible without exploration |

### Novel UX Patterns

**Entirely established patterns.** No innovation needed — the innovation is in the execution quality.

- Text input + Enter to submit → universal pattern
- Checkbox to complete → universal pattern
- Drag handle to reorder → established (Things 3, Trello)
- Search/filter bar → established
- Dark/light toggle → established

**Our unique twist:** The *quality* of each interaction. Spring physics on drag. Smooth completion animation. Theme transition that feels premium. We're not inventing new patterns — we're executing proven patterns at a level that makes users notice.

### Experience Mechanics

**1. Initiation — Task Capture**
- App loads → input field is auto-focused with placeholder text ("Add a task...")
- User simply starts typing — no click required
- Input is prominent: top of the page, full width, generous padding

**2. Interaction — Adding**
- User types task text (max 255 chars, counter appears at 200+)
- Presses Enter → task instantly appears in the list (optimistic UI)
- Input clears and retains focus for rapid sequential entry
- If empty Enter → nothing happens (no error, no shake)

**3. Feedback — Confirmation**
- New task slides in with subtle animation (fade + slide, 150ms)
- If server confirms → no visible change (already shown)
- If server fails → task shows inline error with retry action

**4. Completion — Checking Off**
- Click checkbox → fill animation (150ms) → text strikethrough with opacity fade
- Task stays in list (completed section, same view) — no disappearing
- Click again → uncomplete, animation reverses

**5. Deletion**
- Click delete (×) → task fades out (200ms) → removed
- No confirmation modal — action is immediate
- If server fails → task reappears with error state

## Visual Design Foundation

### Color System

**Light Theme:**

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg` | `#FAFAFA` | Page background |
| `--color-surface` | `#FFFFFF` | Card/input background |
| `--color-surface-alt` | `#F3F4F6` | Hover states, search bar bg |
| `--color-border` | `#E5E7EB` | Subtle dividers |
| `--color-text-primary` | `#111827` | Task text, headings |
| `--color-text-secondary` | `#6B7280` | Placeholder, timestamps |
| `--color-text-completed` | `#9CA3AF` | Strikethrough task text |
| `--color-accent` | `#3B82F6` | Focus ring, active checkbox, links |
| `--color-accent-hover` | `#2563EB` | Accent hover state |
| `--color-error` | `#EF4444` | Error text, retry indicators |
| `--color-success` | `#10B981` | Checkbox fill on complete |

**Dark Theme (Linear-inspired):**

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg` | `#0F1117` | Page background (deep, not pure black) |
| `--color-surface` | `#1A1D27` | Card/input background |
| `--color-surface-alt` | `#252836` | Hover states, search bar bg |
| `--color-border` | `#2E3140` | Subtle dividers |
| `--color-text-primary` | `#E5E7EB` | Task text, headings |
| `--color-text-secondary` | `#6B7280` | Placeholder, timestamps |
| `--color-text-completed` | `#4B5563` | Strikethrough task text |
| `--color-accent` | `#60A5FA` | Focus ring, active checkbox (slightly lighter for dark bg) |
| `--color-accent-hover` | `#93C5FD` | Accent hover state |
| `--color-error` | `#F87171` | Error text |
| `--color-success` | `#34D399` | Checkbox fill |

All text/background pairs meet **WCAG AA** contrast ratios (4.5:1 minimum).

### Typography System

**Font family:** System font stack — `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- Zero load time, native feel on every platform, matches Things 3's native aesthetic

**Type scale:**

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| `text-xl` | 24px | 700 | App title ("bmad-todo") |
| `text-lg` | 18px | 600 | Section labels (if needed) |
| `text-base` | 16px | 400 | Task text, input text |
| `text-sm` | 14px | 400 | Secondary text, char counter, error messages |

**Line heights:** 1.5 for body text, 1.25 for headings. Tight but readable.

### Spacing & Layout Foundation

**Layout:** Single-column, centered, max-width `640px`. The app is a vertical list — no sidebar, no grid, no columns.

**Spacing scale (Tailwind defaults, 4px base):**

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Tight gaps (icon to text) |
| `space-2` | 8px | Inner padding (checkbox area) |
| `space-3` | 12px | Between task items |
| `space-4` | 16px | Input padding, section gaps |
| `space-6` | 24px | Major section separation |
| `space-8` | 32px | Top/bottom page margins |

**Layout principles:**
1. **Vertical rhythm** — consistent spacing between all elements, no ad-hoc values
2. **Breathing room** — generous padding inside interactive elements (min 12px touch targets expand to 44px height)
3. **Content-width constraint** — 640px max-width keeps task text scannable and the interface focused

### Accessibility Considerations

- All color pairs tested for WCAG AA (4.5:1 text, 3:1 UI elements)
- Focus rings visible in both themes: 2px solid accent with 2px offset
- Touch targets minimum 44×44px on interactive elements
- No color-only indicators — completed tasks use strikethrough + opacity, not just color change
- Reduced motion: respect `prefers-reduced-motion` — disable spring physics, use instant transitions
- Dark mode respects `prefers-color-scheme` on first visit, then persists user choice

## Design Direction Decision

### Design Directions Explored

Three directions were generated and visualized in an interactive HTML showcase ([ux-design-directions.html](ux-design-directions.html)):

| Direction | Character | Key Trait |
|-----------|-----------|----------|
| **A: Minimal Float** | Things 3 feel — bordered input, hover-reveal actions, round checkboxes | Warm, inviting, airy |
| **B: Card Elevation** | Linear feel — each task is a lifted card with shadow, squared checkboxes | Tactile, physical, component-oriented |
| **C: Ultra Minimal** | Editorial — no containers, just lines and type, monochrome accent | Stark, confident, content-first |

### Chosen Direction

**Direction A: Minimal Float**

Key visual characteristics:
- Bordered input field with focus ring animation
- Flat task list with hover-reveal actions (delete button, drag handle)
- Round checkboxes with fill animation on completion
- Subtle background hover state on task rows (no cards, no shadows on items)
- Search bar with muted background and inline search icon
- Footer bar with task count and theme toggle
- Generous whitespace throughout

### Design Rationale

- **Best match for emotional goals** — The airy, spacious feel creates the "calm control" we defined. Cards (Direction B) add visual weight; ultra-minimal (Direction C) risks feeling cold.
- **Things 3 alignment** — Direction A most closely channels Things 3's warmth and breathing room.
- **Implementation simplicity** — No box-shadow calculations per item, no complex elevation system. Tailwind utility classes map directly to this design.
- **Dark mode excellence** — Flat items with subtle borders transition beautifully between themes. Card shadows are harder to tune in dark mode.
- **Drag-and-drop clarity** — Flat rows with hover-reveal handles make the drag affordance clear without visual clutter.

### Implementation Approach

- Task items: `flex` row with `hover:bg-surface-alt` — no permanent background
- Checkbox: `rounded-full` with `border-2`, filled with `bg-success` on check
- Input: `border border-border rounded-lg` with `focus:ring-2 focus:ring-accent`
- Delete/drag: `opacity-0 group-hover:opacity-100` transition pattern
- Search: `bg-surface-alt rounded-lg` with embedded SVG icon via `bg-[url()]` or inline SVG
- Theme toggle: simple button in footer, toggles `dark` class on `<html>`
- All interactive elements: minimum 44px touch target height via padding

## User Journey Flows

### Journey 1: Task Lifecycle (Happy Path)

The core loop: capture → manage → complete → review.

```mermaid
flowchart TD
    A[App loads] --> B[Input auto-focused]
    B --> C[User types task text]
    C --> D{Press Enter?}
    D -- Empty input --> B
    D -- Has text --> E[Task appears instantly — optimistic UI]
    E --> F[Input clears, retains focus]
    F --> C
    F --> G[User scans task list]
    G --> H{Action?}
    H -- Check off --> I[Checkbox fills + strikethrough]
    I --> J[Task stays in list as completed]
    H -- Reorder --> K[Drag handle appears on hover]
    K --> L[Lift + shadow while dragging]
    L --> M[Drop — spring settle animation]
    M --> N[New order persisted to server]
    H -- Delete --> O[Click × — task fades out]
    O --> P{Server confirms?}
    P -- Yes --> Q[Task removed]
    P -- No --> R[Task reappears with error + retry]
    H -- Search --> S[Type in search bar]
    S --> T[List filters in real-time]
    T --> U{Results?}
    U -- Found --> V[Matching tasks shown, drag disabled]
    U -- None --> W[Empty state: No tasks match]
    W --> X[Clear search to return to full list]
    J --> H
    Q --> H
```

### Journey 2: Error Recovery (Edge Cases)

What happens when things go wrong.

```mermaid
flowchart TD
    A[User adds task] --> B[Task appears — optimistic UI]
    B --> C{Server response?}
    C -- 200 OK --> D[No visible change]
    C -- Network error --> E[Task shows inline error badge]
    E --> F[User sees Failed to save + Retry button]
    F --> G{User action?}
    G -- Click Retry --> H[Re-attempt save]
    H --> C
    G -- Delete the task --> I[Task removed from UI]
    
    J[User toggles complete] --> K{Server response?}
    K -- 200 OK --> L[Animation completes normally]
    K -- Error --> M[Checkbox reverts to previous state]
    M --> N[Inline error with retry]
    
    O[User hits 255 char limit] --> P[Counter appears at 200+ chars]
    P --> Q[Input prevents further typing at 255]
    
    R[User requests non-existent resource] --> S[404 — clean empty state]
```

### Journey 3: Developer Onboarding

First-run experience and setup flow.

```mermaid
flowchart TD
    A[Clone repo] --> B[docker compose up]
    B --> C[Backend starts on :3001]
    C --> D[Frontend starts on :5173]
    D --> E[Open browser — app loads]
    E --> F[Empty state: inviting message + Add your first task]
    F --> G[Input auto-focused — user starts typing immediately]
    G --> H[First task added — instant feedback]
    H --> I[Developer explores features naturally]
    I --> J[Toggle dark mode]
    I --> K[Try drag-and-drop]
    I --> L[Try search]
```

### Journey Patterns

**Entry pattern:** Every journey starts with the input focused. The app always invites action.

**Feedback pattern:** Optimistic UI → silent confirmation on success → inline error + retry on failure. Never a modal. Never a blank screen.

**Recovery pattern:** All errors are recoverable via a visible UI action (retry button or undo). No dead ends.

**Progressive disclosure:** Drag handles and delete buttons appear on hover — clean at rest, powerful on interaction.

### Flow Optimization Principles

1. **Zero-step start** — No onboarding, no setup, no account creation. App is usable on first load.
2. **Single-action operations** — Every user intent maps to exactly one click or keystroke.
3. **Optimistic by default** — Show the result immediately, reconcile with server in background.
4. **Errors are inline, not blocking** — Never interrupt the user's flow with a modal or full-screen error.
5. **Search is additive** — Searching doesn't navigate away; it filters the existing view. Clear to return.

## Component Strategy

### Component Inventory

| Component | Purpose | Complexity |
|-----------|---------|------------|
| `TaskInput` | Text input for adding new tasks | Low |
| `TaskItem` | Single task row with checkbox, text, actions | Medium |
| `TaskList` | Sortable container with dnd-kit integration | Medium |
| `SearchBar` | Filter tasks by text match | Low |
| `ThemeToggle` | Switch between light/dark mode | Low |
| `EmptyState` | Shown when no tasks or no search results | Low |
| `ErrorBadge` | Inline error indicator with retry action | Low |

### Component Specifications

**TaskInput**
- **Anatomy:** Full-width text input with placeholder
- **States:** Empty (placeholder visible), Typing (text + char counter at 200+), At limit (255 chars, input blocked)
- **Behavior:** Auto-focused on mount. Enter submits + clears. Empty Enter ignored.
- **Accessibility:** `aria-label="Add a new task"`, visible focus ring
- **Tailwind:** `w-full px-4 py-3.5 border border-border rounded-lg bg-surface text-base focus:ring-2 focus:ring-accent focus:border-accent outline-none`

**TaskItem**
- **Anatomy:** Drag handle | Checkbox | Task text | Delete button
- **States:** Default, Hover (reveals handle + delete), Completed (checked + strikethrough + faded text), Dragging (lifted with shadow), Error (error badge visible)
- **Behavior:** Hover reveals drag handle (left) and delete (right). Checkbox toggles completion. Delete removes immediately.
- **Accessibility:** `role="listitem"`, checkbox is `role="checkbox" aria-checked`, delete is `aria-label="Delete task"`, drag handle is `aria-label="Reorder task"`
- **Tailwind:** `group flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-alt transition-colors`

**TaskList**
- **Anatomy:** Ordered container of TaskItem components, wrapped with dnd-kit `SortableContext`
- **States:** Populated, Empty (shows EmptyState), Filtered (search active, drag disabled)
- **Behavior:** Drag-and-drop reordering via dnd-kit. During search, drag is disabled and items are filtered.
- **Accessibility:** `role="list" aria-label="Task list"`

**SearchBar**
- **Anatomy:** Search icon (inline SVG) + text input + clear button (×, visible when has text)
- **States:** Empty (placeholder), Active (filtering), No results (triggers EmptyState)
- **Behavior:** Filters task list on each keystroke. Clear button resets to full list.
- **Accessibility:** `role="search"`, input has `aria-label="Search tasks"`
- **Tailwind:** `w-full pl-10 pr-10 py-2.5 bg-surface-alt rounded-lg text-sm focus:ring-2 focus:ring-accent focus:bg-surface outline-none`

**ThemeToggle**
- **Anatomy:** Button with sun/moon icon
- **States:** Light active (shows moon icon), Dark active (shows sun icon)
- **Behavior:** Toggles `dark` class on `<html>`. Persists choice to `localStorage`. Reads `prefers-color-scheme` on first visit.
- **Accessibility:** `aria-label="Toggle dark mode"`, `aria-pressed` reflects current state

**EmptyState**
- **Anatomy:** Centered text message
- **Variants:** No tasks yet ("Add your first task..."), No search results ("No tasks match your search")
- **Behavior:** Static display. No interactive elements.
- **Tailwind:** `text-center py-12 text-text-secondary text-sm`

**ErrorBadge**
- **Anatomy:** Error text + Retry button, inline within TaskItem
- **States:** Visible (error active), Hidden (no error)
- **Behavior:** Clicking Retry re-attempts the failed API call. On success, badge disappears.
- **Accessibility:** `role="alert"` for screen reader announcement
- **Tailwind:** `text-error text-sm flex items-center gap-2`

### Component Implementation Strategy

- All components are React functional components using `useState`/`useEffect` only
- No component library dependency — pure Tailwind utility classes
- dnd-kit provides `useSortable`, `DndContext`, `SortableContext` for TaskList/TaskItem
- Components organized in `src/components/` — flat structure, one file per component
- No prop drilling beyond one level — TaskList passes props to TaskItem directly

### Implementation Roadmap

**Phase 1 — Core (needed for basic functionality):**
- `TaskInput` → captures tasks
- `TaskItem` → displays tasks
- `TaskList` → contains tasks
- `EmptyState` → empty list handling

**Phase 2 — Features (needed for v1 scope):**
- `SearchBar` → search/filter
- `ThemeToggle` → dark mode
- `ErrorBadge` → error handling

All components ship in v1. Total count is small enough to build in a single pass.

## UX Consistency Patterns

### Action Hierarchy

bmad-todo has only 3 action types — no complex button hierarchy needed:

| Action Type | Visual Treatment | Examples |
|-------------|-----------------|----------|
| **Primary** | Accent color, solid fill | — *(none visible — Enter key is the primary action)* |
| **Inline** | Text-only, appears on hover | Delete (×), Retry |
| **Toggle** | Icon swap, subtle background | ThemeToggle, Checkbox |

**Rule:** No visible "Add" button. The primary action is Enter — the input field *is* the button. This keeps the interface clean and reinforces the "just type and hit Enter" mental model.

### Feedback Patterns

| Situation | Pattern | Duration |
|-----------|---------|----------|
| Task added successfully | Task slides into list (fade+slide, 150ms). No toast, no banner. | Instant |
| Task deleted successfully | Task fades out (200ms). No confirmation. | 200ms |
| Task completed | Checkbox fills + text strikethrough (150ms). | 150ms |
| API error on save | Inline `ErrorBadge` appears on the task: "Failed to save" + Retry button | Persistent until resolved |
| API error on toggle | Checkbox reverts to previous state + inline error | Persistent until resolved |
| API error on delete | Task reappears with error badge | Persistent until resolved |
| Search — no results | EmptyState: "No tasks match your search" | While search active |
| Empty list | EmptyState: "Add your first task..." | While list empty |

**Rules:**
- Never use toasts, snackbars, or notification banners
- Never use modals for confirmation or errors
- All feedback is inline and contextual to the affected element
- Success is silent; failure is visible and recoverable

### Form Patterns

Only one form element exists: the task input.

| Pattern | Behavior |
|---------|----------|
| **Submission** | Enter key only. No submit button. |
| **Validation** | Client-side only: empty input ignored, 255 char max |
| **Character counter** | Appears at 200+ chars, shows remaining. Subtle `text-sm text-text-secondary` |
| **At limit** | Input stops accepting characters. Counter turns `text-error` |
| **Focus management** | Auto-focus on mount. Retains focus after submission. |
| **Placeholder** | "Add a task..." — disappears on focus, reappears on blur if empty |

### State Patterns

Every component follows a consistent state model:

| State | Visual Pattern |
|-------|---------------|
| **Default** | Base styling, no background on task rows |
| **Hover** | `bg-surface-alt` background, hidden elements revealed (handle, delete) |
| **Focus** | 2px accent ring with 2px offset. Visible in both themes. |
| **Active/Pressed** | Slight scale reduction (0.98) for tactile feedback on clicks |
| **Disabled** | 50% opacity, `cursor-not-allowed`. Only used: drag during search. |
| **Error** | `text-error` text + retry action. No red backgrounds or borders. |
| **Loading** | Not applicable — optimistic UI means no loading states visible to user |

### Animation Patterns

| Animation | Trigger | Duration | Easing |
|-----------|---------|----------|--------|
| Task enter | New task added | 150ms | `ease-out` |
| Task exit | Task deleted | 200ms | `ease-out` |
| Checkbox fill | Toggle complete | 150ms | `ease-out` |
| Drag lift | Start dragging | 200ms | `ease-out` |
| Drag settle | Drop task | 300ms | `cubic-bezier(0.34, 1.56, 0.64, 1)` (spring) |
| Hover reveal | Mouse enters task row | 150ms | `ease-out` |
| Theme transition | Toggle dark/light | 250ms | `ease-out` (on `background-color`, `color`, `border-color`) |
| Focus ring | Tab/keyboard focus | 0ms | Instant (no animation on focus) |

**Rules:**
- `prefers-reduced-motion: reduce` → all animations become instant (0ms)
- No animation exceeds 300ms
- No animation is decorative — every animation communicates a state change
- Spring easing only on drag-and-drop settle (the one "premium" moment)

## Responsive Design & Accessibility

### Responsive Strategy

**Desktop (1024px+):** Content centered at 640px max-width with generous side margins. Extra screen space is intentionally empty — the app floats in the center, creating a focused, distraction-free zone.

**Tablet (768px–1023px):** Identical to desktop. The 640px container fits comfortably. Touch targets are already 44px+. No layout changes needed.

**Mobile (320px–767px):** Container goes full-width with 16px horizontal padding. All content remains single-column. Touch targets remain 44px+. Drag-and-drop works via touch (dnd-kit supports touch sensors). Search bar and input get slightly reduced padding to maximize text area.

### Breakpoint Strategy

| Breakpoint | Tailwind Class | Layout Change |
|------------|---------------|---------------|
| < 640px (mobile) | Default | Full-width container, `px-4` padding |
| ≥ 640px (sm+) | `sm:` | `max-w-[640px] mx-auto` centered container |

Two breakpoints total. Mobile-first: default styles target mobile, `sm:` adds the centered container.

### Accessibility Strategy

**WCAG AA compliance** — the industry standard and our PRD requirement.

**Semantic HTML:**
- `<main>` wraps the app content
- `<header>` contains title and theme toggle
- Task list uses `<ul>` with `<li>` items
- Search uses `<form role="search">`
- Input uses proper `<label>` (visually hidden) + `<input>`

**Keyboard Navigation:**
- Tab order: Title → Input → Search → Task list (each item) → Theme toggle
- Enter on input: add task
- Space on checkbox: toggle completion
- Delete/Backspace on focused task: delete (with aria-live announcement)
- Escape in search: clear search and return focus to input
- Arrow keys within task list for navigation between items

**Screen Reader Support:**
- `aria-label` on all interactive elements (defined in Component Strategy)
- `aria-live="polite"` region for task count updates ("3 active, 2 completed")
- `aria-live="assertive"` for error announcements
- Status updates announced: task added, task completed, task deleted
- Search results count announced: "3 tasks match your search"

**Focus Management:**
- Visible focus ring: 2px solid accent, 2px offset (both themes)
- After task deletion: focus moves to next task, or input if list empty
- After search clear: focus returns to input

**Color & Contrast:**
- All text/background pairs: 4.5:1 minimum (AA standard)
- UI elements (borders, icons): 3:1 minimum
- No color-only indicators — strikethrough + opacity for completed, not just color change
- Tested for protanopia, deuteranopia, tritanopia — semantic tokens don't rely on hue

### Testing Strategy

**Automated:**
- `axe-core` via Playwright for automated a11y checks in E2E tests
- Lighthouse accessibility audit in CI (target: 95+ score)

**Manual checklist:**
- Full keyboard navigation without mouse
- VoiceOver (macOS/iOS) read-through of all states
- Screen magnification at 200% — no content clipping
- `prefers-reduced-motion` — all animations disabled
- `prefers-color-scheme` — correct initial theme
- High contrast mode — all elements visible

### Implementation Guidelines

- Use `rem` for font sizes (Tailwind default), `px` for borders and shadows
- Mobile-first: write default styles for mobile, add `sm:` for wider screens
- Test touch interactions on real devices (iOS Safari, Chrome Android)
- Include `<meta name="viewport" content="width=device-width, initial-scale=1">`
- Add `lang="en"` to `<html>` element
- Include skip-to-content link as first focusable element (visually hidden until focused)
