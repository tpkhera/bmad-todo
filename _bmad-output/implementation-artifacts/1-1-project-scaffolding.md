# Story 1.1: Project Scaffolding

Status: ready-for-dev

## Story

As a developer,
I want the monorepo project structure initialized with working dev servers for both client and server,
so that I have a runnable foundation to build features on.

## Acceptance Criteria

1. Vite dev server runs at `http://localhost:5173` serving the React app after `npm install` + dev server start in `client/`
2. Express server starts at `http://localhost:3001` after `npm install` + dev server start in `server/`
3. Both packages have TypeScript configured with strict mode
4. Project structure matches architecture spec exactly: `client/src/`, `client/e2e/`, `server/src/routes/`, `server/src/middleware/`, `server/src/types/`, `server/data/`
5. `.gitignore` excludes `node_modules/`, `dist/`, `server/data/`, `.env`
6. `.env.example` documents all required environment variables with defaults: `VITE_API_URL`, `PORT`, `DB_PATH`, `CORS_ORIGIN`, `NODE_ENV`

## Tasks / Subtasks

- [ ] Scaffold client package (AC: 1, 3)
  - [ ] Run `npm create vite@latest client -- --template react-ts` from project root
  - [ ] Remove boilerplate (App.css, assets/, counter logic from App.tsx) — leave a clean App.tsx shell
  - [ ] Install Tailwind CSS v4: `npm install tailwindcss @tailwindcss/vite`
  - [ ] Configure `vite.config.ts` with `@tailwindcss/vite` plugin
  - [ ] Replace `index.css` content with `@import "tailwindcss";` only (CSS-first config, no tailwind.config.js)
  - [ ] Verify `npm run dev` starts at localhost:5173 with no errors

- [ ] Scaffold server package (AC: 2, 3)
  - [ ] Create `server/` directory with `package.json` (manually, not via create-* tool)
  - [ ] Install dependencies: `express@^5.2.1`, `better-sqlite3@^12.9.0`, `helmet`, `cors`
  - [ ] Install dev dependencies: `typescript`, `ts-node`, `tsx`, `@types/express`, `@types/better-sqlite3`, `@types/cors`, `@types/node`, `vitest`, `@vitest/coverage-v8`
  - [ ] Create `server/tsconfig.json` with strict mode, `module: NodeNext`, `moduleResolution: NodeNext`, `outDir: dist`, `rootDir: src`
  - [ ] Create `server/src/index.ts` — minimal Express app: import express, create app, add `app.listen(PORT)`, export `app`
  - [ ] Add `package.json` scripts: `dev: tsx watch src/index.ts`, `build: tsc`, `start: node dist/index.js`, `test: vitest run --coverage`
  - [ ] Verify `npm run dev` starts at localhost:3001 with no errors

- [ ] Create project directory structure (AC: 4)
  - [ ] Create all required directories: `client/src/api/`, `client/src/components/`, `client/src/hooks/`, `client/src/types/`, `client/e2e/`
  - [ ] Create `server/src/routes/`, `server/src/middleware/`, `server/src/types/`
  - [ ] Create `server/data/.gitkeep` (directory exists but contents are gitignored)
  - [ ] Add placeholder index files only where needed to keep TypeScript happy

- [ ] Root-level configuration files (AC: 5, 6)
  - [ ] Create `.gitignore` in project root covering: `node_modules/`, `dist/`, `coverage/`, `server/data/*.db`, `.env`, `*.local`
  - [ ] Create `.env.example` with all variables documented:
    ```
    # Client (build-time)
    VITE_API_URL=/api

    # Server
    PORT=3001
    DB_PATH=./data/bmad-todo.db
    CORS_ORIGIN=http://localhost:5173
    NODE_ENV=development
    ```

## Dev Notes

### Critical Architecture Constraints

**DO NOT** create `tailwind.config.js` — Tailwind v4 uses CSS-first configuration exclusively. The entire Tailwind setup is `@import "tailwindcss";` in `index.css` with an `@tailwindcss/vite` Vite plugin. Any reference to `tailwind.config.js` in documentation is outdated.

**Named exports only** — No `export default` anywhere in the codebase. This applies from day one. Use `export const App = ...` not `export default function App`.

**TypeScript strict mode** — Both `client/tsconfig.json` and `server/tsconfig.json` must have `"strict": true`. Do not relax this.

**No ESLint/Prettier setup required** — This story does not include linting configuration. Keep scope tight.

### Package Versions (Architecture-Specified, Verified)

| Package | Version | Notes |
|---------|---------|-------|
| React | 19 (via Vite template) | react-ts template |
| Vite | 6 | via create-vite |
| TypeScript | Latest (via template) | strict mode required |
| Tailwind CSS | ^4.2.2 | CSS-first config, @tailwindcss/vite plugin |
| Express | ^5.2.1 | NOT Express 4 |
| better-sqlite3 | ^12.9.0 | synchronous API |
| Helmet | latest | security headers |
| cors | latest | CORS middleware |
| tsx | latest | TypeScript execution for dev |
| Vitest | ^4.1.4 | unit testing |
| @vitest/coverage-v8 | matching vitest | coverage reporting |

### Project Structure (Exact Target)

```
bmad-todo/
├── .gitignore
├── .env.example
├── client/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts          ← must include @tailwindcss/vite plugin
│   ├── index.html
│   ├── public/
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx             ← clean shell, named export
│   │   ├── index.css           ← @import "tailwindcss"; only
│   │   ├── api/                ← empty, Story 2.2 fills this
│   │   ├── components/         ← empty, Story 2.4+ fills this
│   │   ├── hooks/              ← empty, Story 2.3+ fills this
│   │   └── types/              ← empty, Story 2.2 fills this
│   └── e2e/                    ← empty, Story 5.3 fills this
└── server/
    ├── package.json
    ├── tsconfig.json
    ├── src/
    │   ├── index.ts            ← Express app entry point
    │   ├── routes/             ← empty, Story 1.3 fills this
    │   ├── middleware/         ← empty, Story 1.4 fills this
    │   └── types/              ← empty, Story 1.3 fills this
    └── data/
        └── .gitkeep
```

### Minimal `server/src/index.ts` for this story

```typescript
import express from 'express';

const app = express();
const PORT = process.env['PORT'] ?? 3001;

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`[server] listening on port ${PORT}`);
});

export { app };
```

### Minimal clean `client/src/App.tsx`

```typescript
export const App = () => {
  return (
    <main className="min-h-screen bg-white">
      <h1 className="text-2xl font-bold p-4">bmad-todo</h1>
    </main>
  );
};
```

### `client/vite.config.ts` with Tailwind v4

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: `http://localhost:${process.env['VITE_API_URL'] ?? 3001}`,
        changeOrigin: true,
      },
    },
  },
});
```

> **Note on dev proxy:** The Vite proxy config above allows `fetch('/api/...')` during local dev without CORS issues. This does NOT replace `VITE_API_URL` — in production Docker, Nginx handles the proxy.

### Testing Notes

This story has no unit tests to write — it is pure scaffolding. Verification is manual: both dev servers must start without errors. Story 1.2 introduces the first test file (`db.test.ts`).

### Environment Variable Access in TypeScript

Use bracket notation for `process.env` with TypeScript strict mode to avoid type errors:
```typescript
process.env['PORT']  // ✅
process.env.PORT     // ⚠️ may cause strict mode warnings depending on tsconfig
```

### References

- [Source: _bmad-output/planning-artifacts/architecture.md#Starter Template Selection] — `npm create vite@latest client -- --template react-ts`
- [Source: _bmad-output/planning-artifacts/architecture.md#Technology Stack] — all package versions
- [Source: _bmad-output/planning-artifacts/architecture.md#Project Structure & Boundaries] — exact directory tree
- [Source: _bmad-output/planning-artifacts/architecture.md#Implementation Patterns] — named exports, no default exports
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md#Design System] — Tailwind v4 CSS-first config
- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.1] — acceptance criteria

## Dev Agent Record

### Agent Model Used

_to be filled by implementing agent_

### Debug Log References

### Completion Notes List

### File List
